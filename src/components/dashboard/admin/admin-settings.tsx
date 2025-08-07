'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Settings, 
  Shield, 
  CreditCard, 
  Database, 
  Bell, 
  Globe,
  Save,
  RefreshCw
} from 'lucide-react'

interface SettingSectionProps {
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}

function SettingSection({ title, description, icon: Icon, children }: SettingSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Icon className="h-5 w-5" />
          <span>{title}</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {children}
      </CardContent>
    </Card>
  )
}

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    platformName: 'Visa Filing Platform',
    supportEmail: 'support@visafiling.com',
    maxFileSize: '10',
    allowedFileTypes: 'pdf,jpg,jpeg,png',
    sessionTimeout: '30',
    maintenanceMode: false,
    emailNotifications: true,
    smsNotifications: false,
    stripeEnabled: true,
    openaiEnabled: true,
    backupFrequency: 'daily',
    logRetention: '30'
  })

  const handleSettingChange = (key: string, value: string | boolean) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleSave = () => {
    console.log('Saving settings:', settings)
    // TODO: Implement save functionality
  }

  const handleReset = () => {
    console.log('Resetting settings')
    // TODO: Implement reset functionality
  }

  return (
    <div className="space-y-6">
      {/* General Settings */}
      <SettingSection
        title="General Settings"
        description="Basic platform configuration and branding"
        icon={Settings}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Platform Name</label>
            <Input
              value={settings.platformName}
              onChange={(e) => handleSettingChange('platformName', e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Support Email</label>
            <Input
              value={settings.supportEmail}
              onChange={(e) => handleSettingChange('supportEmail', e.target.value)}
              className="mt-1"
            />
          </div>
        </div>
      </SettingSection>

      {/* Security Settings */}
      <SettingSection
        title="Security & Privacy"
        description="Security settings and data protection configuration"
        icon={Shield}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Session Timeout (minutes)</label>
            <Input
              type="number"
              value={settings.sessionTimeout}
              onChange={(e) => handleSettingChange('sessionTimeout', e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Log Retention (days)</label>
            <Input
              type="number"
              value={settings.logRetention}
              onChange={(e) => handleSettingChange('logRetention', e.target.value)}
              className="mt-1"
            />
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="maintenanceMode"
              checked={settings.maintenanceMode}
              onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
              className="rounded"
            />
            <label htmlFor="maintenanceMode" className="text-sm font-medium">
              Maintenance Mode
            </label>
          </div>
        </div>
      </SettingSection>

      {/* File Upload Settings */}
      <SettingSection
        title="File Upload Settings"
        description="Configure document upload limits and allowed file types"
        icon={Globe}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Maximum File Size (MB)</label>
            <Input
              type="number"
              value={settings.maxFileSize}
              onChange={(e) => handleSettingChange('maxFileSize', e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Allowed File Types</label>
            <Input
              value={settings.allowedFileTypes}
              onChange={(e) => handleSettingChange('allowedFileTypes', e.target.value)}
              placeholder="pdf,jpg,jpeg,png"
              className="mt-1"
            />
          </div>
        </div>
      </SettingSection>

      {/* Notification Settings */}
      <SettingSection
        title="Notification Settings"
        description="Configure system notifications and alerts"
        icon={Bell}
      >
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="emailNotifications"
              checked={settings.emailNotifications}
              onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
              className="rounded"
            />
            <label htmlFor="emailNotifications" className="text-sm font-medium">
              Email Notifications
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="smsNotifications"
              checked={settings.smsNotifications}
              onChange={(e) => handleSettingChange('smsNotifications', e.target.checked)}
              className="rounded"
            />
            <label htmlFor="smsNotifications" className="text-sm font-medium">
              SMS Notifications
            </label>
          </div>
        </div>
      </SettingSection>

      {/* Integration Settings */}
      <SettingSection
        title="Integrations"
        description="Configure third-party service integrations"
        icon={CreditCard}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Stripe Payment Processing</h4>
              <p className="text-sm text-muted-foreground">Enable payment processing via Stripe</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant={settings.stripeEnabled ? 'default' : 'secondary'}>
                {settings.stripeEnabled ? 'Enabled' : 'Disabled'}
              </Badge>
              <input
                type="checkbox"
                checked={settings.stripeEnabled}
                onChange={(e) => handleSettingChange('stripeEnabled', e.target.checked)}
                className="rounded"
              />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">OpenAI AI Features</h4>
              <p className="text-sm text-muted-foreground">Enable AI-powered document verification</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant={settings.openaiEnabled ? 'default' : 'secondary'}>
                {settings.openaiEnabled ? 'Enabled' : 'Disabled'}
              </Badge>
              <input
                type="checkbox"
                checked={settings.openaiEnabled}
                onChange={(e) => handleSettingChange('openaiEnabled', e.target.checked)}
                className="rounded"
              />
            </div>
          </div>
        </div>
      </SettingSection>

      {/* Database Settings */}
      <SettingSection
        title="Database & Backup"
        description="Database configuration and backup settings"
        icon={Database}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Backup Frequency</label>
            <select
              value={settings.backupFrequency}
              onChange={(e) => handleSettingChange('backupFrequency', e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md bg-background mt-1"
            >
              <option value="hourly">Hourly</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
        </div>
      </SettingSection>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-4">
        <Button variant="outline" onClick={handleReset}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Reset to Defaults
        </Button>
        <Button onClick={handleSave}>
          <Save className="h-4 w-4 mr-2" />
          Save Settings
        </Button>
      </div>
    </div>
  )
} 