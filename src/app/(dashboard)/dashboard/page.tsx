import { getCurrentUser } from '@/lib/auth'
import { UserRole } from '@prisma/client'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import DashboardStats from '@/components/dashboard/stats'
import RecentApplications from '@/components/dashboard/recent-applications'
import QuickActions from '@/components/dashboard/quick-actions'

export default async function DashboardPage() {
  const user = await getCurrentUser()
  
  if (!user) {
    return null
  }

  // Redirect agents to their specific dashboard
  if (user.role === UserRole.AGENT) {
    redirect('/dashboard/agent')
  } else if (user.role === UserRole.ADMIN) {
    redirect('/dashboard/admin')
  }

  // Get dashboard data based on user role
  let stats, recentApplications

  if (user.role === UserRole.APPLICANT) {
    // Get applicant's applications
    const applications = await prisma.application.findMany({
      where: { applicantId: user.id },
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: {
        documents: true,
        payments: true,
      }
    })

    stats = {
      totalApplications: await prisma.application.count({
        where: { applicantId: user.id }
      }),
      pendingApplications: await prisma.application.count({
        where: { 
          applicantId: user.id,
          status: { in: ['DRAFT', 'SUBMITTED', 'UNDER_REVIEW'] }
        }
      }),
      completedApplications: await prisma.application.count({
        where: { 
          applicantId: user.id,
          status: { in: ['APPROVED', 'COMPLETED'] }
        }
      }),
      totalSpent: await prisma.payment.aggregate({
        where: { 
          userId: user.id,
          status: 'COMPLETED'
        },
        _sum: { amount: true }
      }).then(result => result._sum.amount || 0)
    }

    recentApplications = applications
  } else if (user.role === UserRole.AGENT) {
    // Get agent's assigned applications
    const applications = await prisma.application.findMany({
      where: { assignedAgentId: user.id },
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: {
        applicant: true,
        documents: true,
      }
    })

    stats = {
      assignedApplications: await prisma.application.count({
        where: { assignedAgentId: user.id }
      }),
      pendingReviews: await prisma.application.count({
        where: { 
          assignedAgentId: user.id,
          status: { in: ['SUBMITTED', 'UNDER_REVIEW'] }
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
      averageProcessingTime: 7 // days
    }

    recentApplications = applications
  } else if (user.role === UserRole.ADMIN) {
    // Get admin overview
    const applications = await prisma.application.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: {
        applicant: true,
        documents: true,
      }
    })

    stats = {
      totalApplications: await prisma.application.count(),
      totalUsers: await prisma.user.count(),
      revenueThisMonth: await prisma.payment.aggregate({
        where: { 
          status: 'COMPLETED',
          createdAt: {
            gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
          }
        },
        _sum: { amount: true }
      }).then(result => result._sum.amount || 0),
      activeAgents: await prisma.user.count({
        where: { role: UserRole.AGENT }
      })
    }

    recentApplications = applications
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="saas-card p-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {user.displayName || user.email}!
            </h1>
            <p className="text-lg text-gray-600 mt-2">
              Here's what's happening with your applications today.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Application Overview</h2>
            <p className="text-sm text-gray-600 mt-1">Key metrics and performance indicators</p>
          </div>
        </div>
        
        <DashboardStats stats={stats} userRole={user.role} />
      </div>

      {/* Quick Actions Section */}
      <QuickActions userRole={user.role} />

      {/* Recent Applications Section */}
      <RecentApplications applications={recentApplications || []} userRole={user.role} />
    </div>
  )
} 