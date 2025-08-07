import OpenAI from 'openai'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// AI Document Analysis Interface
export interface AIDocumentAnalysis {
  isValid: boolean
  confidence: number
  issues: string[]
  suggestions: string[]
  documentType: string
  qualityScore: number
  isComplete: boolean
  missingFields: string[]
}

// AI Form Validation Interface
export interface AIFormValidation {
  isValid: boolean
  errors: string[]
  suggestions: string[]
  confidence: number
  missingFields: string[]
  dataQuality: number
}

// AI Status Prediction Interface
export interface AIStatusPrediction {
  predictedStatus: string
  confidence: number
  processingTime: number
  riskFactors: string[]
  recommendations: string[]
  successProbability: number
}

// AI Smart Routing Interface
export interface AISmartRouting {
  recommendedAgentId?: string
  priority: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT'
  estimatedProcessingTime: number
  complexity: 'SIMPLE' | 'MODERATE' | 'COMPLEX'
  specialRequirements: string[]
}

/**
 * Analyze document quality and completeness using AI
 */
export async function analyzeDocument(
  documentUrl: string,
  documentType: string,
  applicationData: any
): Promise<AIDocumentAnalysis> {
  try {
    const prompt = `
    Analyze this document for a visa application:
    
    Document Type: ${documentType}
    Application Data: ${JSON.stringify(applicationData)}
    
    Please analyze the document and provide:
    1. Is the document valid and complete?
    2. What issues or problems do you see?
    3. What suggestions do you have for improvement?
    4. What is the overall quality score (1-10)?
    5. Are there any missing fields or information?
    
    Respond in JSON format with the following structure:
    {
      "isValid": boolean,
      "confidence": number (0-1),
      "issues": [string],
      "suggestions": [string],
      "documentType": string,
      "qualityScore": number (1-10),
      "isComplete": boolean,
      "missingFields": [string]
    }
    `

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert visa application document analyzer. Analyze documents for completeness, validity, and quality.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 1000
    })

    const response = completion.choices[0]?.message?.content
    if (!response) {
      throw new Error('No response from AI service')
    }

    const analysis = JSON.parse(response) as AIDocumentAnalysis
    return analysis
  } catch (error) {
    console.error('AI Document Analysis Error:', error)
    
    // Fallback analysis
    return {
      isValid: true,
      confidence: 0.5,
      issues: [],
      suggestions: ['Unable to analyze document due to technical issues'],
      documentType,
      qualityScore: 5,
      isComplete: true,
      missingFields: []
    }
  }
}

/**
 * Validate application form data using AI
 */
export async function validateApplicationForm(
  formData: any,
  visaType: string
): Promise<AIFormValidation> {
  try {
    const prompt = `
    Validate this visa application form data:
    
    Visa Type: ${visaType}
    Form Data: ${JSON.stringify(formData)}
    
    Please validate the form and provide:
    1. Is the form data valid and complete?
    2. What errors or issues do you see?
    3. What suggestions do you have for improvement?
    4. What fields are missing or incomplete?
    5. What is the overall data quality score (1-10)?
    
    Respond in JSON format with the following structure:
    {
      "isValid": boolean,
      "errors": [string],
      "suggestions": [string],
      "confidence": number (0-1),
      "missingFields": [string],
      "dataQuality": number (1-10)
    }
    `

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert visa application form validator. Validate form data for completeness, accuracy, and compliance.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.2,
      max_tokens: 1000
    })

    const response = completion.choices[0]?.message?.content
    if (!response) {
      throw new Error('No response from AI service')
    }

    const validation = JSON.parse(response) as AIFormValidation
    return validation
  } catch (error) {
    console.error('AI Form Validation Error:', error)
    
    // Fallback validation
    return {
      isValid: true,
      errors: [],
      suggestions: ['Unable to validate form due to technical issues'],
      confidence: 0.5,
      missingFields: [],
      dataQuality: 5
    }
  }
}

/**
 * Predict application status and processing time using AI
 */
