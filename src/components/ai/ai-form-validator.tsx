'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, XCircle, AlertCircle, Loader2, FileCheck } from 'lucide-react'

interface AIFormValidation {
  isValid: boolean
  errors: string[]
  suggestions: string[]
  confidence: number
  missingFields: string[]
  dataQuality: number
}

interface AIFormValidatorProps {
  formData: any
  visaType: string
  onValidationComplete?: (validation: AIFormValidation) => void
}

export function AIFormValidator({
  formData,
  visaType,
  onValidationComplete
}: AIFormValidatorProps) {
  const [validation, setValidation] = useState<AIFormValidation | null>(null)
  const [isValidating, setIsValidating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleValidate = async () => {
    setIsValidating(true)
    setError(null)

    try {
      const response = await fetch('/api/ai/form-validation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          formData,
          visaType
        })
      })

      const result = await response.json()

      if (result.success) {
        setValidation(result.data)
        onValidationComplete?.(result.data)
      } else {
        setError(result.error || 'Failed to validate form')
      }
    } catch (err) {
      setError('Failed to validate form')
    } finally {
      setIsValidating(false)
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
          <FileCheck className="h-5 w-5" />
          AI Form Validation
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Visa Application Form</p>
            <p className="text-sm text-gray-500">Visa Type: {visaType}</p>
          </div>
          <Button
            onClick={handleValidate}
            disabled={isValidating}
            className="flex items-center gap-2"
          >
            {isValidating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <FileCheck className="h-4 w-4" />
            )}
            {isValidating ? 'Validating...' : 'Validate Form'}
          </Button>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-md">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {validation && (
          <div className="space-y-4">
            {/* Validation Summary */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                {validation.isValid ? (
                  <CheckCircle className="h-4 w-4 text-green-600" />
                ) : (
                  <XCircle className="h-4 w-4 text-red-600" />
                )}
                <span className="text-sm font-medium">
                  {validation.isValid ? 'Valid' : 'Invalid'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Data Quality:</span>
                <span className={`text-sm font-bold ${getQualityColor(validation.dataQuality)}`}>
                  {validation.dataQuality}/10
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Confidence:</span>
                <span className={`text-sm font-bold ${getConfidenceColor(validation.confidence)}`}>
                  {Math.round(validation.confidence * 100)}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Missing Fields:</span>
                <Badge variant="outline" className="text-xs">
                  {validation.missingFields.length}
                </Badge>
              </div>
            </div>

            {/* Errors */}
            {validation.errors.length > 0 && (
              <div>
                <h4 className="font-medium text-sm mb-2">Validation Errors:</h4>
                <ul className="space-y-1">
                  {validation.errors.map((error, index) => (
                    <li key={index} className="text-sm text-red-600 flex items-start gap-2">
                      <XCircle className="h-3 w-3 mt-0.5 flex-shrink-0" />
                      {error}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Missing Fields */}
            {validation.missingFields.length > 0 && (
              <div>
                <h4 className="font-medium text-sm mb-2">Missing Fields:</h4>
                <div className="flex flex-wrap gap-1">
                  {validation.missingFields.map((field, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {field}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Suggestions */}
            {validation.suggestions.length > 0 && (
              <div>
                <h4 className="font-medium text-sm mb-2">Suggestions:</h4>
                <ul className="space-y-1">
                  {validation.suggestions.map((suggestion, index) => (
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