import { NextRequest, NextResponse } from 'next/server'
import { validateApplicationForm } from '@/lib/ai'

export async function POST(request: NextRequest) {
  try {
    const { formData, visaType } = await request.json()

    if (!formData || !visaType) {
      return NextResponse.json(
        { success: false, error: 'Form data and visa type are required' },
        { status: 400 }
      )
    }

    // Validate form using AI
    const validation = await validateApplicationForm(formData, visaType)

    return NextResponse.json({
      success: true,
      data: validation
    })
  } catch (error) {
    console.error('AI Form Validation Error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to validate form' },
      { status: 500 }
    )
  }
} 