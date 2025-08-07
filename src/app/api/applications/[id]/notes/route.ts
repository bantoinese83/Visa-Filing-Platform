import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Only agents and admins can create notes
    if (user.role === 'APPLICANT') {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    // Check if user can access this application
    const application = await prisma.application.findFirst({
      where: {
        id: params.id,
        ...(user.role === 'AGENT' ? { assignedAgentId: user.id } : {})
      }
    })

    if (!application && user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    const body = await request.json()
    
    if (!body.content || !body.content.trim()) {
      return NextResponse.json({ error: 'Note content is required' }, { status: 400 })
    }

    const note = await prisma.note.create({
      data: {
        content: body.content.trim(),
        isPrivate: body.isPrivate !== undefined ? body.isPrivate : true,
        applicationId: params.id,
        userId: user.id
      },
      include: {
        user: {
          select: {
            id: true,
            displayName: true,
            email: true
          }
        }
      }
    })

    return NextResponse.json({ note }, { status: 201 })
  } catch (error) {
    console.error('Error creating note:', error)
    return NextResponse.json(
      { error: 'Failed to create note' },
      { status: 500 }
    )
  }
} 