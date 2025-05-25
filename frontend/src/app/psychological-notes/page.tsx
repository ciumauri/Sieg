"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Plus, Check, X, Brain } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ChildSelector } from "@/components/psychological-notes/child-selector"
import { NoteEditor } from "@/components/psychological-notes/note-editor"
import { NoteHistory } from "@/components/psychological-notes/note-history"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { PsychologicalNote, FamilyMember, PsychologicalReferral } from "@/types"
import { useNotifications } from "@/contexts/notification-context"

// Dados de exemplo
const mockNotes: PsychologicalNote[] = [
  {
    id: "1",
    childId: "m3",
    content:
      "Pedro demonstrou bom desenvolvimento cognitivo durante a sessão. Apresenta facilidade em atividades lógicas e de raciocínio espacial. Continua com dificuldades de concentração em tarefas prolongadas, mas houve melhora em relação à sessão anterior. Trabalhamos técnicas de respiração e mindfulness adaptadas para sua idade. Recomendo continuidade do acompanhamento quinzenal.",
    author: "Dr. João Santos",
    createdAt: new Date(2024, 0, 15, 14, 30),
  },
  {
    id: "2",
    childId: "m3",
    content:
      "Sessão focada em trabalhar a ansiedade relacionada às provas escolares. Pedro relatou sentir 'um frio na barriga' antes das avaliações. Utilizamos técnicas de dessensibilização sistemática e trabalhamos estratégias de estudo. Orientei a família sobre como apoiá-lo neste processo. Evolução positiva observada.",
    author: "Dr. João Santos",
    createdAt: new Date(2024, 0, 8, 15, 0),
  },
]

const mockChild: FamilyMember & { familyName: string } = {
  id: "m3",
  name: "Pedro Oliveira",
  birthDate: new Date(2010, 7, 20),
  relationship: "filho",
  isChild: true,
  school: "Escola Municipal São José",
  grade: "5º ano",
  shift: "morning",
  familyName: "Família Oliveira",
}

// Dados de exemplo para encaminhamentos
const mockReferrals: PsychologicalReferral[] = [
  {
    id: "1",
    childId: "m3",
    familyId: "1",
    referredBy: "user-1",
    referredByName: "Maria Silva",
    referredTo: "psy1",
    referredToName: "Dr. João Santos",
    reason: "Criança apresenta sinais de ansiedade e dificuldade de concentração na escola.",
    status: "in_progress",
    observations: "Família muito receptiva ao encaminhamento. Mãe relatou que já havia percebido os sintomas.",
    createdAt: new Date(2023, 8, 5),
    updatedAt: new Date(2023, 8, 7),
  },
  {
    id: "2",
    childId: "m4",
    familyId: "1",
    referredBy: "user-1",
    referredByName: "Maria Silva",
    referredTo: "psy1",
    referredToName: "Dr. João Santos",
    reason: "Adolescente com comportamento agressivo na escola e em casa.",
    status: "pending",
    observations: "Urgente. Escola relatou episódios recentes de conflitos com colegas.",
    createdAt: new Date(2023, 9, 10),
  },
]

const REFERRAL_STATUS_COLORS: { [key: string]: string } = {
  pending: "bg-yellow-100 text-yellow-800",
  accepted: "bg-green-100 text-green-800",
  in_progress: "bg-blue-100 text-blue-800",
  completed: "bg-gray-100 text-gray-800",
  canceled: "bg-red-100 text-red-800",
}

const REFERRAL_STATUS_LABELS: { [key: string]: string } = {
  pending: "Pendente",
  accepted: "Aceito",
  in_progress: "Em Andamento",
  completed: "Concluído",
  canceled: "Cancelado",
}

type ViewState = "select" | "view" | "new" | "referral"

