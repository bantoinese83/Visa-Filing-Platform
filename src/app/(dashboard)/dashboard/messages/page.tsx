import { getCurrentUser } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import { MessageSquare, Send, Search, Filter, MoreVertical } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default async function MessagesPage() {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect('/sign-in')
  }

  // Get user's messages
  const messages = await prisma.message.findMany({
    where: { senderId: user.id },
    orderBy: { createdAt: 'desc' },
    include: {
      application: {
        select: {
          id: true,
          visaType: true,
          destination: true,
          applicationNumber: true
        }
      }
    },
    take: 20
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
          <p className="text-lg text-gray-600 mt-2">Communicate with our team and track your application status</p>
        </div>
        <Button className="saas-button-primary">
          <Send className="h-4 w-4 mr-2" />
          New Message
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="saas-card p-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search messages..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
            />
          </div>
          <Button variant="outline" className="saas-button-secondary">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      {/* Messages List */}
      <div className="saas-card overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent Messages</h2>
          <p className="text-sm text-gray-600 mt-1">Your communication history</p>
        </div>
        
        {messages.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No messages yet</h3>
            <p className="text-gray-600 mb-6">Start a conversation with our support team.</p>
            <Button className="saas-button-primary">
              <Send className="h-4 w-4 mr-2" />
              Send Message
            </Button>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {messages.map((message) => (
              <div key={message.id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <MessageSquare className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">
                          Application: {message.application?.visaType} - {message.application?.destination}
                        </h3>
                        <p className="text-sm text-gray-500">
                          #{message.application?.applicationNumber}
                        </p>
                      </div>
                    </div>
                    
                    <div className="ml-11">
                      <p className="text-gray-700 mb-2">{message.content}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>{new Date(message.createdAt).toLocaleDateString()}</span>
                        <span>{new Date(message.createdAt).toLocaleTimeString()}</span>
                        {message.isInternal && (
                          <span className="saas-badge saas-badge-info">Internal</span>
                        )}
                        {message.isRead ? (
                          <span className="text-success">Read</span>
                        ) : (
                          <span className="text-warning">Unread</span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    className="saas-button-secondary"
                  >
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="saas-card p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <MessageSquare className="h-5 w-5 text-success" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Support</h3>
              <p className="text-sm text-gray-600">Get help with your application</p>
            </div>
          </div>
        </div>
        
        <div className="saas-card p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-info/10 rounded-lg flex items-center justify-center">
              <MessageSquare className="h-5 w-5 text-info" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Updates</h3>
              <p className="text-sm text-gray-600">Check application status</p>
            </div>
          </div>
        </div>
        
        <div className="saas-card p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
              <MessageSquare className="h-5 w-5 text-warning" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Documents</h3>
              <p className="text-sm text-gray-600">Request document uploads</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 