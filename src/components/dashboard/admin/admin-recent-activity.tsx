'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  UserPlus, 
  FileText, 
  CreditCard, 
  AlertTriangle, 
  CheckCircle,
  Clock
} from 'lucide-react'

interface ActivityItemProps {
  type: 'user' | 'application' | 'payment' | 'system' | 'success' | 'warning'
  title: string
  description: string
  time: string
  user?: string
}

function ActivityItem({ type, title, description, time, user }: ActivityItemProps) {
  const getIcon = () => {
    switch (type) {
      case 'user':
        return UserPlus
      case 'application':
        return FileText
      case 'payment':
        return CreditCard
      case 'system':
        return Clock
      case 'success':
        return CheckCircle
      case 'warning':
        return AlertTriangle
      default:
        return Clock
    }
  }

  const getBadgeVariant = () => {
    switch (type) {
      case 'success':
        return 'default' as const
      case 'warning':
        return 'destructive' as const
      case 'user':
        return 'secondary' as const
      case 'application':
        return 'outline' as const
      case 'payment':
        return 'default' as const
      case 'system':
        return 'secondary' as const
      default:
        return 'outline' as const
    }
  }

  const Icon = getIcon()

  return (
    <div className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
      <div className="flex-shrink-0">
        <Icon className="h-5 w-5 text-muted-foreground" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-foreground">{title}</p>
          <Badge variant={getBadgeVariant()} className="text-xs">
            {type}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-muted-foreground">{time}</span>
          {user && (
            <span className="text-xs text-muted-foreground">by {user}</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function AdminRecentActivity() {
  const activities = [
    {
      type: 'user' as const,
      title: 'New user registered',
      description: 'John Doe created a new account as an applicant',
      time: '2 minutes ago',
      user: 'John Doe'
    },
    {
      type: 'application' as const,
      title: 'Application submitted',
      description: 'Visa application #APP-2024-001 submitted successfully',
      time: '5 minutes ago',
      user: 'Jane Smith'
    },
    {
      type: 'payment' as const,
      title: 'Payment received',
      description: 'Payment of $299.00 received for application #APP-2024-001',
      time: '8 minutes ago',
      user: 'Jane Smith'
    },
    {
      type: 'success' as const,
      title: 'Application approved',
      description: 'Visa application #APP-2024-002 approved by agent',
      time: '15 minutes ago',
      user: 'Agent Mike'
    },
    {
      type: 'system' as const,
      title: 'System backup completed',
      description: 'Daily database backup completed successfully',
      time: '1 hour ago'
    },
    {
      type: 'warning' as const,
      title: 'High system load',
      description: 'System load exceeded 80% threshold',
      time: '2 hours ago'
    },
    {
      type: 'user' as const,
      title: 'Agent assigned',
      description: 'Agent Sarah assigned to application #APP-2024-003',
      time: '3 hours ago',
      user: 'Admin'
    },
    {
      type: 'application' as const,
      title: 'Document uploaded',
      description: 'Passport document uploaded for application #APP-2024-003',
      time: '4 hours ago',
      user: 'Bob Johnson'
    }
  ]

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Recent Activity</h2>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">System Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {activities.map((activity, index) => (
                <ActivityItem key={index} {...activity} />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 