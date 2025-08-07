'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Play,
  Pause,
  RotateCcw,
  Save,
  Download,
  Eye,
  EyeOff,
  FileText,
  Users,
  Shield,
  Zap,
  Clock
} from 'lucide-react'

interface TestCase {
  id: string
  name: string
  description: string
  category: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  status: 'not-started' | 'in-progress' | 'passed' | 'failed' | 'blocked'
  steps: string[]
  expectedResult: string
  actualResult?: string
  notes?: string
  tester?: string
  completedAt?: Date
}

const testCases: TestCase[] = [
  // Authentication Tests
  {
    id: 'AUTH-001',
    name: 'User Registration',
    description: 'Test user registration with valid email and password',
    category: 'Authentication',
    priority: 'critical',
    status: 'not-started',
    steps: [
      'Navigate to sign-up page',
      'Enter valid email address',
      'Enter strong password',
      'Select user role (Applicant)',
      'Click register button'
    ],
    expectedResult: 'User account created successfully and redirected to dashboard'
  },
  {
    id: 'AUTH-002',
    name: 'User Login',
    description: 'Test user login with valid credentials',
    category: 'Authentication',
    priority: 'critical',
    status: 'not-started',
    steps: [
      'Navigate to sign-in page',
      'Enter valid email',
      'Enter valid password',
      'Click sign-in button'
    ],
    expectedResult: 'User logged in successfully and redirected to appropriate dashboard'
  },
  {
    id: 'AUTH-003',
    name: 'Password Reset',
    description: 'Test password reset functionality',
    category: 'Authentication',
    priority: 'high',
    status: 'not-started',
    steps: [
      'Navigate to sign-in page',
      'Click "Forgot Password" link',
      'Enter registered email address',
      'Submit reset request'
    ],
    expectedResult: 'Password reset email sent successfully'
  },

  // Application Management Tests
  {
    id: 'APP-001',
    name: 'Create New Application',
    description: 'Test creating a new visa application',
    category: 'Application Management',
    priority: 'critical',
    status: 'not-started',
    steps: [
      'Login as applicant',
      'Navigate to dashboard',
      'Click "New Application"',
      'Fill out application form',
      'Submit application'
    ],
    expectedResult: 'Application created successfully and visible in applications list'
  },
  {
    id: 'APP-002',
    name: 'Document Upload',
    description: 'Test document upload functionality',
    category: 'Application Management',
    priority: 'high',
    status: 'not-started',
    steps: [
      'Open existing application',
      'Navigate to documents section',
      'Upload passport scan',
      'Upload financial documents',
      'Verify upload success'
    ],
    expectedResult: 'Documents uploaded successfully and visible in application'
  },
  {
    id: 'APP-003',
    name: 'Application Status Tracking',
    description: 'Test real-time status tracking',
    category: 'Application Management',
    priority: 'high',
    status: 'not-started',
    steps: [
      'Login as applicant',
      'Open application details',
      'Check status indicator',
      'View progress timeline'
    ],
    expectedResult: 'Status updates displayed correctly and in real-time'
  },

  // AI Features Tests
  {
    id: 'AI-001',
    name: 'Document Verification',
    description: 'Test AI-powered document verification',
    category: 'AI Features',
    priority: 'high',
    status: 'not-started',
    steps: [
      'Upload document to application',
      'Wait for AI analysis',
      'Review verification results',
      'Check quality score'
    ],
    expectedResult: 'AI correctly identifies document quality and issues'
  },
  {
    id: 'AI-002',
    name: 'Form Validation',
    description: 'Test AI-powered form validation',
    category: 'AI Features',
    priority: 'high',
    status: 'not-started',
    steps: [
      'Fill out application form',
      'Submit with intentional errors',
      'Review AI suggestions',
      'Correct errors based on AI feedback'
    ],
    expectedResult: 'AI correctly identifies form errors and provides helpful suggestions'
  },
  {
    id: 'AI-003',
    name: 'Success Prediction',
    description: 'Test AI success prediction feature',
    category: 'AI Features',
    priority: 'medium',
    status: 'not-started',
    steps: [
      'Complete application with all documents',
      'Review AI prediction score',
      'Check improvement recommendations'
    ],
    expectedResult: 'AI provides accurate success prediction and actionable recommendations'
  },

  // Payment Tests
  {
    id: 'PAY-001',
    name: 'Payment Processing',
    description: 'Test payment processing with Stripe',
    category: 'Payment',
    priority: 'critical',
    status: 'not-started',
    steps: [
      'Navigate to payment section',
      'Select payment method',
      'Enter payment details',
      'Submit payment'
    ],
    expectedResult: 'Payment processed successfully and confirmation received'
  },
  {
    id: 'PAY-002',
    name: 'Invoice Generation',
    description: 'Test invoice generation after payment',
    category: 'Payment',
    priority: 'medium',
    status: 'not-started',
    steps: [
      'Complete payment process',
      'Check invoice generation',
      'Download invoice PDF'
    ],
    expectedResult: 'Invoice generated and downloadable'
  },

  // Agent Dashboard Tests
  {
    id: 'AGENT-001',
    name: 'Application Review',
    description: 'Test agent application review workflow',
    category: 'Agent Dashboard',
    priority: 'high',
    status: 'not-started',
    steps: [
      'Login as agent',
      'Navigate to applications list',
      'Open application for review',
      'Review documents and details',
      'Update application status'
    ],
    expectedResult: 'Agent can review and update application status successfully'
  },
  {
    id: 'AGENT-002',
    name: 'Client Communication',
    description: 'Test agent-client messaging system',
    category: 'Agent Dashboard',
    priority: 'high',
    status: 'not-started',
    steps: [
      'Open application messaging',
      'Send message to client',
      'Attach document to message',
      'Check message delivery'
    ],
    expectedResult: 'Messages sent successfully and visible to client'
  },

  // Admin Dashboard Tests
  {
    id: 'ADMIN-001',
    name: 'User Management',
    description: 'Test admin user management features',
    category: 'Admin Dashboard',
    priority: 'high',
    status: 'not-started',
    steps: [
      'Login as admin',
      'Navigate to user management',
      'View user list',
      'Update user role',
      'Deactivate user account'
    ],
    expectedResult: 'Admin can manage users successfully'
  },
  {
    id: 'ADMIN-002',
    name: 'Analytics Dashboard',
    description: 'Test admin analytics and reporting',
    category: 'Admin Dashboard',
    priority: 'medium',
    status: 'not-started',
    steps: [
      'Navigate to analytics dashboard',
      'View application statistics',
      'Check revenue reports',
      'Export data reports'
    ],
    expectedResult: 'Analytics data displayed correctly and reports exportable'
  }
]

