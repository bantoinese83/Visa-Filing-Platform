import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'
import { UserRole } from '@prisma/client'
import AdminSettings from '@/components/dashboard/admin/admin-settings'

export default async function AdminSettingsPage() {
  const user = await getCurrentUser()
  
  if (!user || user.role !== UserRole.ADMIN) {
    redirect('/dashboard')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">System Settings</h1>
          <p className="text-muted-foreground">
            Configure platform settings, integrations, and system preferences
          </p>
        </div>
      </div>

      {/* Settings Component */}
      <AdminSettings />
    </div>
  )
} 