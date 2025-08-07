import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { ApplicationStatus } from '@prisma/client'

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const search = searchParams.get('search')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const skip = (page - 1) * limit

    // Build where clause
    const whereClause: any = {}
    
    if (user.role === 'APPLICANT') {
      whereClause.applicantId = user.id
    } else if (user.role === 'AGENT') {
      whereClause.assignedAgentId = user.id
    }
    // Admin can see all applications

    if (status && status !== 'all') {
      whereClause.status = status as ApplicationStatus
    }

    if (search) {
      whereClause.OR = [
        { applicationNumber: { contains: search, mode: 'insensitive' } },
        { visaType: { contains: search, mode: 'insensitive' } },
        { destination: { contains: search, mode: 'insensitive' } },
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } }
      ]
    }

    const [applications, total] = await Promise.all([
      prisma.application.findMany({
        where: whereClause,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          applicant: {
            select: {
              id: true,
              email: true,
              displayName: true
            }
          },
          assignedAgent: {
            select: {
              id: true,
              email: true,
              displayName: true
            }
          },
          documents: {
            select: {
              id: true,
              status: true,
              type: true
            }
          },
          payments: {
            select: {
              id: true,
              status: true,
              amount: true
            }
          }
        }
      }),
      prisma.application.count({ where: whereClause })
    ])

    return NextResponse.json({
      applications,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching applications:', error)
    return NextResponse.json(
      { error: 'Failed to fetch applications' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    if (user.role !== 'APPLICANT') {
      return NextResponse.json({ error: 'Only applicants can create applications' }, { status: 403 })
    }

    const body = await request.json()
    
    // Generate application number
    const applicationNumber = `APP-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`

    // Create application
    const application = await prisma.application.create({
      data: {
        applicationNumber,
        visaType: body.visaType,
        destination: body.destination,
        purpose: body.purpose,
        travelDate: body.travelDate ? new Date(body.travelDate) : null,
        returnDate: body.returnDate ? new Date(body.returnDate) : null,
        firstName: body.firstName,
        lastName: body.lastName,
        dateOfBirth: new Date(body.dateOfBirth),
        nationality: body.nationality,
        passportNumber: body.passportNumber,
        passportExpiry: body.passportExpiry ? new Date(body.passportExpiry) : null,
        phone: body.phone,
        address: body.address,
        city: body.city,
        country: body.country,
        postalCode: body.postalCode,
        status: 'DRAFT',
        priority: body.priority || 'NORMAL',
        applicantId: user.id
      },
      include: {
        applicant: {
          select: {
            id: true,
            email: true,
            displayName: true
          }
        }
      }
    })

    return NextResponse.json({ application }, { status: 201 })
  } catch (error) {
    console.error('Error creating application:', error)
    return NextResponse.json(
      { error: 'Failed to create application' },
      { status: 500 }
    )
  }
} 