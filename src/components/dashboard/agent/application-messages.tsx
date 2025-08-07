'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { 
  MessageSquare, 
  Send, 
  User,
  Clock,
  AlertCircle
} from 'lucide-react'

interface Message {
  id: string
  content: string
  isInternal: boolean
  isRead: boolean
  createdAt: Date
  sender: {
    id: string
    displayName: string | null
    email: string
  }
}

interface Applicant {
  id: string
  email: string
  displayName: string | null
}

interface ApplicationMessagesProps {
  messages: Message[]
  applicationId: string
  applicant: Applicant
}

export default function ApplicationMessages({ messages, applicationId, applicant }: ApplicationMessagesProps) {
  const [newMessage, setNewMessage] = useState('')
  const [isInternal, setIsInternal] = useState(false)
  const [isSending, setIsSending] = useState(false)

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return

    setIsSending(true)
    try {
      const response = await fetch(`/api/applications/${applicationId}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: newMessage,
          isInternal,
        }),
      })

      if (response.ok) {
        setNewMessage('')
        // You might want to refresh the messages here
      }
    } catch (error) {
      console.error('Error sending message:', error)
    } finally {
      setIsSending(false)
    }
  }

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleString()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5" />
          Communication
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Message Input */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Button
                variant={isInternal ? 'default' : 'outline'}
                size="sm"
                onClick={() => setIsInternal(true)}
              >
                Internal Note
              </Button>
              <Button
                variant={!isInternal ? 'default' : 'outline'}
                size="sm"
                onClick={() => setIsInternal(false)}
              >
                Message Client
              </Button>
            </div>
            <Textarea
              placeholder={isInternal ? "Add internal note..." : "Send message to client..."}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              rows={3}
            />
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                {isInternal ? 'Internal note (only visible to agents)' : `Sending to ${applicant.displayName || applicant.email}`}
              </p>
              <Button
                onClick={handleSendMessage}
                disabled={!newMessage.trim() || isSending}
                size="sm"
              >
                <Send className="h-4 w-4 mr-1" />
                Send
              </Button>
            </div>
          </div>

          {/* Messages List */}
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {messages.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No messages yet</p>
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className={`p-3 rounded-lg ${
                    message.isInternal 
                      ? 'bg-yellow-50 border border-yellow-200' 
                      : 'bg-blue-50 border border-blue-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-sm">
                        {message.sender.displayName || message.sender.email}
                      </span>
                      {message.isInternal && (
                        <span className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded">
                          Internal
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {formatTime(message.createdAt)}
                    </div>
                  </div>
                  <p className="text-sm text-foreground whitespace-pre-wrap">
                    {message.content}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
} 