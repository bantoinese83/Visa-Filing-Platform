'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { 
  User, 
  Calendar, 
  MapPin, 
  FileText, 
  CheckCircle, 
  XCircle,
  AlertCircle,
  Clock,
  Edit
} from 'lucide-react'
import { ApplicationStatus } from '@prisma/client'

interface Application {
  id: string
  applicationNumber: string
  visaType: string
  destination: string
  purpose: string
  travelDate: Date | null
  returnDate: Date | null
  firstName: string
  lastName: string
  dateOfBirth: Date
  nationality: string
  passportNumber: string | null
  passportExpiry: Date | null
  phone: string | null
  address: string | null
  city: string | null
  country: string | null
  postalCode: string | null
  status: ApplicationStatus
  priority: string
  totalCost: number | null
  paidAmount: number | null
  submittedAt: Date | null
  reviewedAt: Date | null
  completedAt: Date | null
  createdAt: Date
  updatedAt: Date
  applicant: {
    id: string
    email: string
    displayName: string | null
  }
}

interface ApplicationReviewProps {
  application: Application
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

export default function ApplicationReview({ application }: ApplicationReviewProps) {
  const [status, setStatus] = useState<ApplicationStatus>(application.status)
  const [priority, setPriority] = useState(application.priority)
  const [notes, setNotes] = useState('')
  const [isUpdating, setIsUpdating] = useState(false)

  const handleStatusUpdate = async (newStatus: ApplicationStatus) => {
    setIsUpdating(true)
    try {
      const response = await fetch(`/api/applications/${application.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: newStatus,
          reviewedAt: new Date().toISOString(),
        }),
      })

      if (response.ok) {
        setStatus(newStatus)
      }
    } catch (error) {
      console.error('Error updating status:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const handlePriorityUpdate = async (newPriority: string) => {
    setIsUpdating(true)
    try {
      const response = await fetch(`/api/applications/${application.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priority: newPriority,
        }),
      })

      if (response.ok) {
        setPriority(newPriority)
      }
    } catch (error) {
      console.error('Error updating priority:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Application Details</CardTitle>
          <div className="flex items-center gap-2">
            <Badge className={statusConfig[status].color}>
              {statusConfig[status].label}
            </Badge>
            <Badge variant="outline" className={priorityConfig[priority as keyof typeof priorityConfig]?.color || priorityConfig.NORMAL.color}>
              {priorityConfig[priority as keyof typeof priorityConfig]?.label || 'Normal'}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Applicant Information */}
        <div>
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <User className="h-4 w-4" />
            Applicant Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Full Name</p>
              <p className="font-medium">{application.firstName} {application.lastName}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{application.applicant.email}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Date of Birth</p>
              <p className="font-medium">{new Date(application.dateOfBirth).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Nationality</p>
              <p className="font-medium">{application.nationality}</p>
            </div>
            {application.phone && (
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium">{application.phone}</p>
              </div>
            )}
            {application.passportNumber && (
              <div>
                <p className="text-sm text-muted-foreground">Passport Number</p>
                <p className="font-medium">{application.passportNumber}</p>
              </div>
            )}
          </div>
        </div>

        {/* Visa Information */}
        <div>
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Visa Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Visa Type</p>
              <p className="font-medium">{application.visaType}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Destination</p>
              <p className="font-medium">{application.destination}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Purpose</p>
              <p className="font-medium">{application.purpose}</p>
            </div>
            {application.travelDate && (
              <div>
                <p className="text-sm text-muted-foreground">Travel Date</p>
                <p className="font-medium">{new Date(application.travelDate).toLocaleDateString()}</p>
              </div>
            )}
          </div>
        </div>

        {/* Status Management */}
        <div>
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <Edit className="h-4 w-4" />
            Status Management
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Update Status</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(statusConfig).map(([key, config]) => (
                  <Button
                    key={key}
                    variant={status === key ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handleStatusUpdate(key as ApplicationStatus)}
                    disabled={isUpdating}
                  >
                    {config.label}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-2">Update Priority</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(priorityConfig).map(([key, config]) => (
                  <Button
                    key={key}
                    variant={priority === key ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handlePriorityUpdate(key)}
                    disabled={isUpdating}
                  >
                    {config.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Internal Notes */}
        <div>
          <h3 className="font-semibold text-foreground mb-3">Internal Notes</h3>
          <Textarea
            placeholder="Add internal notes about this application..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
          />
          <Button className="mt-2" size="sm">
            Save Notes
          </Button>
        </div>
      </CardContent>
    </Card>
  )
} 