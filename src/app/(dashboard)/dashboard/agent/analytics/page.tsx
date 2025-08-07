import { getCurrentUser } from '@/lib/auth'
import { UserRole } from '@prisma/client'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import AgentAnalytics from '@/components/dashboard/agent/agent-analytics'

export default async function AgentAnalyticsPage() {
  const user = await getCurrentUser()
  
  if (!user || user.role !== UserRole.AGENT) {
    redirect('/dashboard')
  }

  // Get agent performance data
  const applications = await prisma.application.findMany({
    where: { assignedAgentId: user.id },
    include: {
      applicant: {
        select: {
          id: true,
          email: true,
          displayName: true,
        }
      },
      documents: true,
      payments: true,
    }
  })

  // Calculate performance metrics
  const totalApplications = applications.length
  const completedApplications = applications.filter(app => 
    ['APPROVED', 'REJECTED', 'COMPLETED'].includes(app.status)
  ).length
  const successRate = totalApplications > 0 ? Math.round((completedApplications / totalApplications) * 100) : 0
  
  const thisMonth = new Date()
  thisMonth.setDate(1)
  thisMonth.setHours(0, 0, 0, 0)
  
  const completedThisMonth = applications.filter(app => 
    ['APPROVED', 'REJECTED', 'COMPLETED'].includes(app.status) &&
    app.completedAt && app.completedAt >= thisMonth
  ).length

  const pendingDocuments = await prisma.document.count({
    where: {
      application: {
        assignedAgentId: user.id
      },
      status: 'PENDING'
    }
  })

  const totalRevenue = await prisma.payment.aggregate({
    where: {
      application: {
        assignedAgentId: user.id
      },
      status: 'COMPLETED'
    },
    _sum: { amount: true }
  })

  const analytics = {
    totalApplications,
    completedApplications,
    successRate,
    completedThisMonth,
    pendingDocuments,
    totalRevenue: Number(totalRevenue._sum.amount),
    averageProcessingTime: 7, // days
    applicationsByStatus: {
      draft: applications.filter(app => app.status === 'DRAFT').length,
      submitted: applications.filter(app => app.status === 'SUBMITTED').length,
      underReview: applications.filter(app => app.status === 'UNDER_REVIEW').length,
      documentsRequested: applications.filter(app => app.status === 'DOCUMENTS_REQUESTED').length,
      approved: applications.filter(app => app.status === 'APPROVED').length,
      rejected: applications.filter(app => app.status === 'REJECTED').length,
      completed: applications.filter(app => app.status === 'COMPLETED').length,
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg border border-border p-6">
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Performance Analytics
        </h1>
        <p className="text-muted-foreground">
          Track your performance metrics and application success rates.
        </p>
      </div>

      {/* Analytics Component */}
      <AgentAnalytics analytics={analytics} />
    </div>
  )
} 