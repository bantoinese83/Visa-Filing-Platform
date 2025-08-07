import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { DocumentStatus } from '@prisma/client'

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string; documentId: string } }
) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if user is agent assigned to this application
    const application = await prisma.application.findFirst({
      where: {
        id: params.id,
        assignedAgentId: user.id
      }
    })

    if (!application && user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    const body = await request.json()
    
    const updateData: any = {}
    
    if (body.status) {
      updateData.status = body.status as DocumentStatus
    }
    
    if (body.reviewedAt) {
      updateData.reviewedAt = new Date(body.reviewedAt)
    }
    
    if (body.rejectionReason !== undefined) {
      updateData.rejectionReason = body.rejectionReason
    }

    const document = await prisma.document.update({
      where: { id: params.documentId },
      data: updateData,
      include: {
        uploadedBy: {
          select: {
            id: true,
            displayName: true,
            email: true
          }
        }
      }
    })

    return NextResponse.json({ document })
  } catch (error) {
    console.error('Error updating document:', error)
    return NextResponse.json(
      { error: 'Failed to update document' },
      { status: 500 }
    )
  }
} 