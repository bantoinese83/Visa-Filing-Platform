'use client'

import { useState, useRef } from 'react'
import { Upload, X, FileText, Image, File, CheckCircle, AlertCircle } from 'lucide-react'

interface Document {
  id: string
  name: string
  type: string
  fileName: string
  fileUrl: string
  fileSize: number
  mimeType: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'REQUESTED'
  isRequired: boolean
  uploadedAt: Date
}

interface DocumentUploadProps {
  applicationId: string
  documents: Document[]
  onUpload: (file: File, documentType: string) => Promise<void>
  onDelete: (documentId: string) => Promise<void>
  requiredDocuments: string[]
}

const documentTypes = [
  { id: 'passport', name: 'Passport', description: 'Valid passport with at least 6 months validity' },
  { id: 'photo', name: 'Passport Photo', description: 'Recent passport-sized photograph' },
  { id: 'application_form', name: 'Application Form', description: 'Completed visa application form' },
  { id: 'financial_proof', name: 'Financial Proof', description: 'Bank statements or financial documents' },
  { id: 'employment_letter', name: 'Employment Letter', description: 'Letter from current employer' },
  { id: 'invitation_letter', name: 'Invitation Letter', description: 'Invitation letter from host country' },
  { id: 'travel_insurance', name: 'Travel Insurance', description: 'Travel insurance certificate' },
  { id: 'accommodation', name: 'Accommodation Details', description: 'Hotel bookings or accommodation proof' },
  { id: 'flight_tickets', name: 'Flight Tickets', description: 'Round-trip flight tickets' },
  { id: 'other', name: 'Other Documents', description: 'Additional supporting documents' }
]

const allowedFileTypes = [
  'application/pdf',
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif'
]

const maxFileSize = 10 * 1024 * 1024 // 10MB

export default function DocumentUpload({ 
  applicationId, 
  documents, 
  onUpload, 
  onDelete, 
  requiredDocuments 
}: DocumentUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [selectedDocumentType, setSelectedDocumentType] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!allowedFileTypes.includes(file.type)) {
      setUploadError('Invalid file type. Please upload PDF, JPEG, JPG, PNG, or GIF files only.')
      return
    }

    // Validate file size
    if (file.size > maxFileSize) {
      setUploadError('File size too large. Maximum size is 10MB.')
      return
    }

    if (!selectedDocumentType) {
      setUploadError('Please select a document type.')
      return
    }

    setIsUploading(true)
    setUploadError(null)

    try {
      await onUpload(file, selectedDocumentType)
      setSelectedDocumentType('')
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    } catch (error) {
      setUploadError('Failed to upload document. Please try again.')
      console.error('Upload error:', error)
    } finally {
      setIsUploading(false)
    }
  }

  const handleDelete = async (documentId: string) => {
    if (confirm('Are you sure you want to delete this document?')) {
      try {
        await onDelete(documentId)
      } catch (error) {
        console.error('Delete error:', error)
      }
    }
  }

  const getDocumentTypeName = (type: string) => {
    return documentTypes.find(dt => dt.id === type)?.name || type
  }

  const getDocumentTypeDescription = (type: string) => {
    return documentTypes.find(dt => dt.id === type)?.description || ''
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return 'text-green-600 bg-green-100'
      case 'REJECTED':
        return 'text-red-600 bg-red-100'
      case 'REQUESTED':
        return 'text-yellow-600 bg-yellow-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return <CheckCircle className="w-4 h-4" />
      case 'REJECTED':
        return <AlertCircle className="w-4 h-4" />
      case 'REQUESTED':
        return <AlertCircle className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith('image/')) {
      return <Image className="w-5 h-5" />
    } else if (mimeType === 'application/pdf') {
      return <FileText className="w-5 h-5" />
    } else {
      return <File className="w-5 h-5" />
    }
  }

  const uploadedDocumentTypes = documents.map(doc => doc.type)
  const missingRequiredDocuments = requiredDocuments.filter(
    type => !uploadedDocumentTypes.includes(type)
  )

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold mb-4">Upload Documents</h3>
        
        <div className="space-y-4">
          {/* Document Type Selection */}
          <div>
            <label className="block text-sm font-medium mb-2">Document Type *</label>
            <select
              value={selectedDocumentType}
              onChange={(e) => setSelectedDocumentType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select document type</option>
              {documentTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium mb-2">Select File *</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileSelect}
                accept=".pdf,.jpg,.jpeg,.png,.gif"
                className="hidden"
                disabled={isUploading || !selectedDocumentType}
              />
              <div className="space-y-2">
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="text-sm text-gray-600">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading || !selectedDocumentType}
                    className="text-blue-600 hover:text-blue-500 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Click to upload
                  </button>
                  <span className="text-gray-500"> or drag and drop</span>
                </div>
                <p className="text-xs text-gray-500">
                  PDF, JPEG, JPG, PNG, GIF up to 10MB
                </p>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {uploadError && (
            <div className="bg-red-50 border border-red-200 rounded-md p-3">
              <p className="text-sm text-red-600">{uploadError}</p>
            </div>
          )}

          {/* Upload Progress */}
          {isUploading && (
            <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
              <p className="text-sm text-blue-600">Uploading document...</p>
            </div>
          )}
        </div>
      </div>

      {/* Required Documents */}
      {missingRequiredDocuments.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h4 className="font-medium text-yellow-800 mb-2">Required Documents Missing</h4>
          <ul className="text-sm text-yellow-700 space-y-1">
            {missingRequiredDocuments.map((type) => (
              <li key={type} className="flex items-center">
                <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                {getDocumentTypeName(type)} - {getDocumentTypeDescription(type)}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Uploaded Documents */}
      {documents.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold mb-4">Uploaded Documents</h3>
          <div className="space-y-3">
            {documents.map((document) => (
              <div
                key={document.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <div className="flex items-center space-x-3">
                  {getFileIcon(document.mimeType)}
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{document.name}</p>
                    <p className="text-sm text-gray-500">
                      {formatFileSize(document.fileSize)} • {document.mimeType}
                    </p>
                    <p className="text-xs text-gray-400">
                      Uploaded {new Date(document.uploadedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(document.status)}`}>
                    {getStatusIcon(document.status)}
                    <span className="ml-1">{document.status}</span>
                  </span>
                  
                  <button
                    onClick={() => handleDelete(document.id)}
                    className="text-red-600 hover:text-red-800 p-1"
                    title="Delete document"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Document Types Guide */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h4 className="font-medium text-gray-900 mb-4">Document Types Guide</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {documentTypes.map((type) => (
            <div key={type.id} className="bg-white p-3 rounded border">
              <h5 className="font-medium text-gray-900">{type.name}</h5>
              <p className="text-sm text-gray-600">{type.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
} 