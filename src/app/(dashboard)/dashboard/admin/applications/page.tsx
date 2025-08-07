import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'
import { UserRole } from '@prisma/client'
import AdminApplicationManagement from '@/components/dashboard/admin/admin-application-management'

export default async function AdminApplicationsPage() {
  const user = await getCurrentUser()
  
  if (!user || user.role !== UserRole.ADMIN) {
    redirect('/dashboard')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Application Management</h1>
          <p className="text-muted-foreground">
            Review and manage all visa applications across the platform
          </p>
        </div>
      </div>

      {/* Application Management Component */}
      <AdminApplicationManagement />
    </div>
  )
} 