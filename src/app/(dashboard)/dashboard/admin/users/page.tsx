import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'
import { UserRole } from '@prisma/client'
import AdminUserManagement from '@/components/dashboard/admin/admin-user-management'

export default async function AdminUsersPage() {
  const user = await getCurrentUser()
  
  if (!user || user.role !== UserRole.ADMIN) {
    redirect('/dashboard')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">User Management</h1>
          <p className="text-muted-foreground">
            Manage users, roles, and permissions across the platform
          </p>
        </div>
      </div>

      {/* User Management Component */}
      <AdminUserManagement />
    </div>
  )
} 