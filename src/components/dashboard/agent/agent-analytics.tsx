'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  DollarSign,
  FileText,
  Users,
  BarChart3
} from 'lucide-react'

interface Analytics {
  totalApplications: number
  completedApplications: number
  successRate: number
  completedThisMonth: number
  pendingDocuments: number
  totalRevenue: number
  averageProcessingTime: number
  applicationsByStatus: {
    draft: number
    submitted: number
    underReview: number
    documentsRequested: number
    approved: number
    rejected: number
    completed: number
  }
}

interface AgentAnalyticsProps {
  analytics: Analytics
}

export default function AgentAnalytics({ analytics }: AgentAnalyticsProps) {
  const performanceMetrics = [
    {
      title: 'Success Rate',
      value: `${analytics.successRate}%`,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      description: 'Application approval rate'
    },
    {
      title: 'Total Applications',
      value: analytics.totalApplications,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      description: 'Applications assigned to you'
    },
    {
      title: 'Completed This Month',
      value: analytics.completedThisMonth,
      icon: CheckCircle,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      description: 'Successfully processed this month'
    },
    {
      title: 'Pending Documents',
      value: analytics.pendingDocuments,
      icon: AlertCircle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      description: 'Documents awaiting review'
    },
    {
      title: 'Total Revenue',
      value: `$${analytics.totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      description: 'Revenue generated from applications'
    },
    {
      title: 'Avg Processing Time',
      value: `${analytics.averageProcessingTime} days`,
      icon: Clock,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      description: 'Average time to complete'
    }
  ]

  const statusData = [
    { label: 'Draft', value: analytics.applicationsByStatus.draft, color: 'bg-gray-500' },
    { label: 'Submitted', value: analytics.applicationsByStatus.submitted, color: 'bg-blue-500' },
    { label: 'Under Review', value: analytics.applicationsByStatus.underReview, color: 'bg-yellow-500' },
    { label: 'Documents Requested', value: analytics.applicationsByStatus.documentsRequested, color: 'bg-orange-500' },
    { label: 'Approved', value: analytics.applicationsByStatus.approved, color: 'bg-green-500' },
    { label: 'Rejected', value: analytics.applicationsByStatus.rejected, color: 'bg-red-500' },
    { label: 'Completed', value: analytics.applicationsByStatus.completed, color: 'bg-emerald-500' }
  ]

  const totalStatus = Object.values(analytics.applicationsByStatus).reduce((sum, value) => sum + value, 0)

  return (
    <div className="space-y-6">
      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {performanceMetrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {metric.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                  <Icon className={`h-4 w-4 ${metric.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">
                  {metric.value}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {metric.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Status Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Application Status Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {statusData.map((status, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full ${status.color}`}></div>
                  <span className="text-sm font-medium">{status.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold">{status.value}</span>
                  <span className="text-xs text-muted-foreground">
                    ({totalStatus > 0 ? Math.round((status.value / totalStatus) * 100) : 0}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Total Applications</span>
                <span className="font-medium">{analytics.totalApplications}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Completed</span>
                <span className="font-medium">{analytics.completedApplications}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Success Rate</span>
                <span className="font-medium">{analytics.successRate}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">This Month</span>
                <span className="font-medium">{analytics.completedThisMonth}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Total Revenue</span>
                <span className="font-medium">${analytics.totalRevenue.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Avg per Application</span>
                <span className="font-medium">
                  ${analytics.totalApplications > 0 ? (analytics.totalRevenue / analytics.totalApplications).toFixed(2) : '0.00'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Processing Time</span>
                <span className="font-medium">{analytics.averageProcessingTime} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Pending Documents</span>
                <span className="font-medium">{analytics.pendingDocuments}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 