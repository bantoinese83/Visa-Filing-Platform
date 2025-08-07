import { getCurrentUser } from '@/lib/auth'
import { redirect } from 'next/navigation'
import ApplicationWizard from '@/components/forms/application-wizard'

export default async function NewApplicationPage() {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect('/sign-in')
  }

  const handleApplicationComplete = async (data: any) => {
    'use server'
    
    try {
      // This would be implemented with actual API call
      console.log('Application data:', data)
      
      // In a real implementation, you would:
      // 1. Save the application to the database
      // 2. Create initial documents list
      // 3. Set up payment requirements
      // 4. Send confirmation email
      
      return { success: true, applicationId: 'app_' + Date.now() }
    } catch (error) {
      console.error('Error creating application:', error)
      throw new Error('Failed to create application')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">New Visa Application</h1>
        <p className="text-gray-600">
          Complete the form below to start your visa application process. 
          You can save your progress and return to complete it later.
        </p>
      </div>

      {/* Application Wizard */}
      <ApplicationWizard onComplete={handleApplicationComplete} />
    </div>
  )
} 