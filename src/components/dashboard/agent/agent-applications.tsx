'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Eye, 
  MessageSquare, 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle,
  AlertCircle,
  User
} from 'lucide-react'
import { ApplicationStatus } from '@prisma/client'
import Link from 'next/link'

interface Application {
  id: string
  applicationNumber: string
  visaType: string
  destination: string
  status: ApplicationStatus
  priority: string
  createdAt: Date
  updatedAt: Date
  applicant: {
    id: string
    email: string
    displayName: string | null
  }
  documents: Array<{
    id: string
    status: string
  }>
  payments: Array<{
    id: string
    status: string
  }>
  messages: Array<{
    id: string
    content: string
    createdAt: Date
    sender: {
      id: string
      displayName: string | null
      email: string
    }
  }>
  _count: {
    documents: number
    messages: number
    payments: number
  }
}

interface AgentApplicationsProps {
  applications: Application[]
}

const statusConfig = {
  DRAFT: { label: 'Draft', color: 'bg-gray-100 text-gray-800' },
  SUBMITTED: { label: 'Submitted', color: 'bg-blue-100 text-blue-800' },
  UNDER_REVIEW: { label: 'Under Review', color: 'bg-yellow-100 text-yellow-800' },
  DOCUMENTS_REQUESTED: { label: 'Documents Requested', color: 'bg-orange-100 text-orange-800' },
  APPROVED: { label: 'Approved', color: 'bg-green-100 text-green-800' },
  REJECTED: { label: 'Rejected', color: 'bg-red-100 text-red-800' },
  COMPLETED: { label: 'Completed', color: 'bg-emerald-100 text-emerald-800' }
}

const priorityConfig = {
  LOW: { label: 'Low', color: 'bg-gray-100 text-gray-800' },
  NORMAL: { label: 'Normal', color: 'bg-blue-100 text-blue-800' },
  HIGH: { label: 'High', color: 'bg-orange-100 text-orange-800' },
  URGENT: { label: 'Urgent', color: 'bg-red-100 text-red-800' }
}

export default function AgentApplications({ applications }: AgentApplicationsProps) {
  const [filter, setFilter] = useState<'all' | 'pending' | 'review' | 'completed'>('all')

  const filteredApplications = applications.filter(app => {
    if (filter === 'all') return true
    if (filter === 'pending') return ['DRAFT', 'SUBMITTED'].includes(app.status)
    if (filter === 'review') return ['UNDER_REVIEW', 'DOCUMENTS_REQUESTED'].includes(app.status)
    if (filter === 'completed') return ['APPROVED', 'REJECTED', 'COMPLETED'].includes(app.status)
    return true
  })

  const getStatusIcon = (status: ApplicationStatus) => {
    switch (status) {
      case 'DRAFT':
        return <FileText className="h-4 w-4" />
      case 'SUBMITTED':
        return <Clock className="h-4 w-4" />
      case 'UNDER_REVIEW':
        return <AlertCircle className="h-4 w-4" />
      case 'DOCUMENTS_REQUESTED':
        return <FileText className="h-4 w-4" />
      case 'APPROVED':
        return <CheckCircle className="h-4 w-4" />
      case 'REJECTED':
        return <XCircle className="h-4 w-4" />
      case 'COMPLETED':
        return <CheckCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Assigned Applications</CardTitle>
          <div className="flex gap-2">
            {[
              { key: 'all', label: 'All' },
              { key: 'pending', label: 'Pending' },
              { key: 'review', label: 'In Review' },
              { key: 'completed', label: 'Completed' }
            ].map(({ key, label }) => (
              <Button
                key={key}
                variant={filter === key ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter(key as any)}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {filteredApplications.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <User className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No applications found</p>
            </div>
          ) : (
            filteredApplications.map((application) => (
              <div
                key={application.id}
                className="border rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-foreground">
                        {application.applicationNumber}
                      </h3>
                      <Badge className={statusConfig[application.status].color}>
                        {statusConfig[application.status].label}
                      </Badge>
                      <Badge variant="outline" className={priorityConfig[application.priority as keyof typeof priorityConfig]?.color || priorityConfig.NORMAL.color}>
                        {priorityConfig[application.priority as keyof typeof priorityConfig]?.label || 'Normal'}
                      </Badge>
                    </div>
                    
                    <div className="text-sm text-muted-foreground mb-2">
                      <p><strong>Applicant:</strong> {application.applicant.displayName || application.applicant.email}</p>
                      <p><strong>Visa Type:</strong> {application.visaType} • <strong>Destination:</strong> {application.destination}</p>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        {application._count.documents} documents
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageSquare className="h-3 w-3" />
                        {application._count.messages} messages
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(application.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                    >
                      <Link href={`/dashboard/agent/applications/${application.id}`}>
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                    >
                      <Link href={`/dashboard/agent/applications/${application.id}/messages`}>
                        <MessageSquare className="h-4 w-4 mr-1" />
                        Message
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
} 