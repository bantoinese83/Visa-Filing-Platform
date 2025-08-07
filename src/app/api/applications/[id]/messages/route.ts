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

    const messages = await prisma.message.findMany({
      where: { applicationId: params.id },
      include: {
        sender: {
          select: {
            id: true,
            email: true,
            displayName: true,
            role: true
          }
        }
      },
      orderBy: { createdAt: 'asc' }
    })

    return NextResponse.json({ messages })
  } catch (error) {
    console.error('Error fetching messages:', error)
    return NextResponse.json(
      { error: 'Failed to fetch messages' },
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

    // Check if user can access this application
    const application = await prisma.application.findFirst({
      where: {
        id: params.id,
        ...(user.role === 'APPLICANT' ? { applicantId: user.id } : {}),
        ...(user.role === 'AGENT' ? { assignedAgentId: user.id } : {})
      }
    })

    if (!application && user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    const body = await request.json()
    
    if (!body.content || !body.content.trim()) {
      return NextResponse.json({ error: 'Message content is required' }, { status: 400 })
    }

    const message = await prisma.message.create({
      data: {
        content: body.content.trim(),
        isInternal: body.isInternal || false,
        applicationId: params.id,
        senderId: user.id
      },
      include: {
        sender: {
          select: {
            id: true,
            displayName: true,
            email: true
          }
        }
      }
    })

    return NextResponse.json({ message }, { status: 201 })
  } catch (error) {
    console.error('Error creating message:', error)
    return NextResponse.json(
      { error: 'Failed to create message' },
      { status: 500 }
    )
  }
} 