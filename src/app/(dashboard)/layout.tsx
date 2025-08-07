import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'
import Sidebar from '@/components/dashboard/sidebar'
import Header from '@/components/dashboard/header'
import Footer from '@/components/dashboard/footer'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  try {
    const user = await getCurrentUser()

    if (!user) {
      redirect('/sign-in')
    }

    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <div className="flex flex-1">
          <Sidebar user={user} />
          <div className="flex-1 flex flex-col">
            <Header user={user} />
            <main className="flex-1 p-6 space-y-8">
              {children}
            </main>
          </div>
        </div>
        <Footer />
      </div>
    )
  } catch (error) {
    console.error('Dashboard layout error:', error)
    redirect('/sign-in')
  }
} 