import { getCurrentUser } from '@/lib/auth'
import { UserRole } from '@prisma/client'
import { redirect, notFound } from 'next/navigation'
import { prisma } from '@/lib/db'
import ApplicationReview from '@/components/dashboard/agent/application-review'
import DocumentVerification from '@/components/dashboard/agent/document-verification'
import ApplicationMessages from '@/components/dashboard/agent/application-messages'
import ApplicationNotes from '@/components/dashboard/agent/application-notes'

interface ApplicationDetailPageProps {
  params: {
    id: string
  }
}

export default async function ApplicationDetailPage({ params }: ApplicationDetailPageProps) {
  const user = await getCurrentUser()
  
  if (!user || user.role !== UserRole.AGENT) {
    redirect('/dashboard')
  }

  // Get application with all related data
  const application = await prisma.application.findUnique({
    where: { id: params.id },
    include: {
      applicant: {
        select: {
          id: true,
          email: true,
          displayName: true,
          role: true,
        }
      },
      documents: {
        include: {
          uploadedBy: {
            select: {
              id: true,
              displayName: true,
              email: true,
            }
          }
        }
      },
      messages: {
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
      notes: {
        include: {
          user: {
            select: {
              id: true,
              displayName: true,
              email: true,
            }
          }
        }
      },
      payments: true,
      assignedAgent: {
        select: {
          id: true,
          email: true,
          displayName: true,
          role: true,
        }
      }
    }
  })

  if (!application) {
    notFound()
  }

  // Convert Decimal to number for the application
  const applicationWithNumberCost = {
    ...application,
    totalCost: application.totalCost ? Number(application.totalCost) : null,
    paidAmount: application.paidAmount ? Number(application.paidAmount) : null,
  }

  return (
    <div className="space-y-6">
      {/* Application Header */}
      <div className="bg-white rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Application Review
            </h1>
            <p className="text-muted-foreground">
              {applicationWithNumberCost.applicationNumber} • {applicationWithNumberCost.visaType} • {applicationWithNumberCost.destination}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Assigned to</p>
            <p className="font-medium">{user.displayName || user.email}</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Application Review - Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <ApplicationReview application={applicationWithNumberCost} />
          <DocumentVerification 
            documents={applicationWithNumberCost.documents} 
            applicationId={applicationWithNumberCost.id}
          />
        </div>

        {/* Communication & Notes - Right Column */}
        <div className="space-y-6">
          <ApplicationMessages 
            messages={applicationWithNumberCost.messages}
            applicationId={applicationWithNumberCost.id}
            applicant={applicationWithNumberCost.applicant}
          />
          <ApplicationNotes 
            notes={applicationWithNumberCost.notes}
            applicationId={applicationWithNumberCost.id}
          />
        </div>
      </div>
    </div>
  )
} 