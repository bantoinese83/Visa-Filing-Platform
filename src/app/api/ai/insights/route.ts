import { NextRequest, NextResponse } from 'next/server'
import { generateApplicationInsights } from '@/lib/ai'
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

    // Fetch application data with all relations
    const application = await db.application.findUnique({
      where: { id: applicationId },
      include: {
        documents: true,
        messages: true,
        notes: true,
        applicant: true,
        assignedAgent: true,
        payments: true
      }
    })

    if (!application) {
      return NextResponse.json(
        { success: false, error: 'Application not found' },
        { status: 404 }
      )
    }

    // Generate insights using AI
    const insights = await generateApplicationInsights(
      application,
      application.documents,
      application.messages,
      application.notes
    )

    return NextResponse.json({
      success: true,
      data: { insights }
    })
  } catch (error) {
    console.error('AI Insights Generation Error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to generate insights' },
      { status: 500 }
    )
  }
} 