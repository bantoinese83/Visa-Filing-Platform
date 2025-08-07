import { getCurrentUser } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { Upload, FileText, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default async function UploadDocumentsPage() {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect('/sign-in')
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/dashboard/documents">
            <Button variant="outline" className="saas-button-secondary">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Documents
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Upload Documents</h1>
            <p className="text-lg text-gray-600 mt-2">Upload required documents for your visa application</p>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <div className="saas-card p-8">
        <div className="text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
            <Upload className="h-10 w-10 text-primary" />
          </div>
          
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Upload Your Documents</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Drag and drop your files here, or click to browse. Supported formats: PDF, JPG, PNG (Max 10MB each)
          </p>
          
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-primary/50 transition-colors duration-200">
            <div className="text-center">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">Drop files here or click to upload</p>
              <Button className="saas-button-primary">
                Choose Files
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Document Requirements */}
      <div className="saas-card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Required Documents</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <h4 className="font-medium text-gray-900">Personal Documents</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Passport (valid for at least 6 months)</li>
              <li>• National ID or Driver's License</li>
              <li>• Birth Certificate</li>
              <li>• Marriage Certificate (if applicable)</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="font-medium text-gray-900">Financial Documents</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Bank Statements (last 3 months)</li>
              <li>• Employment Letter</li>
              <li>• Tax Returns (if applicable)</li>
              <li>• Proof of Funds</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
} 