'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AuthUser } from '@/lib/auth'
import { UserRole } from '@prisma/client'
import { 
  Home, 
  FileText, 
  Users, 
  Settings, 
  BarChart3, 
  MessageSquare,
  Upload,
  CreditCard,
  HelpCircle,
  ChevronDown,
  Shield,
  Sparkles,
  User
} from 'lucide-react'

interface DashboardSidebarProps {
  user: AuthUser
}

interface NavItem {
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  roles: UserRole[]
  badge?: string
  key: string
}

const navItems: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: Home,
    roles: [UserRole.APPLICANT, UserRole.AGENT, UserRole.ADMIN],
    key: 'dashboard'
  },
  {
    label: 'Agent Dashboard',
    href: '/dashboard/agent',
    icon: Home,
    roles: [UserRole.AGENT],
    key: 'agent-dashboard'
  },
  {
    label: 'Applications',
    href: '/dashboard/applications',
    icon: FileText,
    roles: [UserRole.APPLICANT, UserRole.AGENT, UserRole.ADMIN],
    key: 'applications'
  },
  {
    label: 'Assigned Applications',
    href: '/dashboard/agent/applications',
    icon: FileText,
    roles: [UserRole.AGENT],
    key: 'agent-applications'
  },
  {
    label: 'Documents',
    href: '/dashboard/documents',
    icon: Upload,
    roles: [UserRole.APPLICANT, UserRole.AGENT, UserRole.ADMIN],
    key: 'documents'
  },
  {
    label: 'Document Verification',
    href: '/dashboard/agent/documents',
    icon: Upload,
    roles: [UserRole.AGENT],
    key: 'agent-documents'
  },
  {
    label: 'Messages',
    href: '/dashboard/messages',
    icon: MessageSquare,
    roles: [UserRole.APPLICANT, UserRole.AGENT, UserRole.ADMIN],
    badge: '3',
    key: 'messages'
  },
  {
    label: 'Client Communication',
    href: '/dashboard/agent/messages',
    icon: MessageSquare,
    roles: [UserRole.AGENT],
    key: 'agent-messages'
  },
  {
    label: 'Payments',
    href: '/dashboard/payments',
    icon: CreditCard,
    roles: [UserRole.APPLICANT, UserRole.ADMIN],
    key: 'payments'
  },
  {
    label: 'Financial Reports',
    href: '/dashboard/admin/financials',
    icon: CreditCard,
    roles: [UserRole.ADMIN],
    key: 'admin-financials'
  },
  {
    label: 'AI Features',
    href: '/dashboard/ai-features',
    icon: Sparkles,
    roles: [UserRole.APPLICANT, UserRole.AGENT, UserRole.ADMIN],
    key: 'ai-features'
  },
  {
    label: 'Analytics',
    href: '/dashboard/admin/analytics',
    icon: BarChart3,
    roles: [UserRole.ADMIN],
    key: 'admin-analytics'
  },
  {
    label: 'Agent Analytics',
    href: '/dashboard/agent/analytics',
    icon: BarChart3,
    roles: [UserRole.AGENT],
    key: 'agent-analytics'
  },
  {
    label: 'User Management',
    href: '/dashboard/admin/users',
    icon: Users,
    roles: [UserRole.ADMIN],
    key: 'admin-users'
  },
  {
    label: 'Security',
    href: '/dashboard/admin/security',
    icon: Shield,
    roles: [UserRole.ADMIN],
    key: 'admin-security'
  },
  {
    label: 'Settings',
    href: '/dashboard/admin/settings',
    icon: Settings,
    roles: [UserRole.ADMIN],
    key: 'admin-settings'
  },
  {
    label: 'Help & Support',
    href: '/dashboard/help',
    icon: HelpCircle,
    roles: [UserRole.APPLICANT, UserRole.AGENT, UserRole.ADMIN],
    key: 'help'
  }
]

export default function DashboardSidebar({ user }: DashboardSidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/')
  }

  // Filter navigation items based on user role
  const filteredNavItems = navItems.filter(item => {
    return item.roles.includes(user.role) || user.role === UserRole.ADMIN
  })

  return (
    <aside className={`bg-white border-r border-gray-200 shadow-sm transition-all duration-200 ${collapsed ? 'w-16' : 'w-64'}`}>
      <div className="flex flex-col h-full">
        {/* Collapse button */}
        <div className="p-4 border-b border-gray-200">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 transition-colors"
          >
            <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${collapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {filteredNavItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)
            
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`saas-nav-item ${active ? 'saas-nav-item-active' : 'saas-nav-item-inactive'}`}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1 ml-3">{item.label}</span>
                    {item.badge && (
                      <span className="bg-primary text-white text-xs px-2 py-1 rounded-full font-medium">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            )
          })}
        </nav>

        {/* User profile section */}
        <div className="p-4 border-t border-gray-200">
          <div className={`flex items-center space-x-3 ${collapsed ? 'justify-center' : ''}`}>
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-gray-600" />
            </div>
            
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user.displayName || user.email}
                </p>
                <p className="text-xs text-gray-500">
                  {user.role.toLowerCase()}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  )
} 