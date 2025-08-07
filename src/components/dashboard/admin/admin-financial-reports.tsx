'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  CreditCard, 
  TrendingUp, 
  DollarSign, 
  Users, 
  FileText,
  Download,
  Calendar,
  Filter
} from 'lucide-react'

interface FinancialMetricProps {
  title: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
  icon: React.ComponentType<{ className?: string }>
}

function FinancialMetric({ title, value, change, trend, icon: Icon }: FinancialMetricProps) {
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

interface TransactionProps {
  id: string
  amount: string
  status: 'completed' | 'pending' | 'failed'
  user: string
  application: string
  date: string
  method: string
}

function TransactionRow({ id, amount, status, user, application, date, method }: TransactionProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="default">Completed</Badge>
      case 'pending':
        return <Badge variant="secondary">Pending</Badge>
      case 'failed':
        return <Badge variant="destructive">Failed</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <div className="flex items-center justify-between p-4 border-b border-border last:border-b-0">
      <div className="flex items-center space-x-4">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
          <CreditCard className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="font-medium">{application}</p>
          <p className="text-sm text-muted-foreground">{user}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-medium">{amount}</p>
        <p className="text-sm text-muted-foreground">{method}</p>
      </div>
      <div className="text-right">
        {getStatusBadge(status)}
        <p className="text-sm text-muted-foreground">{date}</p>
      </div>
    </div>
  )
}

export default function AdminFinancialReports() {
  const [timeRange, setTimeRange] = useState('30d')

  // Mock data - in real app, fetch from API
  const financialMetrics = [
    {
      title: 'Total Revenue',
      value: '$125,430',
      change: '+12.5% from last month',
      trend: 'up' as const,
      icon: DollarSign
    },
    {
      title: 'Monthly Revenue',
      value: '$45,678',
      change: '+8.2% from last month',
      trend: 'up' as const,
      icon: TrendingUp
    },
    {
      title: 'Average Transaction',
      value: '$299',
      change: '+5.1% from last month',
      trend: 'up' as const,
      icon: CreditCard
    },
    {
      title: 'Success Rate',
      value: '98.5%',
      change: '+0.3% from last month',
      trend: 'up' as const,
      icon: Users
    }
  ]

  const recentTransactions: TransactionProps[] = [
    {
      id: '1',
      amount: '$299.00',
      status: 'completed',
      user: 'John Doe',
      application: 'APP-2024-001',
      date: '2024-02-15',
      method: 'Credit Card'
    },
    {
      id: '2',
      amount: '$299.00',
      status: 'completed',
      user: 'Jane Smith',
      application: 'APP-2024-002',
      date: '2024-02-14',
      method: 'Credit Card'
    },
    {
      id: '3',
      amount: '$299.00',
      status: 'pending',
      user: 'Bob Johnson',
      application: 'APP-2024-003',
      date: '2024-02-14',
      method: 'Bank Transfer'
    },
    {
      id: '4',
      amount: '$299.00',
      status: 'completed',
      user: 'Alice Brown',
      application: 'APP-2024-004',
      date: '2024-02-13',
      method: 'Credit Card'
    },
    {
      id: '5',
      amount: '$299.00',
      status: 'failed',
      user: 'Charlie Wilson',
      application: 'APP-2024-005',
      date: '2024-02-13',
      method: 'Credit Card'
    }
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
              Export Report
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Financial Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {financialMetrics.map((metric, index) => (
          <FinancialMetric key={index} {...metric} />
        ))}
      </div>

      {/* Revenue Chart Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Revenue chart will be displayed here</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Recent Transactions</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {recentTransactions.map((transaction) => (
              <TransactionRow key={transaction.id} {...transaction} />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Credit Card</span>
                <span className="font-medium">75%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Bank Transfer</span>
                <span className="font-medium">20%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '20%' }}></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Other</span>
                <span className="font-medium">5%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '5%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Application Status Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Completed</span>
                <span className="font-medium">$98,450</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">In Progress</span>
                <span className="font-medium">$15,230</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Pending</span>
                <span className="font-medium">$8,750</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Failed</span>
                <span className="font-medium">$3,000</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 