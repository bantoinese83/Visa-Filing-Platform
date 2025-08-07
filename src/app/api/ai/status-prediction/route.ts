import { NextRequest, NextResponse } from 'next/server'
import { predictApplicationStatus } from '@/lib/ai'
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

    // Fetch application data with relations
    const application = await db.application.findUnique({
      where: { id: applicationId },
      include: {
        documents: true,
        messages: true,
        notes: true,
        applicant: true
      }
    })

    if (!application) {
      return NextResponse.json(
        { success: false, error: 'Application not found' },
        { status: 404 }
      )
    }

    // Get historical data for similar applications
    const historicalData = await db.application.findMany({
      where: {
        visaType: application.visaType,
        destination: application.destination,
        status: { in: ['APPROVED', 'REJECTED', 'COMPLETED'] }
      },
      take: 10,
      orderBy: { createdAt: 'desc' }
    })

    // Predict status using AI
    const prediction = await predictApplicationStatus(
      application,
      application.documents,
      historicalData
    )

    return NextResponse.json({
      success: true,
      data: prediction
    })
  } catch (error) {
    console.error('AI Status Prediction Error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to predict status' },
      { status: 500 }
    )
  }
} 