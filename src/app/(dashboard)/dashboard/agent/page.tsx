import { getCurrentUser } from '@/lib/auth'
import { UserRole } from '@prisma/client'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import AgentStats from '@/components/dashboard/agent/agent-stats'
import AgentApplications from '@/components/dashboard/agent/agent-applications'
import AgentQuickActions from '@/components/dashboard/agent/agent-quick-actions'
import AgentPerformance from '@/components/dashboard/agent/agent-performance'

export default async function AgentDashboardPage() {
  const user = await getCurrentUser()
  
  if (!user || user.role !== UserRole.AGENT) {
    redirect('/dashboard')
  }

  // Get agent's assigned applications
  const assignedApplications = await prisma.application.findMany({
    where: { assignedAgentId: user.id },
    orderBy: { createdAt: 'desc' },
    include: {
      applicant: {
        select: {
          id: true,
          email: true,
          displayName: true,
        }
      },
      documents: {
        where: { status: 'PENDING' }
      },
      payments: {
        where: { status: 'PENDING' }
      },
      messages: {
        orderBy: { createdAt: 'desc' },
        take: 1,
        include: {
          sender: {
            select: {
              id: true,
              displayName: true,
              email: true,
            }
          }
        }
      },
      _count: {
        select: {
          documents: true,
          messages: true,
          payments: true,
        }
      }
    }
  })

  // Get agent statistics
  const stats = {
    totalAssigned: await prisma.application.count({
      where: { assignedAgentId: user.id }
    }),
    pendingReviews: await prisma.application.count({
      where: { 
        assignedAgentId: user.id,
        status: { in: ['SUBMITTED', 'UNDER_REVIEW'] }
      }
    }),
    documentsPending: await prisma.document.count({
      where: {
        application: {
          assignedAgentId: user.id
        },
        status: 'PENDING'
      }
    }),
    completedThisMonth: await prisma.application.count({
      where: { 
        assignedAgentId: user.id,
        status: { in: ['APPROVED', 'COMPLETED'] },
        completedAt: {
          gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
        }
      }
    }),
    averageProcessingTime: 7, // days
    successRate: 85, // percentage
  }

  // Get recent activity
  const recentActivity = await prisma.application.findMany({
    where: { assignedAgentId: user.id },
    orderBy: { updatedAt: 'desc' },
    take: 10,
    include: {
      applicant: {
        select: {
          id: true,
          email: true,
          displayName: true,
        }
      }
    }
  })

  return (
    <div className="space-y-6">
      {/* Welcome section */}
      <div className="bg-white rounded-lg border border-border p-6">
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Agent Dashboard
        </h1>
        <p className="text-muted-foreground">
          Manage your assigned applications and track your performance.
        </p>
      </div>

      {/* Agent Stats */}
      <AgentStats stats={stats} />

      {/* Quick Actions */}
      <AgentQuickActions />

      {/* Applications Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Assigned Applications */}
        <div className="lg:col-span-2">
          <AgentApplications applications={assignedApplications} />
        </div>

        {/* Performance & Activity */}
        <div className="space-y-6">
          <AgentPerformance stats={stats} recentActivity={recentActivity} />
        </div>
      </div>
    </div>
  )
} 