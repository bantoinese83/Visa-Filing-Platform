import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'
import { UserRole } from '@prisma/client'
import AdminFinancialReports from '@/components/dashboard/admin/admin-financial-reports'

export default async function AdminFinancialsPage() {
  const user = await getCurrentUser()
  
  if (!user || user.role !== UserRole.ADMIN) {
    redirect('/dashboard')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Financial Reports</h1>
          <p className="text-muted-foreground">
            Revenue tracking, payment analytics, and financial insights
          </p>
        </div>
      </div>

      {/* Financial Reports Component */}
      <AdminFinancialReports />
    </div>
  )
} 