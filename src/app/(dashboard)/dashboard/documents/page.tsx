import { getCurrentUser } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import { FileText, Upload, Download, Eye, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default async function DocumentsPage() {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect('/sign-in')
  }

  // Get user's documents
  const documents = await prisma.document.findMany({
    where: { uploadedById: user.id },
    orderBy: { uploadedAt: 'desc' },
    include: {
      application: true
    }
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Documents</h1>
          <p className="text-lg text-gray-600 mt-2">Manage your visa application documents</p>
        </div>
        <Button className="saas-button-primary">
          <Upload className="h-4 w-4 mr-2" />
          Upload Document
        </Button>
      </div>

      {/* Documents List */}
      <div className="saas-card overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Your Documents</h2>
          <p className="text-sm text-gray-600 mt-1">All uploaded documents for your applications</p>
        </div>
        
        {documents.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <FileText className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No documents yet</h3>
            <p className="text-gray-600 mb-6">Upload your first document to get started.</p>
            <Button className="saas-button-primary">
              <Upload className="h-4 w-4 mr-2" />
              Upload Document
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="saas-table">
              <thead className="bg-gray-50">
                <tr>
                  <th className="saas-table-header">Document</th>
                  <th className="saas-table-header">Type</th>
                  <th className="saas-table-header">Application</th>
                  <th className="saas-table-header">Uploaded</th>
                  <th className="saas-table-header">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {documents.map((document) => (
                  <tr key={document.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="saas-table-cell">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{document.name}</div>
                          <div className="text-sm text-gray-500">{document.fileSize} KB</div>
                        </div>
                      </div>
                    </td>
                    <td className="saas-table-cell">
                      <span className="saas-badge saas-badge-info">{document.type}</span>
                    </td>
                    <td className="saas-table-cell text-sm text-gray-500">
                      {document.application?.visaType || 'N/A'}
                    </td>
                    <td className="saas-table-cell text-sm text-gray-500">
                      {new Date(document.uploadedAt).toLocaleDateString()}
                    </td>
                    <td className="saas-table-cell">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="saas-button-secondary"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="saas-button-secondary"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-error hover:bg-error/10 hover:text-error"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
} 