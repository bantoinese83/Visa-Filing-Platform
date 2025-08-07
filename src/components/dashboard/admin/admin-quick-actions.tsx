'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Users, 
  Settings, 
  FileText, 
  CreditCard, 
  Shield, 
  Database,
  Bell,
  BarChart3
} from 'lucide-react'
import Link from 'next/link'

interface QuickActionProps {
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  href: string
  variant?: 'default' | 'secondary' | 'outline'
}

function QuickAction({ title, description, icon: Icon, href, variant = 'default' }: QuickActionProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center space-x-2">
          <Icon className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-base">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground mb-4">{description}</p>
        <Button asChild variant={variant} className="w-full">
          <Link href={href}>
            {title}
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}

export default function AdminQuickActions() {
  const quickActions = [
    {
      title: 'User Management',
      description: 'Manage users, roles, and permissions across the platform',
      icon: Users,
      href: '/dashboard/admin/users'
    },
    {
      title: 'System Settings',
      description: 'Configure platform settings, integrations, and system preferences',
      icon: Settings,
      href: '/dashboard/admin/settings'
    },
    {
      title: 'Application Review',
      description: 'Review and manage visa applications and processing workflows',
      icon: FileText,
      href: '/dashboard/admin/applications'
    },
    {
      title: 'Financial Reports',
      description: 'View revenue reports, payment analytics, and financial insights',
      icon: CreditCard,
      href: '/dashboard/admin/financials'
    },
    {
      title: 'Security & Compliance',
      description: 'Monitor security logs, compliance status, and audit trails',
      icon: Shield,
      href: '/dashboard/admin/security'
    },
    {
      title: 'Database Management',
      description: 'Manage database backups, migrations, and data integrity',
      icon: Database,
      href: '/dashboard/admin/database'
    },
    {
      title: 'Notifications',
      description: 'Configure system notifications and alert preferences',
      icon: Bell,
      href: '/dashboard/admin/notifications'
    },
    {
      title: 'Analytics Dashboard',
      description: 'Comprehensive analytics and reporting tools',
      icon: BarChart3,
      href: '/dashboard/admin/analytics'
    }
  ]

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <QuickAction key={index} {...action} />
          ))}
        </div>
      </div>
    </div>
  )
} 