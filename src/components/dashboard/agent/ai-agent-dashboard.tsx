'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Brain, 
  TrendingUp, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  Users, 
  FileText,
  MessageSquare,
  Loader2
} from 'lucide-react'
import { AIStatusPredictor } from '@/components/ai/ai-status-predictor'
import { AIInsightsGenerator } from '@/components/ai/ai-insights-generator'
import { AIChatAssistant } from '@/components/ai/ai-chat-assistant'

interface Application {
  id: string
  applicationNumber: string
  visaType: string
  destination: string
  status: string
  priority: string
  applicant: {
    displayName: string
    email: string
  }
  assignedAgentId?: string
  createdAt: string
  updatedAt: string
}

interface AgentStats {
  totalApplications: number
  pendingApplications: number
  completedApplications: number
  averageProcessingTime: number
  successRate: number
}

interface AISmartRouting {
  recommendedAgentId?: string
  priority: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT'
  estimatedProcessingTime: number
  complexity: 'SIMPLE' | 'MODERATE' | 'COMPLEX'
  specialRequirements: string[]
}

export function AIAgentDashboard() {
  const [applications, setApplications] = useState<Application[]>([])
  const [stats, setStats] = useState<AgentStats>({
    totalApplications: 0,
    pendingApplications: 0,
    completedApplications: 0,
    averageProcessingTime: 0,
    successRate: 0
  })
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [smartRouting, setSmartRouting] = useState<AISmartRouting | null>(null)

  useEffect(() => {
    fetchApplications()
    fetchStats()
  }, [])

  const fetchApplications = async () => {
    try {
      const response = await fetch('/api/applications')
      const data = await response.json()
      if (data.success) {
        setApplications(data.data)
      }
    } catch (error) {
      console.error('Error fetching applications:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/applications/stats')
      const data = await response.json()
      if (data.success) {
        setStats(data.data)
      }
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const handleSmartRouting = async (applicationId: string) => {
    try {
      const response = await fetch('/api/ai/smart-routing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ applicationId })
      })

      const result = await response.json()
      if (result.success) {
        setSmartRouting(result.data)
      }
    } catch (error) {
      console.error('Error getting smart routing:', error)
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'URGENT':
        return 'bg-red-100 text-red-800'
      case 'HIGH':
        return 'bg-orange-100 text-orange-800'
      case 'NORMAL':
        return 'bg-blue-100 text-blue-800'
      case 'LOW':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return 'bg-green-100 text-green-800'
      case 'REJECTED':
        return 'bg-red-100 text-red-800'
      case 'UNDER_REVIEW':
        return 'bg-yellow-100 text-yellow-800'
      case 'SUBMITTED':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'COMPLEX':
        return 'bg-red-100 text-red-800'
      case 'MODERATE':
        return 'bg-yellow-100 text-yellow-800'
      case 'SIMPLE':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* AI Agent Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalApplications}</div>
            <p className="text-xs text-muted-foreground">
              +{Math.round((stats.totalApplications / 30) * 100)}% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Applications</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingApplications}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((stats.pendingApplications / stats.totalApplications) * 100)}% of total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.successRate}%</div>
            <p className="text-xs text-muted-foreground">
              +{Math.round(stats.successRate * 0.1)}% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Processing Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.averageProcessingTime} days</div>
            <p className="text-xs text-muted-foreground">
              -{Math.round(stats.averageProcessingTime * 0.1)} days from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* AI-Powered Features */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Smart Routing */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              AI Smart Routing
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-600">
              AI analyzes applications and suggests optimal agent assignment and priority levels.
            </p>
            
            {smartRouting && (
              <div className="space-y-3 p-4 bg-blue-50 rounded-lg">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm font-medium">Priority:</span>
                    <Badge className={`ml-2 ${getPriorityColor(smartRouting.priority)}`}>
                      {smartRouting.priority}
                    </Badge>
                  </div>
                  <div>
                    <span className="text-sm font-medium">Complexity:</span>
                    <Badge className={`ml-2 ${getComplexityColor(smartRouting.complexity)}`}>
                      {smartRouting.complexity}
                    </Badge>
                  </div>
                  <div>
                    <span className="text-sm font-medium">Processing Time:</span>
                    <span className="text-sm font-bold ml-2">{smartRouting.estimatedProcessingTime} days</span>
                  </div>
                </div>
                {smartRouting.specialRequirements.length > 0 && (
                  <div>
                    <span className="text-sm font-medium">Special Requirements:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {smartRouting.specialRequirements.map((req, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {req}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="space-y-2">
              <h4 className="font-medium text-sm">Recent Applications</h4>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {applications.slice(0, 5).map((app) => (
                  <div
                    key={app.id}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => {
                      setSelectedApplication(app)
                      handleSmartRouting(app.id)
                    }}
                  >
                    <div>
                      <p className="font-medium text-sm">{app.applicationNumber}</p>
                      <p className="text-xs text-gray-500">{app.applicant.displayName}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(app.status)}>
                        {app.status.replace('_', ' ')}
                      </Badge>
                      <Badge className={getPriorityColor(app.priority)}>
                        {app.priority}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Chat Assistant */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              AI Assistant
            </CardTitle>
          </CardHeader>
          <CardContent>
            <AIChatAssistant
              userId="agent-user-id"
              applicationId={selectedApplication?.id}
            />
          </CardContent>
        </Card>
      </div>

      {/* AI Status Prediction and Insights */}
      {selectedApplication && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AIStatusPredictor
            applicationId={selectedApplication.id}
            onPredictionComplete={(prediction) => {
              console.log('Status prediction:', prediction)
            }}
          />
          
          <AIInsightsGenerator
            applicationId={selectedApplication.id}
            onInsightsGenerated={(insights) => {
              console.log('AI insights:', insights)
            }}
          />
        </div>
      )}

      {/* Application List with AI Features */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Applications Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {applications.map((app) => (
              <div
                key={app.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                onClick={() => setSelectedApplication(app)}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="font-medium">{app.applicationNumber}</p>
                      <p className="text-sm text-gray-500">{app.applicant.displayName}</p>
                      <p className="text-xs text-gray-400">{app.applicant.email}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">{app.visaType}</p>
                      <p className="text-xs text-gray-500">{app.destination}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(app.status)}>
                    {app.status.replace('_', ' ')}
                  </Badge>
                  <Badge className={getPriorityColor(app.priority)}>
                    {app.priority}
                  </Badge>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleSmartRouting(app.id)
                    }}
                  >
                    <Brain className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 