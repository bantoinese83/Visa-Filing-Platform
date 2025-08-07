'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  FileText, 
  CreditCard,
  Calendar,
  Download,
  Eye
} from 'lucide-react'

interface AnalyticsMetricProps {
  title: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
  icon: React.ComponentType<{ className?: string }>
}

function AnalyticsMetric({ title, value, change, trend, icon: Icon }: AnalyticsMetricProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className={`text-xs ${
          trend === 'up' ? 'text-green-600' : 
          trend === 'down' ? 'text-red-600' : 
          'text-muted-foreground'
        }`}>
          {change}
        </p>
      </CardContent>
    </Card>
  )
}

interface TopPerformerProps {
  name: string
  role: string
  metric: string
  value: string
  change: string
}

function TopPerformer({ name, role, metric, value, change }: TopPerformerProps) {
  return (
    <div className="flex items-center justify-between p-4 border-b border-border last:border-b-0">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-medium">
            {name[0].toUpperCase()}
          </span>
        </div>
        <div>
          <p className="font-medium">{name}</p>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-medium">{value}</p>
        <p className="text-sm text-muted-foreground">{metric}</p>
        <p className="text-xs text-green-600">{change}</p>
      </div>
    </div>
  )
}

export default function AdminAnalytics() {
  const [timeRange, setTimeRange] = useState('30d')

  // Mock data - in real app, fetch from API
  const analyticsMetrics = [
    {
      title: 'Total Users',
      value: '1,234',
      change: '+12.5% from last month',
      trend: 'up' as const,
      icon: Users
    },
    {
      title: 'Active Applications',
      value: '456',
      change: '+8.2% from last month',
      trend: 'up' as const,
      icon: FileText
    },
    {
      title: 'Revenue',
      value: '$125,430',
      change: '+15.3% from last month',
      trend: 'up' as const,
      icon: CreditCard
    },
    {
      title: 'Success Rate',
      value: '94.2%',
      change: '+2.1% from last month',
      trend: 'up' as const,
      icon: TrendingUp
    },
    {
      title: 'Avg Processing Time',
      value: '4.2 days',
      change: '-0.8 days from last month',
      trend: 'up' as const,
      icon: Calendar
    },
    {
      title: 'Agent Performance',
      value: '87.5%',
      change: '+3.2% from last month',
      trend: 'up' as const,
      icon: BarChart3
    }
  ]

  const topPerformers: TopPerformerProps[] = [
    {
      name: 'Sarah Johnson',
      role: 'Agent',
      metric: 'Applications Processed',
      value: '45',
      change: '+12 this month'
    },
    {
      name: 'Mike Chen',
      role: 'Agent',
      metric: 'Success Rate',
      value: '96.8%',
      change: '+2.3% this month'
    },
    {
      name: 'John Doe',
      role: 'Applicant',
      metric: 'Applications Submitted',
      value: '3',
      change: '+1 this month'
    }
  ]

  const visaTypeStats = [
    { type: 'Tourist Visa', count: 156, percentage: 45 },
    { type: 'Business Visa', count: 89, percentage: 26 },
    { type: 'Student Visa', count: 67, percentage: 19 },
    { type: 'Work Visa', count: 34, percentage: 10 }
  ]

  const destinationStats = [
    { country: 'United States', count: 123, percentage: 35 },
    { country: 'United Kingdom', count: 89, percentage: 26 },
    { country: 'Canada', count: 67, percentage: 19 },
    { country: 'Australia', count: 45, percentage: 13 },
    { country: 'Others', count: 26, percentage: 7 }
  ]

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="px-3 py-2 border border-border rounded-md bg-background"
                >
                  <option value="7d">Last 7 days</option>
                  <option value="30d">Last 30 days</option>
                  <option value="90d">Last 90 days</option>
                  <option value="1y">Last year</option>
                </select>
              </div>
            </div>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Analytics
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {analyticsMetrics.map((metric, index) => (
          <AnalyticsMetric key={index} {...metric} />
        ))}
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>User Growth Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">User growth chart will be displayed here</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center">
                <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Revenue chart will be displayed here</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Performers */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5" />
            <span>Top Performers</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {topPerformers.map((performer, index) => (
              <TopPerformer key={index} {...performer} />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detailed Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Visa Type Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {visaTypeStats.map((stat, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">{stat.type}</span>
                    <span className="text-sm font-medium">{stat.count}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full" 
                      style={{ width: `${stat.percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{stat.percentage}%</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Destinations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {destinationStats.map((stat, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">{stat.country}</span>
                    <span className="text-sm font-medium">{stat.count}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full" 
                      style={{ width: `${stat.percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{stat.percentage}%</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">94.2%</div>
              <p className="text-sm text-green-600">Success Rate</p>
              <p className="text-xs text-muted-foreground">+2.1% from last month</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">4.2 days</div>
              <p className="text-sm text-blue-600">Avg Processing Time</p>
              <p className="text-xs text-muted-foreground">-0.8 days from last month</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">87.5%</div>
              <p className="text-sm text-purple-600">Agent Satisfaction</p>
              <p className="text-xs text-muted-foreground">+3.2% from last month</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 