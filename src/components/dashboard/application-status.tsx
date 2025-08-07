'use client'

import { useState } from 'react'
import { CheckCircle, Clock, AlertCircle, FileText, CreditCard, UserCheck, CheckSquare } from 'lucide-react'

interface ApplicationStatusProps {
  applicationId: string
  status: string
  submittedAt?: Date
  reviewedAt?: Date
  completedAt?: Date
  estimatedProcessingTime?: number
  priority: string
  documentsCount: number
  documentsRequired: number
  paymentsCount: number
  paymentsRequired: number
}

const statusSteps = [
  { id: 'DRAFT', label: 'Draft', description: 'Application in progress', icon: FileText },
  { id: 'SUBMITTED', label: 'Submitted', description: 'Application submitted for review', icon: CheckCircle },
  { id: 'UNDER_REVIEW', label: 'Under Review', description: 'Application being reviewed', icon: Clock },
  { id: 'DOCUMENTS_REQUESTED', label: 'Documents Requested', description: 'Additional documents needed', icon: AlertCircle },
  { id: 'APPROVED', label: 'Approved', description: 'Application approved', icon: CheckSquare },
  { id: 'COMPLETED', label: 'Completed', description: 'Visa issued', icon: UserCheck },
  { id: 'REJECTED', label: 'Rejected', description: 'Application rejected', icon: AlertCircle }
]

const priorityColors = {
  LOW: 'bg-gray-100 text-gray-800',
  NORMAL: 'bg-blue-100 text-blue-800',
  HIGH: 'bg-orange-100 text-orange-800',
  URGENT: 'bg-red-100 text-red-800'
}

export default function ApplicationStatus({
  applicationId,
  status,
  submittedAt,
  reviewedAt,
  completedAt,
  estimatedProcessingTime = 15,
  priority,
  documentsCount,
  documentsRequired,
  paymentsCount,
  paymentsRequired
}: ApplicationStatusProps) {
  const [showDetails, setShowDetails] = useState(false)

  const currentStepIndex = statusSteps.findIndex(step => step.id === status)
  const progressPercentage = ((currentStepIndex + 1) / statusSteps.length) * 100

  const getStepStatus = (stepIndex: number) => {
    if (stepIndex < currentStepIndex) return 'completed'
    if (stepIndex === currentStepIndex) return 'current'
    return 'upcoming'
  }

  const getStepIcon = (step: typeof statusSteps[0], stepStatus: string) => {
    const IconComponent = step.icon
    const baseClasses = 'w-6 h-6'
    
    switch (stepStatus) {
      case 'completed':
        return <CheckCircle className={`${baseClasses} text-green-600`} />
      case 'current':
        return <IconComponent className={`${baseClasses} text-blue-600`} />
      default:
        return <IconComponent className={`${baseClasses} text-gray-400`} />
    }
  }

  const getStepClasses = (stepStatus: string) => {
    switch (stepStatus) {
      case 'completed':
        return 'text-green-600'
      case 'current':
        return 'text-blue-600 font-medium'
      default:
        return 'text-gray-500'
    }
  }

  const formatDate = (date?: Date) => {
    if (!date) return 'Not set'
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getEstimatedCompletionDate = () => {
    if (!submittedAt) return 'Not available'
    
    const submitted = new Date(submittedAt)
    const estimatedDate = new Date(submitted.getTime() + (estimatedProcessingTime * 24 * 60 * 60 * 1000))
    
    return estimatedDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getDocumentsProgress = () => {
    return Math.round((documentsCount / documentsRequired) * 100)
  }

  const getPaymentsProgress = () => {
    return Math.round((paymentsCount / paymentsRequired) * 100)
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Application Status</h3>
          <p className="text-sm text-gray-500">Application ID: {applicationId}</p>
        </div>
        <div className="flex items-center space-x-3">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${priorityColors[priority as keyof typeof priorityColors] || priorityColors.NORMAL}`}>
            {priority} Priority
          </span>
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            {showDetails ? 'Hide Details' : 'Show Details'}
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Overall Progress</span>
          <span className="text-sm text-gray-500">{Math.round(progressPercentage)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Status Timeline */}
      <div className="mb-6">
        <div className="space-y-4">
          {statusSteps.map((step, index) => {
            const stepStatus = getStepStatus(index)
            const isLast = index === statusSteps.length - 1
            
            return (
              <div key={step.id} className="flex items-start">
                <div className="flex items-center">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-gray-300 bg-white">
                    {getStepIcon(step, stepStatus)}
                  </div>
                  {!isLast && (
                    <div className={`w-0.5 h-8 ml-4 ${
                      stepStatus === 'completed' ? 'bg-green-600' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
                <div className="ml-4 flex-1">
                  <p className={`text-sm font-medium ${getStepClasses(stepStatus)}`}>
                    {step.label}
                  </p>
                  <p className="text-xs text-gray-500">{step.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Requirements Progress */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Documents</span>
            <span className="text-sm text-gray-500">{documentsCount}/{documentsRequired}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${getDocumentsProgress()}%` }}
            />
          </div>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Payments</span>
            <span className="text-sm text-gray-500">{paymentsCount}/{paymentsRequired}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${getPaymentsProgress()}%` }}
            />
          </div>
        </div>
      </div>

      {/* Detailed Information */}
      {showDetails && (
        <div className="border-t border-gray-200 pt-6">
          <h4 className="font-medium text-gray-900 mb-4">Application Details</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Submitted</p>
              <p className="font-medium">{formatDate(submittedAt)}</p>
            </div>
            <div>
              <p className="text-gray-500">Reviewed</p>
              <p className="font-medium">{formatDate(reviewedAt)}</p>
            </div>
            <div>
              <p className="text-gray-500">Completed</p>
              <p className="font-medium">{formatDate(completedAt)}</p>
            </div>
            <div>
              <p className="text-gray-500">Estimated Completion</p>
              <p className="font-medium">{getEstimatedCompletionDate()}</p>
            </div>
            <div>
              <p className="text-gray-500">Processing Time</p>
              <p className="font-medium">{estimatedProcessingTime} days</p>
            </div>
            <div>
              <p className="text-gray-500">Current Status</p>
              <p className="font-medium capitalize">{status.toLowerCase().replace('_', ' ')}</p>
            </div>
          </div>
        </div>
      )}

      {/* Action Items */}
      {status === 'DOCUMENTS_REQUESTED' && (
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center">
            <AlertCircle className="w-5 h-5 text-yellow-600 mr-2" />
            <div>
              <h4 className="font-medium text-yellow-800">Action Required</h4>
              <p className="text-sm text-yellow-700">
                Additional documents have been requested. Please upload the required documents to continue.
              </p>
            </div>
          </div>
        </div>
      )}

      {status === 'DRAFT' && (
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center">
            <FileText className="w-5 h-5 text-blue-600 mr-2" />
            <div>
              <h4 className="font-medium text-blue-800">Complete Your Application</h4>
              <p className="text-sm text-blue-700">
                Your application is in draft status. Please complete all required information and submit.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
} 