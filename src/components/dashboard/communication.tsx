'use client'

import { useState, useEffect, useRef } from 'react'
import { Send, Paperclip, MessageCircle, User, Clock, CheckCircle } from 'lucide-react'

interface Message {
  id: string
  content: string
  senderId: string
  senderName: string
  senderRole: string
  isInternal: boolean
  isRead: boolean
  createdAt: Date
  attachments?: Attachment[]
}

interface Attachment {
  id: string
  name: string
  url: string
  size: number
  type: string
}

interface CommunicationProps {
  applicationId: string
  messages: Message[]
  currentUserId: string
  currentUserRole: string
  onSendMessage: (content: string, attachments?: File[]) => Promise<void>
  onMarkAsRead: (messageId: string) => Promise<void>
}

export default function Communication({
  applicationId,
  messages,
  currentUserId,
  currentUserRole,
  onSendMessage,
  onMarkAsRead
}: CommunicationProps) {
  const [newMessage, setNewMessage] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [showInternal, setShowInternal] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Mark messages as read when component mounts or messages change
    const unreadMessages = messages.filter(
      msg => !msg.isRead && msg.senderId !== currentUserId
    )
    unreadMessages.forEach(msg => onMarkAsRead(msg.id))
  }, [messages, currentUserId, onMarkAsRead])

  const handleSendMessage = async () => {
    if (!newMessage.trim() && selectedFiles.length === 0) return

    setIsSending(true)
    try {
      await onSendMessage(newMessage, selectedFiles)
      setNewMessage('')
      setSelectedFiles([])
    } catch (error) {
      console.error('Error sending message:', error)
    } finally {
      setIsSending(false)
    }
  }

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setSelectedFiles(prev => [...prev, ...files])
  }

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const formatDate = (date: Date) => {
    const now = new Date()
    const messageDate = new Date(date)
    const diffInHours = (now.getTime() - messageDate.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 24) {
      return messageDate.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      })
    } else {
      return messageDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  }

  const filteredMessages = showInternal 
    ? messages 
    : messages.filter(msg => !msg.isInternal)

  return (
    <div className="bg-white rounded-lg border border-gray-200 h-[600px] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <MessageCircle className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Messages</h3>
          <span className="text-sm text-gray-500">({filteredMessages.length})</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <label className="flex items-center space-x-2 text-sm">
            <input
              type="checkbox"
              checked={showInternal}
              onChange={(e) => setShowInternal(e.target.checked)}
              className="rounded border-gray-300"
            />
            <span className="text-gray-600">Show internal notes</span>
          </label>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {filteredMessages.length === 0 ? (
          <div className="text-center py-8">
            <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No messages yet</p>
            <p className="text-sm text-gray-400">Start a conversation with your agent</p>
          </div>
        ) : (
          filteredMessages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.senderId === currentUserId ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.senderId === currentUserId
                    ? 'bg-blue-600 text-white'
                    : message.isInternal
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                {/* Message Header */}
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span className="text-xs font-medium">
                      {message.senderName}
                      {message.isInternal && ' (Internal)'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span className="text-xs opacity-75">
                      {formatDate(message.createdAt)}
                    </span>
                    {message.isRead && message.senderId === currentUserId && (
                      <CheckCircle className="w-3 h-3" />
                    )}
                  </div>
                </div>

                {/* Message Content */}
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>

                {/* Attachments */}
                {message.attachments && message.attachments.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {message.attachments.map((attachment) => (
                      <div
                        key={attachment.id}
                        className="flex items-center space-x-2 p-2 bg-white bg-opacity-20 rounded"
                      >
                        <Paperclip className="w-3 h-3" />
                        <span className="text-xs truncate">{attachment.name}</span>
                        <span className="text-xs opacity-75">
                          ({formatFileSize(attachment.size)})
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="border-t border-gray-200 p-4">
        {/* Selected Files */}
        {selectedFiles.length > 0 && (
          <div className="mb-3 p-2 bg-gray-50 rounded border">
            <p className="text-sm font-medium text-gray-700 mb-2">Attachments:</p>
            <div className="space-y-1">
              {selectedFiles.map((file, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="truncate">{file.name}</span>
                  <button
                    onClick={() => removeFile(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="flex items-end space-x-2">
          <div className="flex-1">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSendMessage()
                }
              }}
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="p-2 text-gray-600 hover:text-gray-800"
              title="Attach file"
            >
              <Paperclip className="w-5 h-5" />
            </button>
            <button
              onClick={handleSendMessage}
              disabled={isSending || (!newMessage.trim() && selectedFiles.length === 0)}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isSending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send</span>
                </>
              )}
            </button>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={handleFileSelect}
          className="hidden"
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif"
        />
      </div>
    </div>
  )
} 