import { NextRequest, NextResponse } from 'next/server'
import { smartRouteApplication } from '@/lib/ai'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { applicationId } = await request.json()

    if (!applicationId) {
      return NextResponse.json(
        { success: false, error: 'Application ID is required' },
        { status: 400 }
      )
    }

    // Fetch application data
    const application = await db.application.findUnique({
      where: { id: applicationId },
      include: {
        documents: true,
        applicant: true
      }
    })

    if (!application) {
      return NextResponse.json(
        { success: false, error: 'Application not found' },
        { status: 404 }
      )
    }

    // Get available agents
    const availableAgents = await db.user.findMany({
      where: {
        role: 'AGENT',
        isActive: true
      },
      select: {
        id: true,
        displayName: true,
        email: true
      }
    })

    // Get agent workload
    const agentWorkload = await db.application.groupBy({
      by: ['assignedAgentId'],
      where: {
        assignedAgentId: { not: null },
        status: { in: ['SUBMITTED', 'UNDER_REVIEW', 'DOCUMENTS_REQUESTED'] }
      },
      _count: {
        id: true
      }
    })

    // Smart route application using AI
    const routing = await smartRouteApplication(
      application,
      availableAgents,
      agentWorkload
    )

    // Update application with routing recommendations
    if (routing.recommendedAgentId) {
      await db.application.update({
        where: { id: applicationId },
        data: {
          assignedAgentId: routing.recommendedAgentId,
          priority: routing.priority,
          estimatedProcessingTime: routing.estimatedProcessingTime
        }
      })
    }

    return NextResponse.json({
      success: true,
      data: routing
    })
  } catch (error) {
    console.error('AI Smart Routing Error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to route application' },
      { status: 500 }
    )
  }
} 