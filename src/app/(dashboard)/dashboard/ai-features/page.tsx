'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Brain, 
  FileText, 
  CheckCircle, 
  TrendingUp, 
  MessageSquare, 
  Lightbulb,
  Sparkles,
  Zap,
  Shield,
  Target
} from 'lucide-react'
import { AIFormValidator } from '@/components/ai/ai-form-validator'
import { AIStatusPredictor } from '@/components/ai/ai-status-predictor'
import { AIInsightsGenerator } from '@/components/ai/ai-insights-generator'
import { AIChatAssistant } from '@/components/ai/ai-chat-assistant'

export default function AIFeaturesPage() {
  const handleValidationComplete = (validation: any) => {
    console.log('Form validation completed:', validation)
  }

  const handlePredictionComplete = (prediction: any) => {
    console.log('Status prediction completed:', prediction)
  }

  const handleInsightsGenerated = (insights: any) => {
    console.log('AI insights generated:', insights)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">AI Features</h1>
          <p className="text-gray-600 mt-2">
            Explore our AI-powered tools designed to enhance your visa application experience
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-blue-600" />
          <Badge variant="outline" className="text-sm">
            AI-Powered
          </Badge>
        </div>
      </div>

      {/* AI Features Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              Document Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              AI analyzes uploaded documents for completeness, validity, and quality to ensure they meet visa requirements.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Quality assessment</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Missing field detection</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Compliance verification</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-600" />
              Form Validation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Intelligent form validation that checks for errors, missing information, and provides suggestions for improvement.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Real-time validation</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Error detection</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Smart suggestions</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              Status Prediction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              AI predicts application processing times and likelihood of approval based on historical data and current trends.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Processing time estimates</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Approval probability</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Risk assessment</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-600" />
              AI Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Generate intelligent insights and recommendations to optimize your visa application strategy.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Application optimization</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Improvement recommendations</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Trend analysis</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-blue-600" />
              AI Assistant
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Intelligent chatbot that provides instant answers to visa-related questions and application guidance.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>24/7 availability</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Instant responses</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Context-aware conversations</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-red-600" />
              Security & Compliance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              AI-powered security measures ensure data protection and compliance with visa application requirements.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Data encryption</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Fraud detection</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Compliance monitoring</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Tools Demo Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Zap className="h-6 w-6 text-blue-600" />
          <h2 className="text-2xl font-bold">Try AI Tools</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Form Validation Demo */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-purple-600" />
                Form Validation Demo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AIFormValidator
                formData={{
                  firstName: 'John',
                  lastName: 'Doe',
                  dateOfBirth: '1990-01-01',
                  nationality: 'American',
                  passportNumber: '123456789',
                  passportExpiry: '2025-12-31',
                  phone: '+1-555-123-4567',
                  address: '123 Main St',
                  city: 'New York',
                  country: 'USA',
                  postalCode: '10001',
                  visaType: 'tourist',
                  destination: 'France',
                  purpose: 'Vacation',
                  travelDate: '2024-06-15',
                  returnDate: '2024-06-30',
                  emergencyContact: 'Jane Doe',
                  emergencyPhone: '+1-555-987-6543',
                  specialRequirements: 'None'
                }}
                visaType="tourist"
                onValidationComplete={handleValidationComplete}
              />
            </CardContent>
          </Card>

          {/* Status Prediction Demo */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                Status Prediction Demo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AIStatusPredictor
                applicationId="demo-application-id"
                onPredictionComplete={handlePredictionComplete}
              />
            </CardContent>
          </Card>

          {/* AI Insights Demo */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-yellow-600" />
                AI Insights Demo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AIInsightsGenerator
                applicationId="demo-application-id"
                onInsightsGenerated={handleInsightsGenerated}
              />
            </CardContent>
          </Card>

          {/* AI Chat Assistant Demo */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-blue-600" />
                AI Assistant Demo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AIChatAssistant
                userId="demo-user-id"
                applicationId="demo-application-id"
              />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* AI Benefits Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Shield className="h-6 w-6 text-green-600" />
          <h2 className="text-2xl font-bold">AI Benefits</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-blue-50 rounded-lg">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-semibold mb-2">Increased Efficiency</h3>
            <p className="text-sm text-gray-600">
              AI automation reduces manual processing time by up to 70%
            </p>
          </div>

          <div className="text-center p-6 bg-green-50 rounded-lg">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="font-semibold mb-2">Improved Accuracy</h3>
            <p className="text-sm text-gray-600">
              AI validation reduces errors and improves application quality
            </p>
          </div>

          <div className="text-center p-6 bg-purple-50 rounded-lg">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="font-semibold mb-2">Better Predictions</h3>
            <p className="text-sm text-gray-600">
              AI insights help predict outcomes and optimize processes
            </p>
          </div>

          <div className="text-center p-6 bg-orange-50 rounded-lg">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="h-6 w-6 text-orange-600" />
            </div>
            <h3 className="font-semibold mb-2">24/7 Support</h3>
            <p className="text-sm text-gray-600">
              AI assistant provides instant help anytime, anywhere
            </p>
          </div>
        </div>
      </div>

      {/* AI Technology Stack */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-purple-600" />
          <h2 className="text-2xl font-bold">AI Technology Stack</h2>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Natural Language Processing</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• GPT-4 for intelligent responses</li>
                  <li>• Context-aware conversations</li>
                  <li>• Multi-language support</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Document Analysis</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Computer vision for document processing</li>
                  <li>• Quality assessment algorithms</li>
                  <li>• Compliance verification</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Predictive Analytics</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Machine learning models</li>
                  <li>• Historical data analysis</li>
                  <li>• Risk assessment algorithms</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 