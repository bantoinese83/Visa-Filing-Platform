'use client'

import Link from 'next/link'
import { UserRole, ApplicationStatus } from '@prisma/client'
import { format } from 'date-fns'
import { Eye, Clock, CheckCircle, XCircle, AlertCircle, FileText, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface RecentApplicationsProps {
  applications: any[]
  userRole: UserRole
}

export default function RecentApplications({ applications, userRole }: RecentApplicationsProps) {
  const getStatusIcon = (status: ApplicationStatus) => {
    switch (status) {
      case 'DRAFT':
        return <Clock className="h-4 w-4 text-gray-500" />
      case 'SUBMITTED':
        return <AlertCircle className="h-4 w-4 text-warning" />
      case 'UNDER_REVIEW':
        return <Clock className="h-4 w-4 text-info" />
      case 'APPROVED':
        return <CheckCircle className="h-4 w-4 text-success" />
      case 'REJECTED':
        return <XCircle className="h-4 w-4 text-error" />
      case 'COMPLETED':
        return <CheckCircle className="h-4 w-4 text-success" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case 'DRAFT':
        return 'saas-badge-info'
      case 'SUBMITTED':
        return 'saas-badge-warning'
      case 'UNDER_REVIEW':
        return 'saas-badge-info'
      case 'APPROVED':
        return 'saas-badge-success'
      case 'REJECTED':
        return 'saas-badge-error'
      case 'COMPLETED':
        return 'saas-badge-success'
      default:
        return 'saas-badge-info'
    }
  }

  const formatStatus = (status: ApplicationStatus) => {
    return status.replace('_', ' ').toLowerCase()
  }

  const getApplicationTitle = (application: any) => {
    if (userRole === UserRole.APPLICANT) {
      return `${application.visaType} - ${application.destination}`
    } else {
      return `${application.applicant.displayName || application.applicant.email} - ${application.visaType}`
    }
  }

  if (!applications || applications.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Recent Applications</h2>
            <p className="text-sm text-gray-600 mt-1">
              {userRole === UserRole.APPLICANT 
                ? 'Your recent visa applications'
                : 'Recently processed applications'
              }
            </p>
          </div>
        </div>
        
        <div className="saas-card p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <FileText className="h-8 w-8 text-gray-400" />
          </div>
          
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {userRole === UserRole.APPLICANT 
              ? 'No applications yet'
              : 'No applications to display'
            }
          </h3>
          
          <p className="text-gray-600 mb-6">
            {userRole === UserRole.APPLICANT 
              ? 'Start your first visa application!'
              : 'Applications will appear here once processed.'
            }
          </p>
          
          {userRole === UserRole.APPLICANT && (
            <Link href="/dashboard/new-application">
              <Button className="saas-button-primary">
                <Plus className="h-4 w-4 mr-2" />
                Create Application
              </Button>
            </Link>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Recent Applications</h2>
          <p className="text-sm text-gray-600 mt-1">
            {userRole === UserRole.APPLICANT 
              ? 'Your recent visa applications'
              : 'Recently processed applications'
            }
          </p>
        </div>
        <Link href="/dashboard/applications">
          <Button variant="outline" className="saas-button-secondary">
            View All
          </Button>
        </Link>
      </div>
      
      <div className="saas-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="saas-table">
            <thead className="bg-gray-50">
              <tr>
                <th className="saas-table-header">Application</th>
                <th className="saas-table-header">Status</th>
                <th className="saas-table-header">Created</th>
                <th className="saas-table-header">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {applications.map((application) => (
                <tr key={application.id} className="hover:bg-gray-50 transition-colors duration-200">
                  <td className="saas-table-cell">
                    <div>
                      <div className="font-medium text-gray-900">
                        {getApplicationTitle(application)}
                      </div>
                      <div className="text-sm text-gray-500">
                        {application.visaType} • {application.destination}
                      </div>
                    </div>
                  </td>
                  <td className="saas-table-cell">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(application.status)}
                      <span className={`saas-badge ${getStatusBadge(application.status)}`}>
                        {formatStatus(application.status)}
                      </span>
                    </div>
                  </td>
                  <td className="saas-table-cell text-sm text-gray-500">
                    {format(new Date(application.createdAt), 'MMM dd, yyyy')}
                  </td>
                  <td className="saas-table-cell">
                    <Link href={`/dashboard/applications/${application.id}`}>
                      <Button
                        variant="outline"
                        size="sm"
                        className="saas-button-secondary"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
} 