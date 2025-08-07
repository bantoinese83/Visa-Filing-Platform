import { redirect } from 'next/navigation'
import { auth } from '@/auth'

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  try {
    const session = await auth()
    
    // If user is already logged in, redirect to dashboard
    if (session?.user) {
      redirect('/dashboard')
    }

    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    )
  } catch (error) {
    console.error('Auth check failed:', error)
    // If there's an error, still show the auth pages
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    )
  }
} 