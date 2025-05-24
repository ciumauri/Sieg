"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Calendar, User, Brain, Eye } from "lucide-react"
import type { PsychologicalNote } from "@/types"

interface NoteHistoryProps {
  notes: PsychologicalNote[]
  childName: string
}

export function NoteHistory({ notes, childName }: NoteHistoryProps) {
  const [selectedNote, setSelectedNote] = useState<PsychologicalNote | null>(null)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)

  const handleViewNote = (note: PsychologicalNote) => {
    setSelectedNote(note)
    setIsViewDialogOpen(true)
  }

  const formatDate = (date: Date): string => {
    return new Date(date).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
  }

  const formatTime = (date: Date): string => {
    return new Date(date).toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Histórico de Atendimentos</CardTitle>
        </CardHeader>
        <CardContent>
          {notes.length > 0 ? (
            <div className="space-y-4">
              {notes.map((note) => (
                <div
                  key={note.id}
                  className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => handleViewNote(note)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="p-2 rounded-full bg-purple-100">
                        <Brain className="h-5 w-5 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-gray-900">Atendimento de {formatDate(note.createdAt)}</h3>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-2 mb-2">{note.content}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {note.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {formatDate(note.createdAt)} às {formatTime(note.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleViewNote(note)
                      }}
                    >
                      <Eye className="h-4 w-4" />
                      <span className="sr-only">Visualizar</span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Brain className="h-12 w-12 mx-auto text-gray-300 mb-2" />
              <p className="text-gray-500">Nenhum atendimento psicológico registrado</p>
              <p className="text-gray-400 text-sm">
                Clique em "Novo Atendimento" para registrar o primeiro atendimento para {childName}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Diálogo de Visualização Detalhada */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Atendimento Psicológico - {childName}</DialogTitle>
          </DialogHeader>

          {selectedNote && (
            <div className="space-y-6">
              {/* Informações Básicas */}
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1 text-gray-600">
                  <User className="h-4 w-4" />
                  {selectedNote.author}
                </span>
                <span className="flex items-center gap-1 text-gray-600">
                  <Calendar className="h-4 w-4" />
                  {formatDate(selectedNote.createdAt)} às {formatTime(selectedNote.createdAt)}
                </span>
              </div>

              {/* Conteúdo */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Descrição do Atendimento</h3>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-700 whitespace-pre-line">{selectedNote.content}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
