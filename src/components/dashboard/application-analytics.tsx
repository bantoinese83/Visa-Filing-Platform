'use client'

import { useState } from 'react'
import { BarChart3, TrendingUp, Clock, CheckCircle, XCircle, AlertCircle, Calendar, DollarSign } from 'lucide-react'

interface Application {
  id: string
  applicationNumber: string
  visaType: string
  destination: string
  status: string
  submittedAt?: Date
  completedAt?: Date
  totalCost?: number
  paidAmount?: number
  priority: string
}

interface ApplicationAnalyticsProps {
  applications: Application[]
  timeRange: '30d' | '90d' | '1y' | 'all'
  onTimeRangeChange: (range: '30d' | '90d' | '1y' | 'all') => void
}

export default function ApplicationAnalytics({
  applications,
  timeRange,
  onTimeRangeChange
}: ApplicationAnalyticsProps) {
  const [selectedMetric, setSelectedMetric] = useState<'status' | 'visaType' | 'destination'>('status')

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return 'text-green-600 bg-green-100'
      case 'APPROVED':
        return 'text-blue-600 bg-blue-100'
      case 'REJECTED':
        return 'text-red-600 bg-red-100'
      case 'UNDER_REVIEW':
        return 'text-yellow-600 bg-yellow-100'
      case 'DRAFT':
        return 'text-gray-600 bg-gray-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return <CheckCircle className="w-4 h-4" />
      case 'APPROVED':
        return <CheckCircle className="w-4 h-4" />
      case 'REJECTED':
        return <XCircle className="w-4 h-4" />
      case 'UNDER_REVIEW':
        return <Clock className="w-4 h-4" />
      case 'DRAFT':
        return <AlertCircle className="w-4 h-4" />
      default:
        return <AlertCircle className="w-4 h-4" />
    }
  }

  const calculateMetrics = () => {
    const totalApplications = applications.length
    const completedApplications = applications.filter(app => app.status === 'COMPLETED').length
    const approvedApplications = applications.filter(app => app.status === 'APPROVED').length
    const rejectedApplications = applications.filter(app => app.status === 'REJECTED').length
    const pendingApplications = applications.filter(app => 
      ['DRAFT', 'SUBMITTED', 'UNDER_REVIEW', 'DOCUMENTS_REQUESTED'].includes(app.status)
    ).length

    const successRate = totalApplications > 0 ? ((completedApplications + approvedApplications) / totalApplications) * 100 : 0
    const rejectionRate = totalApplications > 0 ? (rejectedApplications / totalApplications) * 100 : 0

    const totalSpent = applications.reduce((sum, app) => sum + (app.paidAmount || 0), 0)
    const averageCost = totalApplications > 0 ? totalSpent / totalApplications : 0

    const processingTimes = applications
      .filter(app => app.submittedAt && app.completedAt)
      .map(app => {
        const submitted = new Date(app.submittedAt!)
        const completed = new Date(app.completedAt!)
        return Math.ceil((completed.getTime() - submitted.getTime()) / (1000 * 60 * 60 * 24))
      })

    const averageProcessingTime = processingTimes.length > 0 
      ? processingTimes.reduce((sum, time) => sum + time, 0) / processingTimes.length 
      : 0

    return {
      totalApplications,
      completedApplications,
      approvedApplications,
      rejectedApplications,
      pendingApplications,
      successRate,
      rejectionRate,
      totalSpent,
      averageCost,
      averageProcessingTime
    }
  }

  const getStatusDistribution = () => {
    const statusCounts: Record<string, number> = {}
    applications.forEach(app => {
      statusCounts[app.status] = (statusCounts[app.status] || 0) + 1
    })
    return Object.entries(statusCounts).map(([status, count]) => ({
      status,
      count,
      percentage: (count / applications.length) * 100
    }))
  }

  const getVisaTypeDistribution = () => {
    const typeCounts: Record<string, number> = {}
    applications.forEach(app => {
      typeCounts[app.visaType] = (typeCounts[app.visaType] || 0) + 1
    })
    return Object.entries(typeCounts).map(([type, count]) => ({
      type,
      count,
      percentage: (count / applications.length) * 100
    }))
  }

  const getDestinationDistribution = () => {
    const destinationCounts: Record<string, number> = {}
    applications.forEach(app => {
      destinationCounts[app.destination] = (destinationCounts[app.destination] || 0) + 1
    })
    return Object.entries(destinationCounts).map(([destination, count]) => ({
      destination,
      count,
      percentage: (count / applications.length) * 100
    }))
  }

  const metrics = calculateMetrics()
  const statusDistribution = getStatusDistribution()
  const visaTypeDistribution = getVisaTypeDistribution()
  const destinationDistribution = getDestinationDistribution()

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Application Analytics</h3>
          <p className="text-sm text-gray-500">Track your application performance and trends</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <select
            value={timeRange}
            onChange={(e) => onTimeRangeChange(e.target.value as '30d' | '90d' | '1y' | 'all')}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm"
          >
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
            <option value="all">All time</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Applications</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.totalApplications}</p>
            </div>
            <BarChart3 className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <p className="text-2xl font-bold text-green-600">{metrics.successRate.toFixed(1)}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Processing Time</p>
              <p className="text-2xl font-bold text-blue-600">{metrics.averageProcessingTime.toFixed(0)} days</p>
            </div>
            <Clock className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Spent</p>
              <p className="text-2xl font-bold text-purple-600">{formatCurrency(metrics.totalSpent)}</p>
            </div>
            <DollarSign className="w-8 h-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Status Overview */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Application Status Overview</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{metrics.completedApplications}</div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{metrics.approvedApplications}</div>
            <div className="text-sm text-gray-600">Approved</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">{metrics.pendingApplications}</div>
            <div className="text-sm text-gray-600">Pending</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">{metrics.rejectedApplications}</div>
            <div className="text-sm text-gray-600">Rejected</div>
          </div>
        </div>
      </div>

      {/* Distribution Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Status Distribution</h4>
          <div className="space-y-3">
            {statusDistribution.map((item) => (
              <div key={item.status} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {getStatusIcon(item.status)}
                  <span className="text-sm font-medium capitalize">
                    {item.status.toLowerCase().replace('_', ' ')}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-12 text-right">
                    {item.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Visa Type Distribution */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Visa Type Distribution</h4>
          <div className="space-y-3">
            {visaTypeDistribution.slice(0, 5).map((item) => (
              <div key={item.type} className="flex items-center justify-between">
                <span className="text-sm font-medium capitalize">
                  {item.type.replace('_', ' ')}
                </span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-12 text-right">
                    {item.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Applications */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Recent Applications</h4>
        <div className="space-y-3">
          {applications.slice(0, 5).map((application) => (
            <div key={application.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  {getStatusIcon(application.status)}
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                    {application.status}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {application.visaType} - {application.destination}
                  </p>
                  <p className="text-xs text-gray-500">
                    {application.applicationNumber} • {application.priority} Priority
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  {application.totalCost ? formatCurrency(application.totalCost) : 'N/A'}
                </p>
                <p className="text-xs text-gray-500">
                  {application.submittedAt ? new Date(application.submittedAt).toLocaleDateString() : 'Not submitted'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
} 