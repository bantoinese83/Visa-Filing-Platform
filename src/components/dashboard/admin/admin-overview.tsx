'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, FileText, CreditCard, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react'

interface OverviewCardProps {
  title: string
  value: string | number
  change?: string
  icon: React.ComponentType<{ className?: string }>
  trend?: 'up' | 'down' | 'neutral'
}

function OverviewCard({ title, value, change, icon: Icon, trend }: OverviewCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change && (
          <p className={`text-xs ${
            trend === 'up' ? 'text-green-600' : 
            trend === 'down' ? 'text-red-600' : 
            'text-muted-foreground'
          }`}>
            {change}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

export default function AdminOverview() {
  // Mock data - in real app, fetch from API
  const overviewData = [
    {
      title: 'Total Users',
      value: '1,234',
      change: '+12% from last month',
      icon: Users,
      trend: 'up' as const
    },
    {
      title: 'Active Applications',
      value: '456',
      change: '+8% from last month',
      icon: FileText,
      trend: 'up' as const
    },
    {
      title: 'Revenue This Month',
      value: '$45,678',
      change: '+15% from last month',
      icon: CreditCard,
      trend: 'up' as const
    },
    {
      title: 'Success Rate',
      value: '94.2%',
      change: '+2.1% from last month',
      icon: TrendingUp,
      trend: 'up' as const
    },
    {
      title: 'Pending Reviews',
      value: '23',
      change: '-5 from yesterday',
      icon: AlertCircle,
      trend: 'down' as const
    },
    {
      title: 'System Health',
      value: '100%',
      change: 'All systems operational',
      icon: CheckCircle,
      trend: 'neutral' as const
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {overviewData.map((item, index) => (
        <OverviewCard key={index} {...item} />
      ))}
    </div>
  )
} 