export async function predictApplicationStatus(
  applicationData: any,
  documents: any[],
  historicalData?: any[]
): Promise<AIStatusPrediction> {
  try {
    const prompt = `
    Predict the status and processing time for this visa application:
    
    Application Data: ${JSON.stringify(applicationData)}
    Documents: ${JSON.stringify(documents)}
    Historical Data: ${JSON.stringify(historicalData || [])}
    
    Please predict:
    1. What is the likely application status?
    2. What is the confidence level in this prediction?
    3. How long will processing take?
    4. What risk factors might affect the application?
    5. What recommendations do you have?
    6. What is the probability of success?
    
    Respond in JSON format with the following structure:
    {
      "predictedStatus": string,
      "confidence": number (0-1),
      "processingTime": number (days),
      "riskFactors": [string],
      "recommendations": [string],
      "successProbability": number (0-1)
    }
    `

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert visa application status predictor. Analyze applications and predict outcomes based on data patterns.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 1000
    })

    const response = completion.choices[0]?.message?.content
    if (!response) {
      throw new Error('No response from AI service')
    }

    const prediction = JSON.parse(response) as AIStatusPrediction
    return prediction
  } catch (error) {
    console.error('AI Status Prediction Error:', error)
    
    // Fallback prediction
    return {
      predictedStatus: 'UNDER_REVIEW',
      confidence: 0.5,
      processingTime: 15,
      riskFactors: ['Unable to analyze due to technical issues'],
      recommendations: ['Please review manually'],
      successProbability: 0.7
    }
  }
}

/**
 * Smart routing for application assignment using AI
 */
export async function smartRouteApplication(
  applicationData: any,
  availableAgents: any[],
  agentWorkload: any[]
): Promise<AISmartRouting> {
  try {
    const prompt = `
    Determine the best routing for this visa application:
    
    Application Data: ${JSON.stringify(applicationData)}
    Available Agents: ${JSON.stringify(availableAgents)}
    Agent Workload: ${JSON.stringify(agentWorkload)}
    
    Please determine:
    1. Which agent should handle this application?
    2. What priority level should be assigned?
    3. How long will processing take?
    4. What is the complexity level?
    5. Are there any special requirements?
    
    Respond in JSON format with the following structure:
    {
      "recommendedAgentId": string (or null),
      "priority": "LOW" | "NORMAL" | "HIGH" | "URGENT",
      "estimatedProcessingTime": number (days),
      "complexity": "SIMPLE" | "MODERATE" | "COMPLEX",
      "specialRequirements": [string]
    }
    `

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert visa application routing system. Determine the best agent assignment and priority based on application complexity and agent availability.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.2,
      max_tokens: 1000
    })

    const response = completion.choices[0]?.message?.content
    if (!response) {
      throw new Error('No response from AI service')
    }

    const routing = JSON.parse(response) as AISmartRouting
    return routing
  } catch (error) {
    console.error('AI Smart Routing Error:', error)
    
    // Fallback routing
    return {
      recommendedAgentId: undefined,
      priority: 'NORMAL',
      estimatedProcessingTime: 7,
      reasoning: 'Standard application processing',
    }
  }
}

/**
 * Generate intelligent application insights using AI
 */
export async function generateApplicationInsights(
  applicationData: any,
  documents: any[],
  messages: any[],
  notes: any[]
): Promise<string[]> {
  try {
    const prompt = `
    Generate intelligent insights for this visa application:
    
    Application Data: ${JSON.stringify(applicationData)}
    Documents: ${JSON.stringify(documents)}
    Messages: ${JSON.stringify(messages)}
    Notes: ${JSON.stringify(notes)}
    
    Please provide:
    1. Key insights about the application
    2. Potential issues or concerns
    3. Recommendations for improvement
    4. Success factors
    5. Risk assessment
    
    Respond with a JSON array of insight strings.
    `

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert visa application analyst. Generate intelligent insights and recommendations based on application data.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 1000
    })

    const response = completion.choices[0]?.message?.content
    if (!response) {
      throw new Error('No response from AI service')
    }

    const insights = JSON.parse(response) as string[]
    return insights
  } catch (error) {
    console.error('AI Insights Generation Error:', error)
    
    // Fallback insights
    return [
      'Unable to generate insights due to technical issues',
      'Please review application manually'
    ]
  }
}

/**
 * Process natural language queries using AI
 */
export async function processNaturalLanguageQuery(
  query: string,
  context: any
): Promise<{
  intent: string
  entities: any[]
  response: string
  actions: string[]
}> {
  try {
    const prompt = `
    Process this natural language query in the context of visa applications:
    
    Query: "${query}"
    Context: ${JSON.stringify(context)}
    
    Please determine:
    1. What is the user's intent?
    2. What entities are mentioned?
    3. What should be the response?
    4. What actions should be taken?
    
    Respond in JSON format.
    `

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert visa application assistant. Process natural language queries and provide helpful responses.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 1000
    })

    const response = completion.choices[0]?.message?.content
    if (!response) {
      throw new Error('No response from AI service')
    }

    const result = JSON.parse(response)
    return result
  } catch (error) {
    console.error('AI Query Processing Error:', error)
    
    // Fallback response
    return {
      intent: 'unknown',
      entities: [],
      response: 'I apologize, but I am unable to process your query at the moment. Please try again later.',
      actions: []
    }
  }
} 