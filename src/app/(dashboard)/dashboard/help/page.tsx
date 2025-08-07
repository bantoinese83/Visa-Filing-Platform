import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  HelpCircle, 
  MessageSquare, 
  Phone, 
  Mail, 
  FileText, 
  Video,
  BookOpen,
  Search,
  Clock,
  CheckCircle,
  AlertCircle,
  Info,
  ExternalLink,
  ChevronRight,
  CreditCard
} from 'lucide-react'
import Link from 'next/link'

export default function HelpPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Help & Support</h1>
          <p className="text-gray-600 mt-2">
            Get assistance with your visa application process and find answers to common questions
          </p>
        </div>
        <div className="flex items-center gap-2">
          <HelpCircle className="h-6 w-6 text-blue-600" />
          <Badge variant="outline" className="text-sm">
            Support
          </Badge>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <MessageSquare className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold">Live Chat</h3>
                <p className="text-sm text-gray-600">Get instant help</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Phone className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold">Call Support</h3>
                <p className="text-sm text-gray-600">Speak with an expert</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Mail className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold">Email Support</h3>
                <p className="text-sm text-gray-600">Send us a message</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* FAQ Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-blue-600" />
          <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5 text-blue-600" />
                How do I start my visa application?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Navigate to the "New Application" section in your dashboard and follow the step-by-step wizard. 
                Make sure you have all required documents ready before starting.
              </p>
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <span>Learn more</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-green-600" />
                How long does processing take?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Processing times vary by visa type and destination. Tourist visas typically take 5-15 business days, 
                while work visas may take 2-8 weeks. Check your application status for real-time updates.
              </p>
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <span>View processing times</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                What documents do I need?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Required documents vary by visa type. Common requirements include passport, photos, 
                financial statements, and travel itinerary. Our AI system will guide you through specific requirements.
              </p>
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <span>Document checklist</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                How do I track my application?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Visit the "Applications" section in your dashboard to view real-time status updates. 
                You'll receive notifications for any status changes or additional requirements.
              </p>
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <span>Track application</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-orange-600" />
                What if my application is rejected?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                If your application is rejected, you'll receive detailed feedback. You can address the issues 
                and reapply, or contact our support team for guidance on improving your application.
              </p>
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <span>Appeal process</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-blue-600" />
                How do I pay for my application?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Payment can be made securely through our platform using credit cards, debit cards, 
                or bank transfers. All payments are encrypted and secure.
              </p>
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <span>Payment methods</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Video Tutorials */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Video className="h-6 w-6 text-purple-600" />
          <h2 className="text-2xl font-bold">Video Tutorials</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <Video className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="font-semibold mb-2">Getting Started</h3>
              <p className="text-sm text-gray-600 mb-3">
                Learn how to create your first visa application
              </p>
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <span>Watch tutorial</span>
                <ExternalLink className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <Video className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="font-semibold mb-2">Document Upload</h3>
              <p className="text-sm text-gray-600 mb-3">
                How to upload and organize your documents
              </p>
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <span>Watch tutorial</span>
                <ExternalLink className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <Video className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="font-semibold mb-2">AI Features</h3>
              <p className="text-sm text-gray-600 mb-3">
                Using AI-powered tools for better applications
              </p>
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <span>Watch tutorial</span>
                <ExternalLink className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Contact Information */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-6 w-6 text-green-600" />
          <h2 className="text-2xl font-bold">Contact Information</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-green-600" />
                Phone Support
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="font-semibold">General Inquiries</p>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                  <p className="text-sm text-gray-500">Mon-Fri: 9AM-6PM EST</p>
                </div>
                <div>
                  <p className="font-semibold">Emergency Support</p>
                  <p className="text-gray-600">+1 (555) 987-6543</p>
                  <p className="text-sm text-gray-500">24/7 for urgent cases</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-blue-600" />
                Email Support
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="font-semibold">General Support</p>
                  <p className="text-gray-600">support@visaplatform.com</p>
                  <p className="text-sm text-gray-500">Response within 24 hours</p>
                </div>
                <div>
                  <p className="font-semibold">Technical Issues</p>
                  <p className="text-gray-600">tech@visaplatform.com</p>
                  <p className="text-sm text-gray-500">Response within 4 hours</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Knowledge Base */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Search className="h-6 w-6 text-purple-600" />
          <h2 className="text-2xl font-bold">Knowledge Base</h2>
        </div>

        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Application Guides</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Tourist Visa Guide</li>
                  <li>• Business Visa Guide</li>
                  <li>• Student Visa Guide</li>
                  <li>• Work Visa Guide</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Documentation</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Required Documents</li>
                  <li>• Photo Requirements</li>
                  <li>• Financial Statements</li>
                  <li>• Travel Insurance</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Troubleshooting</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Common Errors</li>
                  <li>• Payment Issues</li>
                  <li>• Upload Problems</li>
                  <li>• Account Issues</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 