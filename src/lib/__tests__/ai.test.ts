import {
  analyzeDocument,
  validateForm,
  predictStatus,
  generateInsights,
  smartRouting,
  processQuery,
} from '../ai'

// Mock OpenAI
jest.mock('openai', () => ({
  OpenAI: jest.fn().mockImplementation(() => ({
    chat: {
      completions: {
        create: jest.fn(),
      },
    },
  })),
}))

// Mock the environment variable
process.env.OPENAI_API_KEY = 'test-api-key'

describe('AI Service', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('analyzeDocument', () => {
    it('should analyze document quality', async () => {
      const mockResponse = {
        choices: [
          {
            message: {
              content: JSON.stringify({
                quality: 'good',
                issues: ['Low resolution'],
                recommendations: ['Improve image quality'],
                score: 85,
              }),
            },
          },
        ],
      }

      const { OpenAI } = require('openai')
      const mockOpenAI = new OpenAI()
      mockOpenAI.chat.completions.create.mockResolvedValue(mockResponse)

      const result = await analyzeDocument('test-document-url')

      expect(result).toEqual({
        quality: 'good',
        issues: ['Low resolution'],
        recommendations: ['Improve image quality'],
        score: 85,
      })
    })

    it('should handle analysis errors gracefully', async () => {
      const { OpenAI } = require('openai')
      const mockOpenAI = new OpenAI()
      mockOpenAI.chat.completions.create.mockRejectedValue(new Error('API Error'))

      const result = await analyzeDocument('test-document-url')

      expect(result).toEqual({
        quality: 'unknown',
        issues: ['Unable to analyze document'],
        recommendations: ['Please try again later'],
        score: 0,
      })
    })
  })

  describe('validateForm', () => {
    it('should validate form data', async () => {
      const mockResponse = {
        choices: [
          {
            message: {
              content: JSON.stringify({
                isValid: true,
                errors: [],
                suggestions: ['Consider adding more details'],
              }),
            },
          },
        ],
      }

      const { OpenAI } = require('openai')
      const mockOpenAI = new OpenAI()
      mockOpenAI.chat.completions.create.mockResolvedValue(mockResponse)

      const formData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
      }

      const result = await validateForm(formData)

      expect(result).toEqual({
        isValid: true,
        errors: [],
        suggestions: ['Consider adding more details'],
      })
    })

    it('should detect validation errors', async () => {
      const mockResponse = {
        choices: [
          {
            message: {
              content: JSON.stringify({
                isValid: false,
                errors: ['Email format is invalid'],
                suggestions: ['Please provide a valid email address'],
              }),
            },
          },
        ],
      }

      const { OpenAI } = require('openai')
      const mockOpenAI = new OpenAI()
      mockOpenAI.chat.completions.create.mockResolvedValue(mockResponse)

      const formData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'invalid-email',
      }

      const result = await validateForm(formData)

      expect(result).toEqual({
        isValid: false,
        errors: ['Email format is invalid'],
        suggestions: ['Please provide a valid email address'],
      })
    })
  })

  describe('predictStatus', () => {
    it('should predict application status', async () => {
      const mockResponse = {
        choices: [
          {
            message: {
              content: JSON.stringify({
                status: 'APPROVED',
                confidence: 0.85,
                reasoning: 'Strong application with complete documentation',
                estimatedProcessingTime: 5,
              }),
            },
          },
        ],
      }

      const { OpenAI } = require('openai')
      const mockOpenAI = new OpenAI()
      mockOpenAI.chat.completions.create.mockResolvedValue(mockResponse)

      const applicationData = {
        visaType: 'tourist',
        destination: 'USA',
        purpose: 'Tourism',
        documents: ['passport', 'photo'],
      }

      const result = await predictStatus(applicationData)

      expect(result).toEqual({
        status: 'APPROVED',
        confidence: 0.85,
        reasoning: 'Strong application with complete documentation',
        estimatedProcessingTime: 5,
      })
    })
  })

  describe('generateInsights', () => {
    it('should generate application insights', async () => {
      const mockResponse = {
        choices: [
          {
            message: {
              content: JSON.stringify({
                insights: [
                  'Application has strong financial backing',
                  'Travel history shows good compliance',
                ],
                recommendations: [
                  'Consider expedited processing',
                  'Documentation is complete',
                ],
                riskFactors: ['None identified'],
              }),
            },
          },
        ],
      }

      const { OpenAI } = require('openai')
      const mockOpenAI = new OpenAI()
      mockOpenAI.chat.completions.create.mockResolvedValue(mockResponse)

      const applicationData = {
        visaType: 'business',
        destination: 'UK',
        purpose: 'Business meetings',
        financialDocuments: ['bank statements'],
      }

      const result = await generateInsights(applicationData)

      expect(result).toEqual({
        insights: [
          'Application has strong financial backing',
          'Travel history shows good compliance',
        ],
        recommendations: [
          'Consider expedited processing',
          'Documentation is complete',
        ],
        riskFactors: ['None identified'],
      })
    })
  })

  describe('smartRouting', () => {
    it('should route application to appropriate agent', async () => {
      const mockResponse = {
        choices: [
          {
            message: {
              content: JSON.stringify({
                recommendedAgentId: 'agent-123',
                priority: 'HIGH',
                estimatedProcessingTime: 3,
                reasoning: 'Complex business visa requiring specialized handling',
              }),
            },
          },
        ],
      }

      const { OpenAI } = require('openai')
      const mockOpenAI = new OpenAI()
      mockOpenAI.chat.completions.create.mockResolvedValue(mockResponse)

      const applicationData = {
        visaType: 'business',
        destination: 'USA',
        purpose: 'Business expansion',
        complexity: 'high',
      }

      const result = await smartRouting(applicationData)

      expect(result).toEqual({
        recommendedAgentId: 'agent-123',
        priority: 'HIGH',
        estimatedProcessingTime: 3,
        reasoning: 'Complex business visa requiring specialized handling',
      })
    })
  })

  describe('processQuery', () => {
    it('should process user queries', async () => {
      const mockResponse = {
        choices: [
          {
            message: {
              content: 'Your application is currently under review. Expected processing time is 5-7 business days.',
            },
          },
        ],
      }

      const { OpenAI } = require('openai')
      const mockOpenAI = new OpenAI()
      mockOpenAI.chat.completions.create.mockResolvedValue(mockResponse)

      const query = 'What is the status of my application?'
      const context = {
        applicationId: 'app-123',
        userId: 'user-456',
      }

      const result = await processQuery(query, context)

      expect(result).toBe('Your application is currently under review. Expected processing time is 5-7 business days.')
    })

    it('should handle query errors gracefully', async () => {
      const { OpenAI } = require('openai')
      const mockOpenAI = new OpenAI()
      mockOpenAI.chat.completions.create.mockRejectedValue(new Error('API Error'))

      const query = 'What is the status of my application?'
      const context = {
        applicationId: 'app-123',
        userId: 'user-456',
      }

      const result = await processQuery(query, context)

      expect(result).toBe('I apologize, but I am unable to process your query at the moment. Please try again later or contact our support team.')
    })
  })
}) 