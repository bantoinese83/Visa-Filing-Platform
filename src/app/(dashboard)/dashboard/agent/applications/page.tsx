import { getCurrentUser } from '@/lib/auth'
import { UserRole } from '@prisma/client'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import AgentApplicationsList from '@/components/dashboard/agent/agent-applications-list'

export default async function AgentApplicationsPage() {
  const user = await getCurrentUser()
  
  if (!user || user.role !== UserRole.AGENT) {
    redirect('/dashboard')
  }

  // Get all assigned applications with filters
  const applications = await prisma.application.findMany({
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

  // Get statistics
  const stats = {
    total: applications.length,
    pending: applications.filter(app => ['DRAFT', 'SUBMITTED'].includes(app.status)).length,
    inReview: applications.filter(app => ['UNDER_REVIEW', 'DOCUMENTS_REQUESTED'].includes(app.status)).length,
    completed: applications.filter(app => ['APPROVED', 'REJECTED', 'COMPLETED'].includes(app.status)).length,
    urgent: applications.filter(app => app.priority === 'URGENT').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg border border-border p-6">
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Assigned Applications
        </h1>
        <p className="text-muted-foreground">
          Manage and review all applications assigned to you.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-lg border border-border p-4">
          <div className="text-2xl font-bold text-foreground">{stats.total}</div>
          <div className="text-sm text-muted-foreground">Total</div>
        </div>
        <div className="bg-white rounded-lg border border-border p-4">
          <div className="text-2xl font-bold text-blue-600">{stats.pending}</div>
          <div className="text-sm text-muted-foreground">Pending</div>
        </div>
        <div className="bg-white rounded-lg border border-border p-4">
          <div className="text-2xl font-bold text-yellow-600">{stats.inReview}</div>
          <div className="text-sm text-muted-foreground">In Review</div>
        </div>
        <div className="bg-white rounded-lg border border-border p-4">
          <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
          <div className="text-sm text-muted-foreground">Completed</div>
        </div>
        <div className="bg-white rounded-lg border border-border p-4">
          <div className="text-2xl font-bold text-red-600">{stats.urgent}</div>
          <div className="text-sm text-muted-foreground">Urgent</div>
        </div>
      </div>

      {/* Applications List */}
      <AgentApplicationsList applications={applications} />
    </div>
  )
} 