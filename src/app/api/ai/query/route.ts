import { NextRequest, NextResponse } from 'next/server'
import { processNaturalLanguageQuery } from '@/lib/ai'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { query, userId, applicationId } = await request.json()

    if (!query) {
      return NextResponse.json(
        { success: false, error: 'Query is required' },
        { status: 400 }
      )
    }

    // Build context based on user and application
    let context: any = { userId }

    if (applicationId) {
      const application = await db.application.findUnique({
        where: { id: applicationId },
        include: {
          documents: true,
          messages: true,
          notes: true,
          applicant: true,
          assignedAgent: true
        }
      })

      if (application) {
        context.application = application
      }
    }

    // Get user's applications for context
    const userApplications = await db.application.findMany({
      where: { applicantId: userId },
      take: 5,
      orderBy: { createdAt: 'desc' }
    })

    context.userApplications = userApplications

    // Process query using AI
    const result = await processNaturalLanguageQuery(query, context)

    return NextResponse.json({
      success: true,
      data: result
    })
  } catch (error) {
    console.error('AI Query Processing Error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process query' },
      { status: 500 }
    )
  }
} 