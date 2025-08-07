'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  FileText, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Trash2,
  User,
  Calendar,
  DollarSign
} from 'lucide-react'
import { ApplicationStatus } from '@prisma/client'

interface Application {
  id: string
  applicationNumber: string
  applicantName: string
  visaType: string
  destination: string
  status: ApplicationStatus
  submittedAt: string
  assignedAgent?: string
  totalCost: string
  priority: string
}

function ApplicationCard({ application, onView, onEdit, onDelete }: {
  application: Application
  onView: (application: Application) => void
  onEdit: (application: Application) => void
  onDelete: (application: Application) => void
}) {
  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case ApplicationStatus.DRAFT:
        return <Badge variant="outline">Draft</Badge>
      case ApplicationStatus.SUBMITTED:
        return <Badge variant="secondary">Submitted</Badge>
      case ApplicationStatus.UNDER_REVIEW:
        return <Badge variant="default">Under Review</Badge>
      case ApplicationStatus.DOCUMENTS_REQUESTED:
        return <Badge variant="destructive">Documents Requested</Badge>
      case ApplicationStatus.APPROVED:
        return <Badge variant="default">Approved</Badge>
      case ApplicationStatus.REJECTED:
        return <Badge variant="destructive">Rejected</Badge>
      case ApplicationStatus.COMPLETED:
        return <Badge variant="default">Completed</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return <Badge variant="destructive">High</Badge>
      case 'normal':
        return <Badge variant="default">Normal</Badge>
      case 'low':
        return <Badge variant="secondary">Low</Badge>
      default:
        return <Badge variant="outline">Normal</Badge>
    }
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-medium text-foreground">{application.applicationNumber}</h3>
            <p className="text-sm text-muted-foreground">{application.applicantName}</p>
          </div>
          <div className="flex items-center space-x-2">
            {getStatusBadge(application.status)}
            {getPriorityBadge(application.priority)}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-sm text-muted-foreground">Visa Type</p>
            <p className="text-sm font-medium">{application.visaType}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Destination</p>
            <p className="text-sm font-medium">{application.destination}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Cost</p>
            <p className="text-sm font-medium">{application.totalCost}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Submitted</p>
            <p className="text-sm font-medium">{new Date(application.submittedAt).toLocaleDateString()}</p>
          </div>
        </div>

        {application.assignedAgent && (
          <div className="mb-4">
            <p className="text-sm text-muted-foreground">Assigned Agent</p>
            <p className="text-sm font-medium">{application.assignedAgent}</p>
          </div>
        )}

        <div className="flex items-center justify-end space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onView(application)}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(application)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(application)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default function AdminApplicationManagement() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | 'ALL'>('ALL')
  const [priorityFilter, setPriorityFilter] = useState<'ALL' | 'HIGH' | 'NORMAL' | 'LOW'>('ALL')

  // Mock data - in real app, fetch from API
  const applications: Application[] = [
    {
      id: '1',
      applicationNumber: 'APP-2024-001',
      applicantName: 'John Doe',
      visaType: 'Tourist Visa',
      destination: 'United States',
      status: ApplicationStatus.UNDER_REVIEW,
      submittedAt: '2024-02-15T10:00:00Z',
      assignedAgent: 'Sarah Johnson',
      totalCost: '$299.00',
      priority: 'normal'
    },
    {
      id: '2',
      applicationNumber: 'APP-2024-002',
      applicantName: 'Jane Smith',
      visaType: 'Business Visa',
      destination: 'United Kingdom',
      status: ApplicationStatus.APPROVED,
      submittedAt: '2024-02-14T14:30:00Z',
      assignedAgent: 'Mike Chen',
      totalCost: '$399.00',
      priority: 'high'
    },
    {
      id: '3',
      applicationNumber: 'APP-2024-003',
      applicantName: 'Bob Johnson',
      visaType: 'Student Visa',
      destination: 'Canada',
      status: ApplicationStatus.DOCUMENTS_REQUESTED,
      submittedAt: '2024-02-13T09:15:00Z',
      assignedAgent: 'Sarah Johnson',
      totalCost: '$499.00',
      priority: 'normal'
    },
    {
      id: '4',
      applicationNumber: 'APP-2024-004',
      applicantName: 'Alice Brown',
      visaType: 'Work Visa',
      destination: 'Australia',
      status: ApplicationStatus.SUBMITTED,
      submittedAt: '2024-02-12T16:45:00Z',
      totalCost: '$599.00',
      priority: 'high'
    },
    {
      id: '5',
      applicationNumber: 'APP-2024-005',
      applicantName: 'Charlie Wilson',
      visaType: 'Tourist Visa',
      destination: 'Japan',
      status: ApplicationStatus.COMPLETED,
      submittedAt: '2024-02-10T11:20:00Z',
      assignedAgent: 'Mike Chen',
      totalCost: '$299.00',
      priority: 'low'
    }
  ]

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.applicationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.visaType.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'ALL' || app.status === statusFilter
    const matchesPriority = priorityFilter === 'ALL' || 
                           app.priority.toUpperCase() === priorityFilter
    
    return matchesSearch && matchesStatus && matchesPriority
  })

  const handleView = (application: Application) => {
    console.log('View application:', application)
    // TODO: Implement view functionality
  }

  const handleEdit = (application: Application) => {
    console.log('Edit application:', application)
    // TODO: Implement edit functionality
  }

  const handleDelete = (application: Application) => {
    console.log('Delete application:', application)
    // TODO: Implement delete functionality
  }

  return (
    <div className="space-y-6">
      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Application Management</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search applications by number, name, or visa type..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as ApplicationStatus | 'ALL')}
                className="px-3 py-2 border border-border rounded-md bg-background"
              >
                <option value="ALL">All Status</option>
                <option value={ApplicationStatus.DRAFT}>Draft</option>
                <option value={ApplicationStatus.SUBMITTED}>Submitted</option>
                <option value={ApplicationStatus.UNDER_REVIEW}>Under Review</option>
                <option value={ApplicationStatus.DOCUMENTS_REQUESTED}>Documents Requested</option>
                <option value={ApplicationStatus.APPROVED}>Approved</option>
                <option value={ApplicationStatus.REJECTED}>Rejected</option>
                <option value={ApplicationStatus.COMPLETED}>Completed</option>
              </select>
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value as 'ALL' | 'HIGH' | 'NORMAL' | 'LOW')}
                className="px-3 py-2 border border-border rounded-md bg-background"
              >
                <option value="ALL">All Priorities</option>
                <option value="HIGH">High</option>
                <option value="NORMAL">Normal</option>
                <option value="LOW">Low</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Application Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{applications.length}</p>
                <p className="text-sm text-muted-foreground">Total Applications</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <User className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">
                  {applications.filter(a => a.status === ApplicationStatus.UNDER_REVIEW).length}
                </p>
                <p className="text-sm text-muted-foreground">Under Review</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">
                  {applications.filter(a => a.status === ApplicationStatus.APPROVED).length}
                </p>
                <p className="text-sm text-muted-foreground">Approved</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">
                  ${applications.reduce((sum, app) => sum + parseFloat(app.totalCost.replace('$', '')), 0).toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Application List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredApplications.map((application) => (
          <ApplicationCard
            key={application.id}
            application={application}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {filteredApplications.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No applications found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or filters
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
} 