'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FileText, CheckCircle, XCircle, AlertCircle, Loader2 } from 'lucide-react'

interface AIDocumentAnalysis {
  isValid: boolean
  confidence: number
  issues: string[]
  suggestions: string[]
  documentType: string
  qualityScore: number
  isComplete: boolean
  missingFields: string[]
}

interface AIDocumentAnalyzerProps {
  documentId: string
  applicationId: string
  documentName: string
  documentType: string
  onAnalysisComplete?: (analysis: AIDocumentAnalysis) => void
}

export function AIDocumentAnalyzer({
  documentId,
  applicationId,
  documentName,
  documentType,
  onAnalysisComplete
}: AIDocumentAnalyzerProps) {
  const [analysis, setAnalysis] = useState<AIDocumentAnalysis | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAnalyze = async () => {
    setIsAnalyzing(true)
    setError(null)

    try {
      const response = await fetch('/api/ai/document-analysis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          documentId,
          applicationId
        })
      })

      const result = await response.json()

      if (result.success) {
        setAnalysis(result.data)
        onAnalysisComplete?.(result.data)
      } else {
        setError(result.error || 'Failed to analyze document')
      }
    } catch (err) {
      setError('Failed to analyze document')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const getQualityColor = (score: number) => {
    if (score >= 8) return 'text-green-600'
    if (score >= 6) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-green-600'
    if (confidence >= 0.6) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          AI Document Analysis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">{documentName}</p>
            <p className="text-sm text-gray-500">{documentType}</p>
          </div>
          <Button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="flex items-center gap-2"
          >
            {isAnalyzing ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <FileText className="h-4 w-4" />
            )}
            {isAnalyzing ? 'Analyzing...' : 'Analyze Document'}
          </Button>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-md">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {analysis && (
          <div className="space-y-4">
            {/* Analysis Summary */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                {analysis.isValid ? (
                  <CheckCircle className="h-4 w-4 text-green-600" />
                ) : (
                  <XCircle className="h-4 w-4 text-red-600" />
                )}
                <span className="text-sm font-medium">
                  {analysis.isValid ? 'Valid' : 'Invalid'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Quality Score:</span>
                <span className={`text-sm font-bold ${getQualityColor(analysis.qualityScore)}`}>
                  {analysis.qualityScore}/10
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Confidence:</span>
                <span className={`text-sm font-bold ${getConfidenceColor(analysis.confidence)}`}>
                  {Math.round(analysis.confidence * 100)}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Complete:</span>
                <Badge variant={analysis.isComplete ? 'default' : 'secondary'}>
                  {analysis.isComplete ? 'Yes' : 'No'}
                </Badge>
              </div>
            </div>

            {/* Issues */}
            {analysis.issues.length > 0 && (
              <div>
                <h4 className="font-medium text-sm mb-2">Issues Found:</h4>
                <ul className="space-y-1">
                  {analysis.issues.map((issue, index) => (
                    <li key={index} className="text-sm text-red-600 flex items-start gap-2">
                      <AlertCircle className="h-3 w-3 mt-0.5 flex-shrink-0" />
                      {issue}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Missing Fields */}
            {analysis.missingFields.length > 0 && (
              <div>
                <h4 className="font-medium text-sm mb-2">Missing Fields:</h4>
                <div className="flex flex-wrap gap-1">
                  {analysis.missingFields.map((field, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {field}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Suggestions */}
            {analysis.suggestions.length > 0 && (
              <div>
                <h4 className="font-medium text-sm mb-2">Suggestions:</h4>
                <ul className="space-y-1">
                  {analysis.suggestions.map((suggestion, index) => (
                    <li key={index} className="text-sm text-blue-600 flex items-start gap-2">
                      <CheckCircle className="h-3 w-3 mt-0.5 flex-shrink-0" />
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
} 