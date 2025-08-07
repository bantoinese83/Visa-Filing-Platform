'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { 
  MessageCircle, 
  Mail, 
  Phone, 
  Clock, 
  HelpCircle, 
  FileText, 
  Search,
  Send,
  CheckCircle
} from 'lucide-react'

interface SupportTicket {
  id: string
  subject: string
  message: string
  status: 'open' | 'in-progress' | 'resolved'
  priority: 'low' | 'medium' | 'high'
  createdAt: Date
}

interface FAQ {
  id: string
  question: string
  answer: string
  category: string
}

const faqs: FAQ[] = [
  {
    id: '1',
    question: 'How do I start a visa application?',
    answer: 'To start a visa application, log into your account and click on "New Application" in your dashboard. Follow the step-by-step wizard to complete your application.',
    category: 'Application'
  },
  {
    id: '2',
    question: 'What documents do I need to upload?',
    answer: 'Required documents typically include passport, recent photos, financial statements, and supporting documents based on your visa type. The system will guide you through specific requirements.',
    category: 'Documents'
  },
  {
    id: '3',
    question: 'How long does the application process take?',
    answer: 'Processing times vary by visa type and country. You can track your application status in real-time through your dashboard.',
    category: 'Timeline'
  },
  {
    id: '4',
    question: 'How do I make a payment?',
    answer: 'Payments can be made securely through our integrated payment system. We accept major credit cards and bank transfers.',
    category: 'Payment'
  },
  {
    id: '5',
    question: 'Can I edit my application after submission?',
    answer: 'You can edit your application within 24 hours of submission. After that, contact our support team for assistance.',
    category: 'Application'
  },
  {
    id: '6',
    question: 'How do I contact my assigned agent?',
    answer: 'You can message your assigned agent directly through the messaging system in your application dashboard.',
    category: 'Communication'
  }
]

const categories = ['All', 'Application', 'Documents', 'Timeline', 'Payment', 'Communication']

export default function SupportPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [showTicketForm, setShowTicketForm] = useState(false)
  const [ticketForm, setTicketForm] = useState({
    subject: '',
    message: '',
    priority: 'medium' as const
  })
  const [submittedTicket, setSubmittedTicket] = useState<SupportTicket | null>(null)

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Simulate ticket submission
    const newTicket: SupportTicket = {
      id: `TICKET-${Date.now()}`,
      subject: ticketForm.subject,
      message: ticketForm.message,
      status: 'open',
      priority: ticketForm.priority,
      createdAt: new Date()
    }
    
    setSubmittedTicket(newTicket)
    setShowTicketForm(false)
    setTicketForm({ subject: '', message: '', priority: 'medium' })
    
    // In production, this would send to your backend
    console.log('Support ticket submitted:', newTicket)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Customer Support
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're here to help you with your visa application process. 
            Find answers to common questions or get in touch with our support team.
          </p>
        </div>

        {/* Contact Information */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 text-center">
            <Mail className="w-8 h-8 text-blue-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Email Support</h3>
            <p className="text-gray-600 mb-4">support@visafiling.com</p>
            <p className="text-sm text-gray-500">Response within 24 hours</p>
          </Card>
          
          <Card className="p-6 text-center">
            <Phone className="w-8 h-8 text-green-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Phone Support</h3>
            <p className="text-gray-600 mb-4">+1 (555) 123-4567</p>
            <p className="text-sm text-gray-500">Mon-Fri, 9AM-6PM EST</p>
          </Card>
          
          <Card className="p-6 text-center">
            <Clock className="w-8 h-8 text-purple-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Live Chat</h3>
            <p className="text-gray-600 mb-4">Available 24/7</p>
            <p className="text-sm text-gray-500">Instant responses</p>
          </Card>
        </div>

        {/* Search and Categories */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search FAQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button 
              onClick={() => setShowTicketForm(true)}
              className="md:w-auto"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Submit Ticket
            </Button>
          </div>
          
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

        {/* FAQ Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <HelpCircle className="w-6 h-6 mr-2" />
            Frequently Asked Questions
          </h2>
          
          <div className="grid gap-4">
            {filteredFaqs.map(faq => (
              <Card key={faq.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{faq.question}</h3>
                    <p className="text-gray-600">{faq.answer}</p>
                    <Badge variant="outline" className="mt-3">
                      {faq.category}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          {filteredFaqs.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No FAQs found matching your search criteria.</p>
            </div>
          )}
        </div>

        {/* Documentation Links */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Helpful Resources</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <FileText className="w-8 h-8 text-blue-600 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Application Guide</h3>
              <p className="text-gray-600 mb-4">
                Step-by-step guide to completing your visa application
              </p>
              <Button variant="outline" size="sm">
                Read Guide
              </Button>
            </Card>
            
            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <FileText className="w-8 h-8 text-green-600 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Document Checklist</h3>
              <p className="text-gray-600 mb-4">
                Complete list of required documents for your visa type
              </p>
              <Button variant="outline" size="sm">
                View Checklist
              </Button>
            </Card>
            
            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <FileText className="w-8 h-8 text-purple-600 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Processing Times</h3>
              <p className="text-gray-600 mb-4">
                Estimated processing times for different visa types
              </p>
              <Button variant="outline" size="sm">
                View Times
              </Button>
            </Card>
          </div>
        </div>

        {/* Support Ticket Form Modal */}
        {showTicketForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl mx-4 p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Submit Support Ticket</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowTicketForm(false)}
                >
                  ×
                </Button>
              </div>
              
              <form onSubmit={handleSubmitTicket} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Subject *
                  </label>
                  <Input
                    value={ticketForm.subject}
                    onChange={(e) => setTicketForm({...ticketForm, subject: e.target.value})}
                    placeholder="Brief description of your issue"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Priority
                  </label>
                  <select
                    value={ticketForm.priority}
                    onChange={(e) => setTicketForm({...ticketForm, priority: e.target.value as any})}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Message *
                  </label>
                  <Textarea
                    value={ticketForm.message}
                    onChange={(e) => setTicketForm({...ticketForm, message: e.target.value})}
                    placeholder="Please describe your issue in detail..."
                    rows={6}
                    required
                  />
                </div>
                
                <div className="flex gap-4">
                  <Button type="submit" className="flex-1">
                    <Send className="w-4 h-4 mr-2" />
                    Submit Ticket
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline"
                    onClick={() => setShowTicketForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* Submitted Ticket Confirmation */}
        {submittedTicket && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-md mx-4 p-6">
              <div className="text-center">
                <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-4">Ticket Submitted!</h2>
                <p className="text-gray-600 mb-6">
                  Your support ticket has been submitted successfully. 
                  We'll get back to you within 24 hours.
                </p>
                
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <p className="text-sm text-gray-600">Ticket ID:</p>
                  <p className="font-mono text-sm">{submittedTicket.id}</p>
                </div>
                
                <Button onClick={() => setSubmittedTicket(null)}>
                  Close
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
} 