import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'
import { UserRole } from '@prisma/client'
import AdminAnalytics from '@/components/dashboard/admin/admin-analytics'

export default async function AdminAnalyticsPage() {
  const user = await getCurrentUser()
  
  if (!user || user.role !== UserRole.ADMIN) {
    redirect('/dashboard')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Platform Analytics</h1>
          <p className="text-muted-foreground">
            Comprehensive analytics and insights for platform performance
          </p>
        </div>
      </div>

      {/* Analytics Component */}
      <AdminAnalytics />
    </div>
  )
} 