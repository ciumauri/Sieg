"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { FileText, Calendar, User, Home, Building, Phone, Send, Heart, AlertCircle, Brain, Eye } from "lucide-react"
import type { SocialNote, PsychologicalNote } from "@/types"

interface NotesDetailsProps {
  socialNotes: SocialNote[]
  psychologicalNotes: PsychologicalNote[]
  familyMembers: { id: string; name: string }[]
}

const NOTE_TYPE_ICONS = {
  home_visit: Home,
  office_meeting: Building,
  phone_call: Phone,
  referral: Send,
  follow_up: Heart,
  emergency: AlertCircle,
  other: FileText,
}

const NOTE_TYPE_LABELS = {
  home_visit: "Visita Domiciliar",
  office_meeting: "Atendimento na Sede",
  phone_call: "Contato Telefônico",
  referral: "Encaminhamento",
  follow_up: "Acompanhamento",
  emergency: "Atendimento Emergencial",
  other: "Outro",
}

const NOTE_TYPE_COLORS = {
  home_visit: "bg-blue-100 text-blue-800",
  office_meeting: "bg-green-100 text-green-800",
  phone_call: "bg-purple-100 text-purple-800",
  referral: "bg-yellow-100 text-yellow-800",
  follow_up: "bg-pink-100 text-pink-800",
  emergency: "bg-red-100 text-red-800",
  other: "bg-gray-100 text-gray-800",
}

