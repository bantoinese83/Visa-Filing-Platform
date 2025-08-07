'use client'

import Link from 'next/link'
import { UserRole } from '@prisma/client'
import { 
  Plus, 
  Upload, 
  MessageSquare, 
  Settings, 
  Users, 
  BarChart3,
  FileText,
  CreditCard,
  ArrowRight
} from 'lucide-react'

interface QuickActionsProps {
  userRole: UserRole
}

export default function QuickActions({ userRole }: QuickActionsProps) {
  const getActionsForRole = () => {
    switch (userRole) {
      case UserRole.APPLICANT:
        return [
          {
            title: 'New Application',
            description: 'Start a new visa application',
            href: '/dashboard/new-application',
            icon: Plus,
            color: 'text-primary',
            bgColor: 'bg-primary/10'
          },
          {
            title: 'Upload Documents',
            description: 'Upload required documents',
            href: '/dashboard/documents/upload',
            icon: Upload,
            color: 'text-success',
            bgColor: 'bg-success/10'
          },
          {
            title: 'Contact Support',
            description: 'Get help from our team',
            href: '/dashboard/messages',
            icon: MessageSquare,
            color: 'text-info',
            bgColor: 'bg-info/10'
          },
          {
            title: 'Payment History',
            description: 'View your payment records',
            href: '/dashboard/payments',
            icon: CreditCard,
            color: 'text-accent',
            bgColor: 'bg-accent/10'
          }
        ]
      
      case UserRole.AGENT:
        return [
          {
            title: 'Review Applications',
            description: 'Review pending applications',
            href: '/dashboard/applications?status=pending',
            icon: FileText,
            color: 'text-primary',
            bgColor: 'bg-primary/10'
          },
          {
            title: 'Send Messages',
            description: 'Communicate with applicants',
            href: '/dashboard/messages',
            icon: MessageSquare,
            color: 'text-info',
            bgColor: 'bg-info/10'
          },
          {
            title: 'View Analytics',
            description: 'Check your performance',
            href: '/dashboard/analytics',
            icon: BarChart3,
            color: 'text-success',
            bgColor: 'bg-success/10'
          },
          {
            title: 'Settings',
            description: 'Manage your preferences',
            href: '/dashboard/settings',
            icon: Settings,
            color: 'text-gray-600',
            bgColor: 'bg-gray-100'
          }
        ]
      
      case UserRole.ADMIN:
        return [
          {
            title: 'Manage Users',
            description: 'Add or modify user accounts',
            href: '/dashboard/admin/users',
            icon: Users,
            color: 'text-primary',
            bgColor: 'bg-primary/10'
          },
          {
            title: 'View Analytics',
            description: 'Platform performance metrics',
            href: '/dashboard/admin/analytics',
            icon: BarChart3,
            color: 'text-success',
            bgColor: 'bg-success/10'
          },
          {
            title: 'Financial Reports',
            description: 'Revenue and payment reports',
            href: '/dashboard/admin/financials',
            icon: CreditCard,
            color: 'text-accent',
            bgColor: 'bg-accent/10'
          },
          {
            title: 'System Settings',
            description: 'Configure platform settings',
            href: '/dashboard/admin/settings',
            icon: Settings,
            color: 'text-gray-600',
            bgColor: 'bg-gray-100'
          }
        ]
      
      default:
        return []
    }
  }

  const actions = getActionsForRole()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
          <p className="text-sm text-gray-600 mt-1">Common tasks and shortcuts for your role.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action) => {
          const Icon = action.icon
          
          return (
            <Link
              key={action.title}
              href={action.href}
              className="saas-card p-6 hover:shadow-md transition-all duration-200 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${action.bgColor} rounded-lg flex items-center justify-center`}>
                  <Icon className={`h-6 w-6 ${action.color}`} />
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all duration-200" />
              </div>
              
              <div className="space-y-2">
                <h3 className={`font-semibold ${action.color} group-hover:text-gray-900 transition-colors duration-200`}>
                  {action.title}
                </h3>
                <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-200">
                  {action.description}
                </p>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
} 