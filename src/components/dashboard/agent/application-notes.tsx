'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { 
  StickyNote, 
  Plus, 
  User,
  Clock,
  Trash2
} from 'lucide-react'

interface Note {
  id: string
  content: string
  isPrivate: boolean
  createdAt: Date
  updatedAt: Date
  user: {
    id: string
    displayName: string | null
    email: string
  }
}

interface ApplicationNotesProps {
  notes: Note[]
  applicationId: string
}

export default function ApplicationNotes({ notes, applicationId }: ApplicationNotesProps) {
  const [newNote, setNewNote] = useState('')
  const [isPrivate, setIsPrivate] = useState(true)
  const [isAdding, setIsAdding] = useState(false)

  const handleAddNote = async () => {
    if (!newNote.trim()) return

    setIsAdding(true)
    try {
      const response = await fetch(`/api/applications/${applicationId}/notes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: newNote,
          isPrivate,
        }),
      })

      if (response.ok) {
        setNewNote('')
        // You might want to refresh the notes here
      }
    } catch (error) {
      console.error('Error adding note:', error)
    } finally {
      setIsAdding(false)
    }
  }

  const handleDeleteNote = async (noteId: string) => {
    try {
      const response = await fetch(`/api/applications/${applicationId}/notes/${noteId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        // You might want to refresh the notes here
      }
    } catch (error) {
      console.error('Error deleting note:', error)
    }
  }

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleString()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <StickyNote className="h-5 w-5" />
          Internal Notes
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Add Note */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Button
                variant={isPrivate ? 'default' : 'outline'}
                size="sm"
                onClick={() => setIsPrivate(true)}
              >
                Private
              </Button>
              <Button
                variant={!isPrivate ? 'default' : 'outline'}
                size="sm"
                onClick={() => setIsPrivate(false)}
              >
                Shared
              </Button>
            </div>
            <Textarea
              placeholder="Add internal note..."
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              rows={3}
            />
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                {isPrivate ? 'Private note (only visible to you)' : 'Shared note (visible to all agents)'}
              </p>
              <Button
                onClick={handleAddNote}
                disabled={!newNote.trim() || isAdding}
                size="sm"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Note
              </Button>
            </div>
          </div>

          {/* Notes List */}
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {notes.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <StickyNote className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No notes yet</p>
              </div>
            ) : (
              notes.map((note) => (
                <div
                  key={note.id}
                  className={`p-3 rounded-lg ${
                    note.isPrivate 
                      ? 'bg-yellow-50 border border-yellow-200' 
                      : 'bg-blue-50 border border-blue-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-sm">
                        {note.user.displayName || note.user.email}
                      </span>
                      {note.isPrivate && (
                        <span className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded">
                          Private
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {formatTime(note.createdAt)}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteNote(note.id)}
                        className="h-6 w-6 p-0 text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm text-foreground whitespace-pre-wrap">
                    {note.content}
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