export function NotesDetails({ socialNotes, psychologicalNotes, familyMembers }: NotesDetailsProps) {
  const [activeTab, setActiveTab] = useState("social")
  const [selectedSocialNote, setSelectedSocialNote] = useState<SocialNote | null>(null)
  const [selectedPsychNote, setSelectedPsychNote] = useState<PsychologicalNote | null>(null)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [dialogType, setDialogType] = useState<"social" | "psych">("social")

  const handleViewSocialNote = (note: SocialNote) => {
    setSelectedSocialNote(note)
    setDialogType("social")
    setIsViewDialogOpen(true)
  }

  const handleViewPsychNote = (note: PsychologicalNote) => {
    setSelectedPsychNote(note)
    setDialogType("psych")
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

  const renderFormattedContent = (content: string): string => {
    // Converter markdown básico para HTML
    let formatted = content
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") // Negrito
      .replace(/\*(.*?)\*/g, "<em>$1</em>") // Itálico
      .replace(/^> (.*)$/gm, '<blockquote class="border-l-4 border-gray-300 pl-4 italic">$1</blockquote>') // Citação
      .replace(/^- (.*)$/gm, '<li class="ml-4">$1</li>') // Lista não ordenada
      .replace(/^(\d+)\. (.*)$/gm, '<li class="ml-4" value="$1">$2</li>') // Lista ordenada
      .replace(/\n/g, "<br />") // Quebras de linha

    // Envolver listas em tags ul/ol
    formatted = formatted.replace(/(<li.*?>.*?<\/li>\s*)+/g, (match) => {
      if (match.includes('value="')) {
        return `<ol class="list-decimal">${match}</ol>`
      }
      return `<ul class="list-disc">${match}</ul>`
    })

    return formatted
  }

  const getChildName = (childId: string): string => {
    const child = familyMembers.find((m) => m.id === childId)
    return child ? child.name : "Criança não encontrada"
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Atendimentos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs defaultValue="social" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-2 w-full">
              <TabsTrigger value="social">Atendimentos Sociais</TabsTrigger>
              <TabsTrigger value="psychological">Atendimentos Psicológicos</TabsTrigger>
            </TabsList>
            <TabsContent value="social" className="mt-4">
              {socialNotes.length > 0 ? (
                <div className="space-y-4">
                  {socialNotes.map((note) => {
                    const Icon = NOTE_TYPE_ICONS[note.type]
                    const typeLabel = NOTE_TYPE_LABELS[note.type]
                    const typeColor = NOTE_TYPE_COLORS[note.type]

                    return (
                      <div
                        key={note.id}
                        className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                        onClick={() => handleViewSocialNote(note)}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-full ${typeColor}`}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-medium text-gray-900">{note.title}</h3>
                              <Badge variant="outline" className={typeColor}>
                                {typeLabel}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 line-clamp-2 mb-2">{note.content}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                {note.authorName || "Usuário"}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {formatDate(note.createdAt)}
                              </span>
                              {note.participants && note.participants.length > 0 && (
                                <span>{note.participants.length} participante(s)</span>
                              )}
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleViewSocialNote(note)
                            }}
                          >
                            <Eye className="h-4 w-4" />
                            <span className="sr-only">Visualizar</span>
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                  <p className="text-gray-500">Nenhum atendimento social encontrado</p>
                </div>
              )}
            </TabsContent>
            <TabsContent value="psychological" className="mt-4">
              {psychologicalNotes.length > 0 ? (
                <div className="space-y-4">
                  {psychologicalNotes.map((note) => (
                    <div
                      key={note.id}
                      className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => handleViewPsychNote(note)}
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-full bg-purple-100">
                          <Brain className="h-5 w-5 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-medium text-gray-900">Atendimento de {getChildName(note.childId)}</h3>
                            <Badge variant="outline" className="bg-purple-100 text-purple-800">
                              Psicológico
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 line-clamp-2 mb-2">{note.content}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {note.author}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {formatDate(note.createdAt)}
                            </span>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleViewPsychNote(note)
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
                  <p className="text-gray-500">Nenhum atendimento psicológico encontrado</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Diálogo de Visualização de Atendimento */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {dialogType === "social" && selectedSocialNote
                ? selectedSocialNote.title
                : dialogType === "psych" && selectedPsychNote
                  ? `Atendimento Psicológico - ${getChildName(selectedPsychNote.childId)}`
                  : "Detalhes do Atendimento"}
            </DialogTitle>
          </DialogHeader>

          {dialogType === "social" && selectedSocialNote && (
            <div className="space-y-6">
              {/* Informações Básicas */}
              <div className="flex items-center gap-4 text-sm">
                <Badge variant="outline" className={NOTE_TYPE_COLORS[selectedSocialNote.type]}>
                  {NOTE_TYPE_LABELS[selectedSocialNote.type]}
                </Badge>
                <span className="flex items-center gap-1 text-gray-600">
                  <User className="h-4 w-4" />
                  {selectedSocialNote.authorName || "Usuário"}
                </span>
                <span className="flex items-center gap-1 text-gray-600">
                  <Calendar className="h-4 w-4" />
                  {formatDate(selectedSocialNote.createdAt)} às {formatTime(selectedSocialNote.createdAt)}
                </span>
              </div>

              {/* Conteúdo */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Descrição do Atendimento</h3>
                <div
                  className="prose prose-sm max-w-none text-gray-600"
                  dangerouslySetInnerHTML={{ __html: renderFormattedContent(selectedSocialNote.content) }}
                />
              </div>

              {/* Participantes */}
              {selectedSocialNote.participants && selectedSocialNote.participants.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Participantes</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedSocialNote.participants.map((participant, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-1 rounded-md text-sm"
                      >
                        <User className="h-3 w-3" />
                        <span>{participant}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Encaminhamentos */}
              {selectedSocialNote.referrals && selectedSocialNote.referrals.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Encaminhamentos Realizados</h3>
                  <div className="space-y-2">
                    {selectedSocialNote.referrals.map((referral, index) => (
                      <div key={index} className="p-3 bg-yellow-50 rounded-md">
                        <p className="font-medium text-gray-900">{referral.service}</p>
                        <p className="text-sm text-gray-600">
                          {referral.reason} • {formatDate(referral.date)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Próximos Passos */}
              {selectedSocialNote.nextSteps && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Próximos Passos</h3>
                  <p className="text-sm text-gray-600 p-3 bg-gray-50 rounded-md">{selectedSocialNote.nextSteps}</p>
                </div>
              )}

              {/* Data de Atualização */}
              {selectedSocialNote.updatedAt && (
                <div className="text-xs text-gray-500 text-right">
                  Última atualização: {formatDate(selectedSocialNote.updatedAt)} às{" "}
                  {formatTime(selectedSocialNote.updatedAt)}
                </div>
              )}
            </div>
          )}

          {dialogType === "psych" && selectedPsychNote && (
            <div className="space-y-6">
              {/* Informações Básicas */}
              <div className="flex items-center gap-4 text-sm">
                <Badge variant="outline" className="bg-purple-100 text-purple-800">
                  Atendimento Psicológico
                </Badge>
                <span className="flex items-center gap-1 text-gray-600">
                  <User className="h-4 w-4" />
                  {selectedPsychNote.author}
                </span>
                <span className="flex items-center gap-1 text-gray-600">
                  <Calendar className="h-4 w-4" />
                  {formatDate(selectedPsychNote.createdAt)} às {formatTime(selectedPsychNote.createdAt)}
                </span>
              </div>

              {/* Criança */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Criança/Adolescente</h3>
                <p className="text-base text-gray-900">{getChildName(selectedPsychNote.childId)}</p>
              </div>

              {/* Conteúdo */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Descrição do Atendimento</h3>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-700 whitespace-pre-line">{selectedPsychNote.content}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
