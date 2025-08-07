import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'
import { UserRole } from '@prisma/client'
import AdminOverview from '@/components/dashboard/admin/admin-overview'
import AdminStats from '@/components/dashboard/admin/admin-stats'
import AdminQuickActions from '@/components/dashboard/admin/admin-quick-actions'
import AdminRecentActivity from '@/components/dashboard/admin/admin-recent-activity'

export default async function AdminDashboardPage() {
  const user = await getCurrentUser()
  
  if (!user || user.role !== UserRole.ADMIN) {
    redirect('/dashboard')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Platform management and system administration
          </p>
        </div>
      </div>

      {/* Overview Cards */}
      <AdminOverview />

      {/* Stats Grid */}
      <AdminStats />

      {/* Quick Actions */}
      <AdminQuickActions />

      {/* Recent Activity */}
      <AdminRecentActivity />
    </div>
  )
} 