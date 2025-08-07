'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  badge?: {
    text: string
    variant: 'default' | 'secondary' | 'destructive' | 'outline'
  }
}

function StatCard({ title, value, subtitle, badge }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {badge && <Badge variant={badge.variant}>{badge.text}</Badge>}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </CardContent>
    </Card>
  )
}

export default function AdminStats() {
  const statsData = [
    {
      title: 'User Growth',
      value: '+23%',
      subtitle: 'vs last month',
      badge: { text: 'Growing', variant: 'default' as const }
    },
    {
      title: 'Application Success Rate',
      value: '94.2%',
      subtitle: 'Last 30 days',
      badge: { text: 'Excellent', variant: 'default' as const }
    },
    {
      title: 'Average Processing Time',
      value: '4.2 days',
      subtitle: 'Target: 5 days',
      badge: { text: 'On Track', variant: 'secondary' as const }
    },
    {
      title: 'Revenue Growth',
      value: '+18.5%',
      subtitle: 'vs last month',
      badge: { text: 'Strong', variant: 'default' as const }
    },
    {
      title: 'System Uptime',
      value: '99.9%',
      subtitle: 'Last 30 days',
      badge: { text: 'Excellent', variant: 'default' as const }
    },
    {
      title: 'Pending Issues',
      value: '3',
      subtitle: 'Low priority',
      badge: { text: 'Low', variant: 'outline' as const }
    }
  ]

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Platform Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {statsData.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>
      </div>
    </div>
  )
} 