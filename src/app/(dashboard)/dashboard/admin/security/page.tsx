import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'
import { UserRole } from '@prisma/client'
import AdminSecurity from '@/components/dashboard/admin/admin-security'

export default async function AdminSecurityPage() {
  const user = await getCurrentUser()
  
  if (!user || user.role !== UserRole.ADMIN) {
    redirect('/dashboard')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Security & Compliance</h1>
          <p className="text-muted-foreground">
            Monitor security logs, compliance status, and audit trails
          </p>
        </div>
      </div>

      {/* Security Component */}
      <AdminSecurity />
    </div>
  )
} 