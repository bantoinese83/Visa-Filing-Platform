import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Users, 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp 
} from 'lucide-react'

interface AgentStatsProps {
  stats: {
    totalAssigned: number
    pendingReviews: number
    documentsPending: number
    completedThisMonth: number
    averageProcessingTime: number
    successRate: number
  }
}

export default function AgentStats({ stats }: AgentStatsProps) {
  const statCards = [
    {
      title: 'Total Assigned',
      value: stats.totalAssigned,
      icon: Users,
      description: 'Applications assigned to you',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Pending Reviews',
      value: stats.pendingReviews,
      icon: AlertCircle,
      description: 'Applications awaiting review',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Documents Pending',
      value: stats.documentsPending,
      icon: FileText,
      description: 'Documents awaiting approval',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      title: 'Completed This Month',
      value: stats.completedThisMonth,
      icon: CheckCircle,
      description: 'Successfully processed',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Avg Processing Time',
      value: `${stats.averageProcessingTime} days`,
      icon: Clock,
      description: 'Average time to complete',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Success Rate',
      value: `${stats.successRate}%`,
      icon: TrendingUp,
      description: 'Application approval rate',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {statCards.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {stat.value}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
} 