'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit, 
  Trash2,
  UserPlus,
  Shield,
  UserCheck
} from 'lucide-react'
import { UserRole } from '@prisma/client'

interface User {
  id: string
  email: string
  displayName: string | null
  role: UserRole
  isActive: boolean
  createdAt: string
  applicationsCount: number
}

function UserCard({ user, onEdit, onDelete, onToggleStatus }: {
  user: User
  onEdit: (user: User) => void
  onDelete: (user: User) => void
  onToggleStatus: (user: User) => void
}) {
  const getRoleBadgeVariant = (role: UserRole) => {
    switch (role) {
      case UserRole.ADMIN:
        return 'destructive' as const
      case UserRole.AGENT:
        return 'default' as const
      case UserRole.APPLICANT:
        return 'secondary' as const
      default:
        return 'outline' as const
    }
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">
                {user.displayName?.[0] || user.email[0].toUpperCase()}
              </span>
            </div>
            <div>
              <h3 className="font-medium text-foreground">
                {user.displayName || 'No Name'}
              </h3>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant={getRoleBadgeVariant(user.role)}>
              {user.role.toLowerCase()}
            </Badge>
            <Badge variant={user.isActive ? 'default' : 'secondary'}>
              {user.isActive ? 'Active' : 'Inactive'}
            </Badge>
          </div>
        </div>
        
        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            <p>Applications: {user.applicationsCount}</p>
            <p>Joined: {new Date(user.createdAt).toLocaleDateString()}</p>
          </div>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(user)}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onToggleStatus(user)}
            >
              <UserCheck className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(user)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function AdminUserManagement() {
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState<UserRole | 'ALL'>('ALL')
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL')

  // Mock data - in real app, fetch from API
  const users: User[] = [
    {
      id: '1',
      email: 'admin@example.com',
      displayName: 'Admin User',
      role: UserRole.ADMIN,
      isActive: true,
      createdAt: '2024-01-15T10:00:00Z',
      applicationsCount: 0
    },
    {
      id: '2',
      email: 'agent.sarah@example.com',
      displayName: 'Sarah Johnson',
      role: UserRole.AGENT,
      isActive: true,
      createdAt: '2024-01-20T14:30:00Z',
      applicationsCount: 15
    },
    {
      id: '3',
      email: 'agent.mike@example.com',
      displayName: 'Mike Chen',
      role: UserRole.AGENT,
      isActive: true,
      createdAt: '2024-01-25T09:15:00Z',
      applicationsCount: 12
    },
    {
      id: '4',
      email: 'john.doe@example.com',
      displayName: 'John Doe',
      role: UserRole.APPLICANT,
      isActive: true,
      createdAt: '2024-02-01T16:45:00Z',
      applicationsCount: 2
    },
    {
      id: '5',
      email: 'jane.smith@example.com',
      displayName: 'Jane Smith',
      role: UserRole.APPLICANT,
      isActive: false,
      createdAt: '2024-02-05T11:20:00Z',
      applicationsCount: 1
    }
  ]

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.displayName?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === 'ALL' || user.role === roleFilter
    const matchesStatus = statusFilter === 'ALL' || 
                         (statusFilter === 'ACTIVE' && user.isActive) ||
                         (statusFilter === 'INACTIVE' && !user.isActive)
    
    return matchesSearch && matchesRole && matchesStatus
  })

  const handleEdit = (user: User) => {
    console.log('Edit user:', user)
    // TODO: Implement edit functionality
  }

  const handleDelete = (user: User) => {
    console.log('Delete user:', user)
    // TODO: Implement delete functionality
  }

  const handleToggleStatus = (user: User) => {
    console.log('Toggle status for user:', user)
    // TODO: Implement status toggle functionality
  }

  return (
    <div className="space-y-6">
      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5" />
            <span>User Management</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search users by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as UserRole | 'ALL')}
                className="px-3 py-2 border border-border rounded-md bg-background"
              >
                <option value="ALL">All Roles</option>
                <option value={UserRole.ADMIN}>Admin</option>
                <option value={UserRole.AGENT}>Agent</option>
                <option value={UserRole.APPLICANT}>Applicant</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'ALL' | 'ACTIVE' | 'INACTIVE')}
                className="px-3 py-2 border border-border rounded-md bg-background"
              >
                <option value="ALL">All Status</option>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>
            <Button className="flex items-center space-x-2">
              <UserPlus className="h-4 w-4" />
              <span>Add User</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* User Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{users.length}</p>
                <p className="text-sm text-muted-foreground">Total Users</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">
                  {users.filter(u => u.role === UserRole.ADMIN).length}
                </p>
                <p className="text-sm text-muted-foreground">Admins</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <UserCheck className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">
                  {users.filter(u => u.role === UserRole.AGENT).length}
                </p>
                <p className="text-sm text-muted-foreground">Agents</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">
                  {users.filter(u => u.role === UserRole.APPLICANT).length}
                </p>
                <p className="text-sm text-muted-foreground">Applicants</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* User List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredUsers.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggleStatus={handleToggleStatus}
          />
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No users found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or filters
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
} 