import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { ApplicationStatus } from '@prisma/client'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const application = await prisma.application.findFirst({
      where: {
        id: params.id,
        ...(user.role === 'APPLICANT' ? { applicantId: user.id } : {}),
        ...(user.role === 'AGENT' ? { assignedAgentId: user.id } : {})
      },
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
          include: {
            uploadedBy: {
              select: {
                id: true,
                displayName: true,
                email: true
              }
            }
          },
          orderBy: { uploadedAt: 'desc' }
        },
        payments: {
          orderBy: { createdAt: 'desc' }
        },
        messages: {
          include: {
            sender: {
              select: {
                id: true,
                displayName: true,
                email: true
              }
            }
          },
          orderBy: { createdAt: 'desc' }
        },
        notes: {
          include: {
            user: {
              select: {
                id: true,
                displayName: true,
                email: true
              }
            }
          },
          orderBy: { createdAt: 'desc' }
        }
      }
    })

    if (!application) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 })
    }

    return NextResponse.json({ application })
  } catch (error) {
    console.error('Error fetching application:', error)
    return NextResponse.json(
      { error: 'Failed to fetch application' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if user can access this application
    const canAccess = await prisma.application.findFirst({
      where: {
        id: params.id,
        ...(user.role === 'APPLICANT' ? { applicantId: user.id } : {}),
        ...(user.role === 'AGENT' ? { assignedAgentId: user.id } : {})
      }
    })

    if (!canAccess && user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    const body = await request.json()
    
    // Prepare update data
    const updateData: any = {}
    
    // Status updates (agents and admins only)
    if (body.status && (user.role === 'AGENT' || user.role === 'ADMIN')) {
      updateData.status = body.status as ApplicationStatus
      
      // Set timestamps based on status
      if (body.status === 'SUBMITTED') {
        updateData.submittedAt = new Date()
      } else if (['APPROVED', 'REJECTED', 'COMPLETED'].includes(body.status)) {
        updateData.completedAt = new Date()
      }
      
      if (body.reviewedAt) {
        updateData.reviewedAt = new Date(body.reviewedAt)
      }
    }
    
    // Priority updates (agents and admins only)
    if (body.priority && (user.role === 'AGENT' || user.role === 'ADMIN')) {
      updateData.priority = body.priority
    }
    
    // Agent assignment (admins only)
    if (body.assignedAgentId && user.role === 'ADMIN') {
      updateData.assignedAgentId = body.assignedAgentId
    }
    
    // Basic application updates (applicants can update their own applications)
    if (user.role === 'APPLICANT' || user.role === 'AGENT' || user.role === 'ADMIN') {
      const allowedFields = [
        'visaType', 'destination', 'purpose', 'travelDate', 'returnDate',
        'firstName', 'lastName', 'dateOfBirth', 'nationality', 'passportNumber',
        'passportExpiry', 'phone', 'address', 'city', 'country', 'postalCode'
      ]
      
      allowedFields.forEach(field => {
        if (body[field] !== undefined) {
          if (field === 'travelDate' || field === 'returnDate' || field === 'dateOfBirth' || field === 'passportExpiry') {
            updateData[field] = body[field] ? new Date(body[field]) : null
          } else {
            updateData[field] = body[field]
          }
        }
      })
    }

    const application = await prisma.application.update({
      where: { id: params.id },
      data: updateData,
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
        }
      }
    })

    return NextResponse.json({ application })
  } catch (error) {
    console.error('Error updating application:', error)
    return NextResponse.json(
      { error: 'Failed to update application' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Only admins can delete applications
    if (user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    await prisma.application.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Application deleted successfully' })
  } catch (error) {
    console.error('Error deleting application:', error)
    return NextResponse.json(
      { error: 'Failed to delete application' },
      { status: 500 }
    )
  }
} 