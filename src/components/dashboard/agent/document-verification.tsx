'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { 
  FileText, 
  Download, 
  Eye, 
  CheckCircle, 
  XCircle,
  AlertCircle,
  Clock,
  User
} from 'lucide-react'
import { DocumentStatus } from '@prisma/client'

interface Document {
  id: string
  name: string
  type: string
  fileName: string
  fileUrl: string
  fileSize: number
  mimeType: string
  status: DocumentStatus
  isRequired: boolean
  uploadedAt: Date
  reviewedAt: Date | null
  reviewedBy: string | null
  rejectionReason: string | null
  uploadedBy: {
    id: string
    displayName: string | null
    email: string
  }
}

interface DocumentVerificationProps {
  documents: Document[]
  applicationId: string
}

const statusConfig = {
  PENDING: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
  APPROVED: { label: 'Approved', color: 'bg-green-100 text-green-800' },
  REJECTED: { label: 'Rejected', color: 'bg-red-100 text-red-800' },
  REQUESTED: { label: 'Requested', color: 'bg-blue-100 text-blue-800' }
}

export default function DocumentVerification({ documents, applicationId }: DocumentVerificationProps) {
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null)
  const [rejectionReason, setRejectionReason] = useState('')
  const [isUpdating, setIsUpdating] = useState(false)

  const handleDocumentAction = async (documentId: string, action: 'approve' | 'reject') => {
    setIsUpdating(true)
    try {
      const response = await fetch(`/api/applications/${applicationId}/documents/${documentId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: action === 'approve' ? 'APPROVED' : 'REJECTED',
          reviewedAt: new Date().toISOString(),
          rejectionReason: action === 'reject' ? rejectionReason : null,
        }),
      })

      if (response.ok) {
        // Update local state
        const updatedDocuments = documents.map(doc => 
          doc.id === documentId 
            ? { 
                ...doc, 
                status: action === 'approve' ? 'APPROVED' : 'REJECTED',
                reviewedAt: new Date(),
                rejectionReason: action === 'reject' ? rejectionReason : null
              }
            : doc
        )
        // You might want to trigger a re-render here
        setRejectionReason('')
        setSelectedDocument(null)
      }
    } catch (error) {
      console.error('Error updating document:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const pendingDocuments = documents.filter(doc => doc.status === 'PENDING')
  const approvedDocuments = documents.filter(doc => doc.status === 'APPROVED')
  const rejectedDocuments = documents.filter(doc => doc.status === 'REJECTED')

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Document Verification
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Pending Documents */}
          {pendingDocuments.length > 0 && (
            <div>
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-yellow-600" />
                Pending Review ({pendingDocuments.length})
              </h3>
              <div className="space-y-3">
                {pendingDocuments.map((document) => (
                  <div key={document.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-medium text-foreground">
                            {document.name}
                          </h4>
                          {document.isRequired && (
                            <Badge variant="outline" className="text-red-600 border-red-600">
                              Required
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground space-y-1">
                          <p><strong>Type:</strong> {document.type}</p>
                          <p><strong>File:</strong> {document.fileName} ({formatFileSize(document.fileSize)})</p>
                          <p><strong>Uploaded by:</strong> {document.uploadedBy.displayName || document.uploadedBy.email}</p>
                          <p><strong>Uploaded:</strong> {new Date(document.uploadedAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(document.fileUrl, '_blank')}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(document.fileUrl, '_blank')}
                        >
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                    
                    <div className="mt-4 flex items-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleDocumentAction(document.id, 'approve')}
                        disabled={isUpdating}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedDocument(document)}
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Approved Documents */}
          {approvedDocuments.length > 0 && (
            <div>
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Approved ({approvedDocuments.length})
              </h3>
              <div className="space-y-2">
                {approvedDocuments.map((document) => (
                  <div key={document.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <div>
                        <p className="font-medium text-foreground">{document.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Approved on {document.reviewedAt ? new Date(document.reviewedAt).toLocaleDateString() : 'N/A'}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Rejected Documents */}
          {rejectedDocuments.length > 0 && (
            <div>
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <XCircle className="h-4 w-4 text-red-600" />
                Rejected ({rejectedDocuments.length})
              </h3>
              <div className="space-y-2">
                {rejectedDocuments.map((document) => (
                  <div key={document.id} className="p-3 bg-red-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <XCircle className="h-4 w-4 text-red-600" />
                        <p className="font-medium text-foreground">{document.name}</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </div>
                    {document.rejectionReason && (
                      <p className="text-sm text-red-600">
                        <strong>Reason:</strong> {document.rejectionReason}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* No Documents */}
          {documents.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No documents uploaded yet</p>
            </div>
          )}
        </div>

        {/* Rejection Modal */}
        {selectedDocument && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="font-semibold text-foreground mb-4">
                Reject Document: {selectedDocument.name}
              </h3>
              <Textarea
                placeholder="Enter rejection reason..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                rows={3}
                className="mb-4"
              />
              <div className="flex gap-2">
                <Button
                  onClick={() => handleDocumentAction(selectedDocument.id, 'reject')}
                  disabled={!rejectionReason.trim() || isUpdating}
                  variant="destructive"
                >
                  Reject Document
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedDocument(null)
                    setRejectionReason('')
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
} 