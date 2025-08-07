import { NextRequest, NextResponse } from 'next/server'
import { analyzeDocument } from '@/lib/ai'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { documentId, applicationId } = await request.json()

    if (!documentId || !applicationId) {
      return NextResponse.json(
        { success: false, error: 'Document ID and Application ID are required' },
        { status: 400 }
      )
    }

    // Fetch document and application data
    const document = await db.document.findUnique({
      where: { id: documentId },
      include: { application: true }
    })

    if (!document) {
      return NextResponse.json(
        { success: false, error: 'Document not found' },
        { status: 404 }
      )
    }

    // Analyze document using AI
    const analysis = await analyzeDocument(
      document.fileUrl,
      document.type,
      document.application
    )

    // Update document with AI analysis results
    await db.document.update({
      where: { id: documentId },
      data: {
        status: analysis.isValid ? 'APPROVED' : 'REJECTED',
        rejectionReason: analysis.issues.length > 0 ? analysis.issues.join(', ') : null
      }
    })

    return NextResponse.json({
      success: true,
      data: analysis
    })
  } catch (error) {
    console.error('AI Document Analysis Error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to analyze document' },
      { status: 500 }
    )
  }
} 