'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Eye, 
  Download,
  Lock,
  Users,
  Activity
} from 'lucide-react'

interface SecurityMetricProps {
  title: string
  value: string
  status: 'good' | 'warning' | 'critical'
  icon: React.ComponentType<{ className?: string }>
}

function SecurityMetric({ title, value, status, icon: Icon }: SecurityMetricProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'good':
        return 'text-green-600'
      case 'warning':
        return 'text-yellow-600'
      case 'critical':
        return 'text-red-600'
      default:
        return 'text-muted-foreground'
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={`h-4 w-4 ${getStatusColor()}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <Badge variant={status === 'good' ? 'default' : status === 'warning' ? 'secondary' : 'destructive'}>
          {status}
        </Badge>
      </CardContent>
    </Card>
  )
}

interface SecurityEventProps {
  type: 'login' | 'logout' | 'data_access' | 'admin_action' | 'security_alert'
  user: string
  action: string
  timestamp: string
  ip: string
  status: 'success' | 'failed' | 'warning'
}

function SecurityEvent({ type, user, action, timestamp, ip, status }: SecurityEventProps) {
  const getEventIcon = () => {
    switch (type) {
      case 'login':
        return Users
      case 'logout':
        return Users
      case 'data_access':
        return Eye
      case 'admin_action':
        return Shield
      case 'security_alert':
        return AlertTriangle
      default:
        return Activity
    }
  }

  const getStatusBadge = () => {
    switch (status) {
      case 'success':
        return <Badge variant="default">Success</Badge>
      case 'failed':
        return <Badge variant="destructive">Failed</Badge>
      case 'warning':
        return <Badge variant="secondary">Warning</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const Icon = getEventIcon()

  return (
    <div className="flex items-center justify-between p-4 border-b border-border last:border-b-0">
      <div className="flex items-center space-x-3">
        <Icon className="h-5 w-5 text-muted-foreground" />
        <div>
          <p className="font-medium">{action}</p>
          <p className="text-sm text-muted-foreground">by {user}</p>
        </div>
      </div>
      <div className="text-right">
        {getStatusBadge()}
        <p className="text-sm text-muted-foreground">{timestamp}</p>
        <p className="text-xs text-muted-foreground">{ip}</p>
      </div>
    </div>
  )
}

export default function AdminSecurity() {
  const [timeRange, setTimeRange] = useState('24h')

  // Mock data - in real app, fetch from API
  const securityMetrics = [
    {
      title: 'System Uptime',
      value: '99.9%',
      status: 'good' as const,
      icon: CheckCircle
    },
    {
      title: 'Failed Login Attempts',
      value: '3',
      status: 'warning' as const,
      icon: AlertTriangle
    },
    {
      title: 'Active Sessions',
      value: '45',
      status: 'good' as const,
      icon: Users
    },
    {
      title: 'Security Alerts',
      value: '1',
      status: 'critical' as const,
      icon: Shield
    },
    {
      title: 'Data Access Events',
      value: '156',
      status: 'good' as const,
      icon: Eye
    },
    {
      title: 'Compliance Score',
      value: '98.5%',
      status: 'good' as const,
      icon: Lock
    }
  ]

  const securityEvents: SecurityEventProps[] = [
    {
      type: 'login',
      user: 'admin@visafiling.com',
      action: 'User login successful',
      timestamp: '2024-02-15 14:30:25',
      ip: '192.168.1.100',
      status: 'success'
    },
    {
      type: 'admin_action',
      user: 'admin@visafiling.com',
      action: 'User role updated',
      timestamp: '2024-02-15 14:25:10',
      ip: '192.168.1.100',
      status: 'success'
    },
    {
      type: 'security_alert',
      user: 'unknown@example.com',
      action: 'Failed login attempt',
      timestamp: '2024-02-15 14:20:15',
      ip: '203.0.113.45',
      status: 'failed'
    },
    {
      type: 'data_access',
      user: 'agent@visafiling.com',
      action: 'Application data accessed',
      timestamp: '2024-02-15 14:15:30',
      ip: '192.168.1.101',
      status: 'success'
    },
    {
      type: 'logout',
      user: 'applicant@visafiling.com',
      action: 'User logout',
      timestamp: '2024-02-15 14:10:45',
      ip: '192.168.1.102',
      status: 'success'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Security Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {securityMetrics.map((metric, index) => (
          <SecurityMetric key={index} {...metric} />
        ))}
      </div>

      {/* Security Events */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>Security Events</span>
            </div>
            <div className="flex items-center space-x-2">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 border border-border rounded-md bg-background text-sm"
              >
                <option value="1h">Last hour</option>
                <option value="24h">Last 24 hours</option>
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
              </select>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {securityEvents.map((event, index) => (
              <SecurityEvent key={index} {...event} />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Compliance Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Data Protection Compliance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">GDPR Compliance</span>
                <Badge variant="default">Compliant</Badge>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Data Encryption</span>
                <Badge variant="default">Active</Badge>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Access Controls</span>
                <Badge variant="default">Enforced</Badge>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Audit Logging</span>
                <Badge variant="default">Enabled</Badge>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Security Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-800">Review failed login attempts</span>
                </div>
                <p className="text-xs text-yellow-700 mt-1">3 failed attempts detected in the last hour</p>
              </div>
              
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-green-800">All systems secure</span>
                </div>
                <p className="text-xs text-green-700 mt-1">No critical security issues detected</p>
              </div>
              
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">Update security policies</span>
                </div>
                <p className="text-xs text-blue-700 mt-1">Consider implementing MFA for admin accounts</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Security Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium">Authentication</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Two-Factor Authentication</span>
                  <Button variant="outline" size="sm">Enable</Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Session Timeout</span>
                  <span className="text-sm">30 minutes</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Password Policy</span>
                  <Badge variant="default">Strong</Badge>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-medium">Data Protection</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Data Encryption</span>
                  <Badge variant="default">Enabled</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Backup Encryption</span>
                  <Badge variant="default">Enabled</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Audit Logging</span>
                  <Badge variant="default">Enabled</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 