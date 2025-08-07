'use client'

import { UserRole } from '@prisma/client'
import { 
  FileText, 
  Users, 
  DollarSign, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  TrendingUp
} from 'lucide-react'

interface DashboardStatsProps {
  stats: any
  userRole: UserRole
}

export default function DashboardStats({ stats, userRole }: DashboardStatsProps) {
  const getStatsForRole = () => {
    switch (userRole) {
      case UserRole.APPLICANT:
        return [
          {
            title: 'Total Applications',
            value: stats.totalApplications,
            icon: FileText,
            color: 'text-primary',
            bgColor: 'bg-primary/10',
            change: '+12%',
            changeType: 'positive'
          },
          {
            title: 'Pending Applications',
            value: stats.pendingApplications,
            icon: Clock,
            color: 'text-warning',
            bgColor: 'bg-warning/10',
            change: '+5%',
            changeType: 'neutral'
          },
          {
            title: 'Completed Applications',
            value: stats.completedApplications,
            icon: CheckCircle,
            color: 'text-success',
            bgColor: 'bg-success/10',
            change: '+8%',
            changeType: 'positive'
          },
          {
            title: 'Total Spent',
            value: `$${stats.totalSpent.toFixed(2)}`,
            icon: DollarSign,
            color: 'text-accent',
            bgColor: 'bg-accent/10',
            change: '+15%',
            changeType: 'positive'
          }
        ]
      
      case UserRole.AGENT:
        return [
          {
            title: 'Assigned Applications',
            value: stats.assignedApplications,
            icon: FileText,
            color: 'text-primary',
            bgColor: 'bg-primary/10',
            change: '+3%',
            changeType: 'positive'
          },
          {
            title: 'Pending Reviews',
            value: stats.pendingReviews,
            icon: AlertCircle,
            color: 'text-warning',
            bgColor: 'bg-warning/10',
            change: '-2%',
            changeType: 'negative'
          },
          {
            title: 'Completed This Month',
            value: stats.completedThisMonth,
            icon: CheckCircle,
            color: 'text-success',
            bgColor: 'bg-success/10',
            change: '+18%',
            changeType: 'positive'
          },
          {
            title: 'Avg Processing Time',
            value: `${stats.averageProcessingTime} days`,
            icon: Clock,
            color: 'text-info',
            bgColor: 'bg-info/10',
            change: '-1 day',
            changeType: 'positive'
          }
        ]
      
      case UserRole.ADMIN:
        return [
          {
            title: 'Total Applications',
            value: stats.totalApplications,
            icon: FileText,
            color: 'text-primary',
            bgColor: 'bg-primary/10',
            change: '+25%',
            changeType: 'positive'
          },
          {
            title: 'Total Users',
            value: stats.totalUsers,
            icon: Users,
            color: 'text-info',
            bgColor: 'bg-info/10',
            change: '+8%',
            changeType: 'positive'
          },
          {
            title: 'Revenue This Month',
            value: `$${stats.revenueThisMonth?.toFixed(2) || '0.00'}`,
            icon: DollarSign,
            color: 'text-accent',
            bgColor: 'bg-accent/10',
            change: '+32%',
            changeType: 'positive'
          },
          {
            title: 'Active Agents',
            value: stats.activeAgents || 0,
            icon: TrendingUp,
            color: 'text-success',
            bgColor: 'bg-success/10',
            change: '+5%',
            changeType: 'positive'
          }
        ]
      
      default:
        return []
    }
  }

  const statsData = getStatsForRole()

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsData.map((stat, index) => {
        const Icon = stat.icon
        
        return (
          <div
            key={stat.title}
            className="saas-card p-6 hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                <Icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="text-right">
                <span className={`text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-success' : 
                  stat.changeType === 'negative' ? 'text-error' : 'text-gray-500'
                }`}>
                  {stat.change}
                </span>
                <p className="text-xs text-gray-500">vs last month</p>
              </div>
            </div>
            
            <div className="space-y-1">
              <h3 className="text-sm font-medium text-gray-600">
                {stat.title}
              </h3>
              <p className={`text-2xl font-bold ${stat.color}`}>
                {stat.value}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
} 