const categories = ['All', 'Authentication', 'Application Management', 'AI Features', 'Payment', 'Agent Dashboard', 'Admin Dashboard']

export default function TestingPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [testCasesState, setTestCasesState] = useState<TestCase[]>(testCases)
  const [selectedTestCase, setSelectedTestCase] = useState<TestCase | null>(null)
  const [showTestForm, setShowTestForm] = useState(false)
  const [testForm, setTestForm] = useState({
    actualResult: '',
    notes: '',
    tester: ''
  })

  const filteredTestCases = testCasesState.filter(testCase => {
    return selectedCategory === 'All' || testCase.category === selectedCategory
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'passed': return 'bg-green-100 text-green-800'
      case 'failed': return 'bg-red-100 text-red-800'
      case 'in-progress': return 'bg-yellow-100 text-yellow-800'
      case 'blocked': return 'bg-gray-100 text-gray-800'
      default: return 'bg-blue-100 text-blue-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const updateTestCaseStatus = (testCaseId: string, status: TestCase['status']) => {
    setTestCasesState(prev => prev.map(testCase => 
      testCase.id === testCaseId 
        ? { ...testCase, status, completedAt: status === 'passed' || status === 'failed' ? new Date() : undefined }
        : testCase
    ))
  }

  const handleTestFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedTestCase) return

    const updatedTestCase = {
      ...selectedTestCase,
      actualResult: testForm.actualResult,
      notes: testForm.notes,
      tester: testForm.tester,
      completedAt: new Date()
    }

    setTestCasesState(prev => prev.map(testCase => 
      testCase.id === selectedTestCase.id ? updatedTestCase : testCase
    ))

    setShowTestForm(false)
    setSelectedTestCase(null)
    setTestForm({ actualResult: '', notes: '', tester: '' })
  }

  const getTestStats = () => {
    const total = testCasesState.length
    const passed = testCasesState.filter(t => t.status === 'passed').length
    const failed = testCasesState.filter(t => t.status === 'failed').length
    const inProgress = testCasesState.filter(t => t.status === 'in-progress').length
    const notStarted = testCasesState.filter(t => t.status === 'not-started').length
    const blocked = testCasesState.filter(t => t.status === 'blocked').length

    return {
      total,
      passed,
      failed,
      inProgress,
      notStarted,
      blocked,
      progress: total > 0 ? Math.round(((passed + failed) / total) * 100) : 0
    }
  }

  const stats = getTestStats()

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            User Acceptance Testing
          </h1>
          <p className="text-xl text-gray-600">
            Comprehensive testing suite for the Visa Filing Platform
          </p>
        </div>

        {/* Test Statistics */}
        <div className="grid md:grid-cols-6 gap-4 mb-8">
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
            <div className="text-sm text-gray-600">Total Tests</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{stats.passed}</div>
            <div className="text-sm text-gray-600">Passed</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{stats.failed}</div>
            <div className="text-sm text-gray-600">Failed</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">{stats.inProgress}</div>
            <div className="text-sm text-gray-600">In Progress</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-gray-600">{stats.notStarted}</div>
            <div className="text-sm text-gray-600">Not Started</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{stats.progress}%</div>
            <div className="text-sm text-gray-600">Progress</div>
          </Card>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Test Progress</span>
            <span>{stats.progress}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${stats.progress}%` }}
            ></div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <Badge
                key={category}
                variant={selectedCategory === category ? 'default' : 'secondary'}
                className="cursor-pointer"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* Test Cases Grid */}
        <div className="grid gap-4">
          {filteredTestCases.map(testCase => (
            <Card key={testCase.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold">{testCase.name}</h3>
                    <Badge className={getPriorityColor(testCase.priority)}>
                      {testCase.priority}
                    </Badge>
                    <Badge className={getStatusColor(testCase.status)}>
                      {testCase.status.replace('-', ' ')}
                    </Badge>
                  </div>
                  <p className="text-gray-600 mb-3">{testCase.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>ID: {testCase.id}</span>
                    <span>Category: {testCase.category}</span>
                    {testCase.tester && <span>Tester: {testCase.tester}</span>}
                    {testCase.completedAt && (
                      <span>Completed: {testCase.completedAt.toLocaleDateString()}</span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedTestCase(testCase)}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSelectedTestCase(testCase)
                      setShowTestForm(true)
                    }}
                  >
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Quick Status Update Buttons */}
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="text-green-600"
                  onClick={() => updateTestCaseStatus(testCase.id, 'passed')}
                >
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Pass
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-red-600"
                  onClick={() => updateTestCaseStatus(testCase.id, 'failed')}
                >
                  <XCircle className="w-4 h-4 mr-1" />
                  Fail
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-yellow-600"
                  onClick={() => updateTestCaseStatus(testCase.id, 'in-progress')}
                >
                  <AlertCircle className="w-4 h-4 mr-1" />
                  In Progress
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-gray-600"
                  onClick={() => updateTestCaseStatus(testCase.id, 'blocked')}
                >
                  <Pause className="w-4 h-4 mr-1" />
                  Blocked
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Test Case Detail Modal */}
        {selectedTestCase && !showTestForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-4xl mx-4 p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">{selectedTestCase.name}</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedTestCase(null)}
                >
                  ×
                </Button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">Description</h3>
                  <p className="text-gray-600">{selectedTestCase.description}</p>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-2">Test Steps</h3>
                  <ol className="list-decimal list-inside space-y-1 text-gray-600">
                    {selectedTestCase.steps.map((step, index) => (
                      <li key={index}>{step}</li>
                    ))}
                  </ol>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-2">Expected Result</h3>
                  <p className="text-gray-600">{selectedTestCase.expectedResult}</p>
                </div>
                
                {selectedTestCase.actualResult && (
                  <div>
                    <h3 className="font-semibold mb-2">Actual Result</h3>
                    <p className="text-gray-600">{selectedTestCase.actualResult}</p>
                  </div>
                )}
                
                {selectedTestCase.notes && (
                  <div>
                    <h3 className="font-semibold mb-2">Notes</h3>
                    <p className="text-gray-600">{selectedTestCase.notes}</p>
                  </div>
                )}
                
                <div className="flex gap-4">
                  <Button onClick={() => setShowTestForm(true)}>
                    Update Test Results
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedTestCase(null)}>
                    Close
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Test Form Modal */}
        {showTestForm && selectedTestCase && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl mx-4 p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Update Test Results</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowTestForm(false)}
                >
                  ×
                </Button>
              </div>
              
              <form onSubmit={handleTestFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Tester Name
                  </label>
                  <input
                    type="text"
                    value={testForm.tester}
                    onChange={(e) => setTestForm({...testForm, tester: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-md"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Actual Result
                  </label>
                  <textarea
                    value={testForm.actualResult}
                    onChange={(e) => setTestForm({...testForm, actualResult: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-md"
                    rows={4}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Notes (Optional)
                  </label>
                  <textarea
                    value={testForm.notes}
                    onChange={(e) => setTestForm({...testForm, notes: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-md"
                    rows={3}
                  />
                </div>
                
                <div className="flex gap-4">
                  <Button type="submit" className="flex-1">
                    <Save className="w-4 h-4 mr-2" />
                    Save Results
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline"
                    onClick={() => setShowTestForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* Export Results */}
        <div className="mt-8 text-center">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Test Results
          </Button>
        </div>
      </div>
    </div>
  )
} 