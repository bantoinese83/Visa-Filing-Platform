'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Lightbulb, Sparkles, Loader2, AlertCircle } from 'lucide-react'

interface AIInsightsGeneratorProps {
  applicationId: string
  onInsightsGenerated?: (insights: string[]) => void
}

export function AIInsightsGenerator({
  applicationId,
  onInsightsGenerated
}: AIInsightsGeneratorProps) {
  const [insights, setInsights] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGenerateInsights = async () => {
    setIsGenerating(true)
    setError(null)

    try {
      const response = await fetch('/api/ai/insights', {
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
        setInsights(result.data.insights)
        onInsightsGenerated?.(result.data.insights)
      } else {
        setError(result.error || 'Failed to generate insights')
      }
    } catch (err) {
      setError('Failed to generate insights')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5" />
          AI Insights Generator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Application Insights</p>
            <p className="text-sm text-gray-500">AI-powered analysis and recommendations</p>
          </div>
          <Button
            onClick={handleGenerateInsights}
            disabled={isGenerating}
            className="flex items-center gap-2"
          >
            {isGenerating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            {isGenerating ? 'Generating...' : 'Generate Insights'}
          </Button>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-md">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {insights.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-blue-600" />
              <h4 className="font-medium text-sm">AI-Generated Insights</h4>
              <Badge variant="outline" className="text-xs">
                {insights.length} insights
              </Badge>
            </div>
            <ul className="space-y-2">
              {insights.map((insight, index) => (
                <li key={index} className="text-sm text-gray-700 flex items-start gap-2 p-3 bg-blue-50 border border-blue-200 rounded-md">
                  <Lightbulb className="h-3 w-3 mt-0.5 flex-shrink-0 text-blue-600" />
                  {insight}
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
} 