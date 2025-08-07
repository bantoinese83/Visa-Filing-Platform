'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Activity
} from 'lucide-react'
import { ApplicationStatus } from '@prisma/client'

interface AgentPerformanceProps {
  stats: {
    totalAssigned: number
    pendingReviews: number
    documentsPending: number
    completedThisMonth: number
    averageProcessingTime: number
    successRate: number
  }
  recentActivity: Array<{
    id: string
    applicationNumber: string
    status: ApplicationStatus
    updatedAt: Date
    applicant: {
      id: string
      email: string
      displayName: string | null
    }
  }>
}

const statusConfig = {
  DRAFT: { label: 'Draft', color: 'bg-gray-100 text-gray-800' },
  SUBMITTED: { label: 'Submitted', color: 'bg-blue-100 text-blue-800' },
  UNDER_REVIEW: { label: 'Under Review', color: 'bg-yellow-100 text-yellow-800' },
  DOCUMENTS_REQUESTED: { label: 'Documents Requested', color: 'bg-orange-100 text-orange-800' },
  APPROVED: { label: 'Approved', color: 'bg-green-100 text-green-800' },
  REJECTED: { label: 'Rejected', color: 'bg-red-100 text-red-800' },
  COMPLETED: { label: 'Completed', color: 'bg-emerald-100 text-emerald-800' }
}

export default function AgentPerformance({ stats, recentActivity }: AgentPerformanceProps) {
  const performanceMetrics = [
    {
      title: 'Success Rate',
      value: `${stats.successRate}%`,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Avg Processing Time',
      value: `${stats.averageProcessingTime} days`,
      icon: Clock,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Completed This Month',
      value: stats.completedThisMonth,
      icon: CheckCircle,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Performance Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Performance Metrics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {performanceMetrics.map((metric, index) => {
              const Icon = metric.icon
              return (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                      <Icon className={`h-4 w-4 ${metric.color}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {metric.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {metric.title === 'Success Rate' && 'Application approval rate'}
                        {metric.title === 'Avg Processing Time' && 'Average time to complete'}
                        {metric.title === 'Completed This Month' && 'Successfully processed'}
                      </p>
                    </div>
                  </div>
                  <div className="text-lg font-bold text-foreground">
                    {metric.value}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivity.length === 0 ? (
              <div className="text-center py-4 text-muted-foreground">
                <AlertCircle className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No recent activity</p>
              </div>
            ) : (
              recentActivity.slice(0, 5).map((activity) => (
                <div key={activity.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-foreground">
                        {activity.applicationNumber}
                      </span>
                      <Badge className={statusConfig[activity.status].color}>
                        {statusConfig[activity.status].label}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {activity.applicant.displayName || activity.applicant.email}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(activity.updatedAt).toLocaleDateString()} at {new Date(activity.updatedAt).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 