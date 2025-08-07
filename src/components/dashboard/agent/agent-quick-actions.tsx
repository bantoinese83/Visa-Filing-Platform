'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Search, 
  FileText, 
  MessageSquare, 
  Settings, 
  Download,
  Upload,
  Users,
  BarChart3
} from 'lucide-react'
import Link from 'next/link'

export default function AgentQuickActions() {
  const actions = [
    {
      title: 'Review Applications',
      description: 'Review pending applications and documents',
      icon: FileText,
      href: '/dashboard/agent/applications',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Client Communication',
      description: 'Send messages and updates to clients',
      icon: MessageSquare,
      href: '/dashboard/agent/messages',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Document Verification',
      description: 'Review and approve uploaded documents',
      icon: Upload,
      href: '/dashboard/agent/documents',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Performance Analytics',
      description: 'View your performance metrics and reports',
      icon: BarChart3,
      href: '/dashboard/agent/analytics',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Client Management',
      description: 'Manage your assigned clients',
      icon: Users,
      href: '/dashboard/agent/clients',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
    },
    {
      title: 'Export Reports',
      description: 'Download reports and application data',
      icon: Download,
      href: '/dashboard/agent/reports',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    }
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {actions.map((action, index) => {
            const Icon = action.icon
            return (
              <Button
                key={index}
                variant="outline"
                className="h-auto p-4 flex flex-col items-start space-y-2 hover:shadow-md transition-shadow"
                asChild
              >
                <Link href={action.href}>
                  <div className={`p-2 rounded-lg ${action.bgColor}`}>
                    <Icon className={`h-5 w-5 ${action.color}`} />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-foreground">
                      {action.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {action.description}
                    </p>
                  </div>
                </Link>
              </Button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
} 