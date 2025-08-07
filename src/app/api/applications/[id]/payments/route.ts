import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const application = await prisma.application.findUnique({
      where: { id: params.id },
      include: {
        applicant: true,
        assignedAgent: true
      }
    })

    if (!application) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 })
    }

    // Check if user has access to this application
    if (user.role === 'APPLICANT' && application.applicantId !== user.id) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    if (user.role === 'AGENT' && application.assignedAgentId !== user.id) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    const payments = await prisma.payment.findMany({
      where: { applicationId: params.id },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({ payments })
  } catch (error) {
    console.error('Error fetching payments:', error)
    return NextResponse.json(
      { error: 'Failed to fetch payments' },
      { status: 500 }
    )
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const application = await prisma.application.findUnique({
      where: { id: params.id },
      include: { applicant: true }
    })

    if (!application) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 })
    }

    // Check if user has access to this application
    if (user.role === 'APPLICANT' && application.applicantId !== user.id) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    const body = await request.json()
    const { amount, currency = 'USD', description, paymentMethod } = body

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: 'Valid amount is required' },
        { status: 400 }
      )
    }

    // In a real implementation, you would integrate with Stripe or another payment processor
    // For now, we'll simulate the payment processing
    const stripePaymentId = `pi_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    // Create payment record
    const payment = await prisma.payment.create({
      data: {
        stripePaymentId,
        amount: amount,
        currency: currency,
        status: 'COMPLETED', // In real implementation, this would be 'PENDING' initially
        description: description || `Payment for application ${application.applicationNumber}`,
        paidAt: new Date(),
        applicationId: params.id,
        userId: user.id
      }
    })

    // Update application with payment information
    await prisma.application.update({
      where: { id: params.id },
      data: {
        paidAmount: {
          increment: amount
        }
      }
    })

    return NextResponse.json({ payment }, { status: 201 })
  } catch (error) {
    console.error('Error processing payment:', error)
    return NextResponse.json(
      { error: 'Failed to process payment' },
      { status: 500 }
    )
  }
} 