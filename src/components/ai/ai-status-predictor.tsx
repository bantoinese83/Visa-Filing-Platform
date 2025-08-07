'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, Clock, AlertTriangle, CheckCircle, Loader2, Brain } from 'lucide-react'

interface AIStatusPrediction {
  predictedStatus: string
  confidence: number
  processingTime: number
  riskFactors: string[]
  recommendations: string[]
  successProbability: number
}

interface AIStatusPredictorProps {
  applicationId: string
  onPredictionComplete?: (prediction: AIStatusPrediction) => void
}

export function AIStatusPredictor({
  applicationId,
  onPredictionComplete
}: AIStatusPredictorProps) {
  const [prediction, setPrediction] = useState<AIStatusPrediction | null>(null)
  const [isPredicting, setIsPredicting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handlePredict = async () => {
    setIsPredicting(true)
    setError(null)

    try {
      const response = await fetch('/api/ai/status-prediction', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          applicationId
        })
      })

      const result = await response.json()

      if (result.success) {
        setPrediction(result.data)
        onPredictionComplete?.(result.data)
      } else {
        setError(result.error || 'Failed to predict status')
      }
    } catch (err) {
      setError('Failed to predict status')
    } finally {
      setIsPredicting(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return 'text-green-600'
      case 'REJECTED':
        return 'text-red-600'
      case 'UNDER_REVIEW':
        return 'text-yellow-600'
      default:
        return 'text-gray-600'
    }
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-green-600'
    if (confidence >= 0.6) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getSuccessColor = (probability: number) => {
    if (probability >= 0.8) return 'text-green-600'
    if (probability >= 0.6) return 'text-yellow-600'
    return 'text-red-600'
  }

  const formatStatus = (status: string) => {
    return status.replace(/_/g, ' ').toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          AI Status Prediction
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Application Status Prediction</p>
            <p className="text-sm text-gray-500">Powered by AI analysis</p>
          </div>
          <Button
            onClick={handlePredict}
            disabled={isPredicting}
            className="flex items-center gap-2"
          >
            {isPredicting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <TrendingUp className="h-4 w-4" />
            )}
            {isPredicting ? 'Predicting...' : 'Predict Status'}
          </Button>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-md">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {prediction && (
          <div className="space-y-4">
            {/* Prediction Summary */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Predicted Status:</span>
                <span className={`text-sm font-bold ${getStatusColor(prediction.predictedStatus)}`}>
                  {formatStatus(prediction.predictedStatus)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Confidence:</span>
                <span className={`text-sm font-bold ${getConfidenceColor(prediction.confidence)}`}>
                  {Math.round(prediction.confidence * 100)}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium">Processing Time:</span>
                <span className="text-sm font-bold">
                  {prediction.processingTime} days
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Success Probability:</span>
                <span className={`text-sm font-bold ${getSuccessColor(prediction.successProbability)}`}>
                  {Math.round(prediction.successProbability * 100)}%
                </span>
              </div>
            </div>

            {/* Risk Factors */}
            {prediction.riskFactors.length > 0 && (
              <div>
                <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  Risk Factors:
                </h4>
                <ul className="space-y-1">
                  {prediction.riskFactors.map((factor, index) => (
                    <li key={index} className="text-sm text-yellow-600 flex items-start gap-2">
                      <AlertTriangle className="h-3 w-3 mt-0.5 flex-shrink-0" />
                      {factor}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Recommendations */}
            {prediction.recommendations.length > 0 && (
              <div>
                <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  Recommendations:
                </h4>
                <ul className="space-y-1">
                  {prediction.recommendations.map((recommendation, index) => (
                    <li key={index} className="text-sm text-green-600 flex items-start gap-2">
                      <CheckCircle className="h-3 w-3 mt-0.5 flex-shrink-0" />
                      {recommendation}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Success Probability Bar */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Success Probability</span>
                <span className={`text-sm font-bold ${getSuccessColor(prediction.successProbability)}`}>
                  {Math.round(prediction.successProbability * 100)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    prediction.successProbability >= 0.8
                      ? 'bg-green-500'
                      : prediction.successProbability >= 0.6
                      ? 'bg-yellow-500'
                      : 'bg-red-500'
                  }`}
                  style={{ width: `${prediction.successProbability * 100}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
} 