export default function PsychologicalNotesPage() {
  const [viewState, setViewState] = useState<ViewState>("select")
  const [selectedChildId, setSelectedChildId] = useState<string>("")
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>("")
  const [selectedReferralId, setSelectedReferralId] = useState<string | undefined>(undefined)
  const [notes, setNotes] = useState<PsychologicalNote[]>([])
  const [childInfo, setChildInfo] = useState<(FamilyMember & { familyName: string }) | null>(null)
  const [activeReferral, setActiveReferral] = useState<PsychologicalReferral | null>(null)
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const { addNotification } = useNotifications()

  // Verificar se o usuário é psicólogo
  useEffect(() => {
    if (user && user.role !== "psychologist" && user.role !== "admin") {
      router.push("/dashboard")
    }
  }, [user, router])

  const handleChildSelect = (childId: string, familyId: string, referralId?: string) => {
    setSelectedChildId(childId)
    setSelectedFamilyId(familyId)
    console.log("Family ID:", selectedFamilyId)
    setSelectedReferralId(referralId)
    console.log("Referral ID:", selectedReferralId)

    // Simular carregamento de dados
    setTimeout(() => {
      setChildInfo(mockChild)
      setNotes(mockNotes.filter((note) => note.childId === childId))

      // Se tiver um encaminhamento, carregar os detalhes
      if (referralId) {
        const referral = mockReferrals.find((r) => r.id === referralId)
        if (referral) {
          setActiveReferral(referral)

          // Se o encaminhamento estiver pendente, mostrar tela de aceitação
          if (referral.status === "pending") {
            setViewState("referral")
            return
          }
        }
      }

      setViewState("view")
    }, 500)
  }

  const handleNewNote = () => {
    setViewState("new")
  }

  const handleSaveNote = (note: Omit<PsychologicalNote, "id" | "createdAt">) => {
    const newNote: PsychologicalNote = {
      ...note,
      id: Date.now().toString(),
      createdAt: new Date(),
    }

    setNotes([newNote, ...notes])

    // Se tiver um encaminhamento ativo e for o primeiro atendimento, atualizar status
    if (activeReferral && activeReferral.status === "accepted" && notes.length === 0) {
      const updatedReferral = {
        ...activeReferral,
        status: "in_progress" as const,
        updatedAt: new Date(),
      }
      setActiveReferral(updatedReferral)

      // Enviar notificação para o assistente social
      addNotification({
        type: "referral_in_progress",
        title: "Atendimento iniciado",
        message: `${user?.name} iniciou o atendimento de ${childInfo?.name}`,
        userId: activeReferral.referredBy,
        data: {
          referralId: activeReferral.id,
          childId: activeReferral.childId,
          childName: childInfo?.name,
          familyId: activeReferral.familyId,
          familyName: childInfo?.familyName,
          psychologistName: user?.name,
        },
      })

      toast({
        title: "Status atualizado",
        description: "O encaminhamento foi atualizado para 'Em Andamento'.",
      })
    }

    setViewState("view")
  }

  const handleAcceptReferral = () => {
    if (activeReferral) {
      const updatedReferral = {
        ...activeReferral,
        status: "accepted" as const,
        updatedAt: new Date(),
      }
      setActiveReferral(updatedReferral)

      // Enviar notificação para o assistente social
      addNotification({
        type: "referral_accepted",
        title: "Encaminhamento aceito",
        message: `${user?.name} aceitou o encaminhamento de ${childInfo?.name}`,
        userId: activeReferral.referredBy,
        data: {
          referralId: activeReferral.id,
          childId: activeReferral.childId,
          childName: childInfo?.name,
          familyId: activeReferral.familyId,
          familyName: childInfo?.familyName,
          psychologistName: user?.name,
        },
      })

      toast({
        title: "Encaminhamento aceito",
        description:
          "Você aceitou o encaminhamento. Agora você pode registrar atendimentos para esta criança/adolescente.",
      })

      setViewState("view")
    }
  }

  const handleRejectReferral = () => {
    if (activeReferral) {
      const updatedReferral = {
        ...activeReferral,
        status: "canceled" as const,
        updatedAt: new Date(),
      }
      setActiveReferral(updatedReferral)

      // Enviar notificação para o assistente social
      addNotification({
        type: "referral_rejected",
        title: "Encaminhamento rejeitado",
        message: `${user?.name} rejeitou o encaminhamento de ${childInfo?.name}`,
        userId: activeReferral.referredBy,
        data: {
          referralId: activeReferral.id,
          childId: activeReferral.childId,
          childName: childInfo?.name,
          familyId: activeReferral.familyId,
          familyName: childInfo?.familyName,
          psychologistName: user?.name,
        },
      })

      toast({
        title: "Encaminhamento rejeitado",
        description: "Você rejeitou o encaminhamento. O assistente social será notificado.",
      })

      // Voltar para a seleção de criança
      setViewState("select")
      setSelectedChildId("")
      setSelectedFamilyId("")
      setActiveReferral(null)
    }
  }

  const handleCompleteReferral = () => {
    if (activeReferral) {
      const updatedReferral = {
        ...activeReferral,
        status: "completed" as const,
        updatedAt: new Date(),
        completedAt: new Date(),
      }
      setActiveReferral(updatedReferral)

      // Enviar notificação para o assistente social
      addNotification({
        type: "referral_completed",
        title: "Encaminhamento concluído",
        message: `${user?.name} concluiu o encaminhamento de ${childInfo?.name}`,
        userId: activeReferral.referredBy,
        data: {
          referralId: activeReferral.id,
          childId: activeReferral.childId,
          childName: childInfo?.name,
          familyId: activeReferral.familyId,
          familyName: childInfo?.familyName,
          psychologistName: user?.name,
        },
      })

      toast({
        title: "Encaminhamento concluído",
        description: "Você marcou este encaminhamento como concluído. O assistente social será notificado.",
      })
    }
  }

  const handleCancelNote = () => {
    setViewState("view")
  }

  const handleBack = () => {
    if (viewState === "new") {
      setViewState("view")
    } else if (viewState === "view" || viewState === "referral") {
      setViewState("select")
      setSelectedChildId("")
      setSelectedFamilyId("")
      setNotes([])
      setChildInfo(null)
      setActiveReferral(null)
    } else {
      router.back()
    }
  }

  const formatDate = (date: Date): string => {
    return new Date(date).toLocaleDateString("pt-BR")
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <Button variant="ghost" size="sm" className="gap-1 text-gray-600" onClick={handleBack}>
          <ArrowLeft className="h-4 w-4" />
          {viewState === "select"
            ? "Voltar"
            : viewState === "new"
              ? "Voltar aos atendimentos"
              : viewState === "referral"
                ? "Voltar à seleção"
                : "Selecionar outra criança"}
        </Button>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Atendimentos Psicológicos</h1>
        <p className="text-gray-600">
          {viewState === "select"
            ? "Selecione uma criança ou adolescente para registrar ou visualizar atendimentos"
            : viewState === "new"
              ? "Registre um novo atendimento psicológico"
              : viewState === "referral"
                ? "Novo encaminhamento recebido"
                : `Atendimentos de ${childInfo?.name}`}
        </p>
      </div>

      {viewState === "select" && <ChildSelector onChildSelect={handleChildSelect} userId={user?.id || "psy1"} />}

      {viewState === "referral" && activeReferral && childInfo && (
        <Card>
          <CardHeader>
            <CardTitle>Novo Encaminhamento Psicológico</CardTitle>
            <CardDescription>Você recebeu um encaminhamento para atendimento psicológico</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
              <div className="flex items-start gap-3">
                <Brain className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <h3 className="text-sm font-medium text-yellow-800">Encaminhamento Pendente</h3>
                  <p className="text-sm text-yellow-700 mt-1">
                    Este encaminhamento está aguardando sua aceitação. Após aceitar, você poderá registrar atendimentos
                    para esta criança/adolescente.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500">Criança/Adolescente</h3>
                <p className="text-base font-medium">{childInfo.name}</p>
                <p className="text-sm text-gray-600">{childInfo.familyName}</p>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-500">Encaminhado por</h3>
                <p className="text-base">{activeReferral.referredByName}</p>
                <p className="text-sm text-gray-600">Em {formatDate(activeReferral.createdAt)}</p>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-500">Motivo do Encaminhamento</h3>
                <p className="text-base p-3 bg-gray-50 rounded-md">{activeReferral.reason}</p>
              </div>

              {activeReferral.observations && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Observações</h3>
                  <p className="text-base p-3 bg-gray-50 rounded-md">{activeReferral.observations}</p>
                </div>
              )}
            </div>
          </CardContent>
          <CardFooter className="flex justify-end gap-3">
            <Button variant="outline" onClick={handleRejectReferral}>
              <X className="h-4 w-4 mr-2" />
              Rejeitar
            </Button>
            <Button onClick={handleAcceptReferral}>
              <Check className="h-4 w-4 mr-2" />
              Aceitar Encaminhamento
            </Button>
          </CardFooter>
        </Card>
      )}

      {viewState === "view" && childInfo && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{childInfo.name}</h2>
              <p className="text-sm text-gray-600">{childInfo.familyName}</p>

              {activeReferral && (
                <div className="mt-2">
                  <Badge className={REFERRAL_STATUS_COLORS[activeReferral.status]}>
                    Encaminhamento: {REFERRAL_STATUS_LABELS[activeReferral.status]}
                  </Badge>
                </div>
              )}
            </div>
            <div className="flex gap-3">
              {activeReferral && activeReferral.status === "in_progress" && (
                <Button variant="outline" onClick={handleCompleteReferral}>
                  <Check className="h-4 w-4 mr-2" />
                  Concluir Encaminhamento
                </Button>
              )}
              <Button onClick={handleNewNote} className="gap-2">
                <Plus className="h-4 w-4" />
                Novo Atendimento
              </Button>
            </div>
          </div>

          {activeReferral && (
            <Card className="bg-gray-50">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Detalhes do Encaminhamento</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Encaminhado por</h3>
                    <p className="text-sm">{activeReferral.referredByName}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Data do Encaminhamento</h3>
                    <p className="text-sm">{formatDate(activeReferral.createdAt)}</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Motivo</h3>
                  <p className="text-sm">{activeReferral.reason}</p>
                </div>
                {activeReferral.observations && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Observações</h3>
                    <p className="text-sm">{activeReferral.observations}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          <NoteHistory notes={notes} childName={childInfo.name} />
        </div>
      )}

      {viewState === "new" && childInfo && (
        <NoteEditor
          childId={selectedChildId}
          childName={childInfo.name}
          familyName={childInfo.familyName}
          onSave={handleSaveNote}
          onCancel={handleCancelNote}
        />
      )}
    </div>
  )
}
