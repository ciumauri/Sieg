"use client"

import { useState, useEffect } from "react"
import { Search, User, Brain } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import type { FamilyMember, Family, PsychologicalReferral } from "@/types"

interface ChildSelectorProps {
  onChildSelect: (childId: string, familyId: string, referralId?: string) => void
  userId: string
}

// Dados de exemplo - em produção viriam da API
const mockFamilies: Family[] = [
  {
    id: "1",
    responsibleName: "Família Oliveira",
    cep: "12345-678",
    address: "Rua das Flores, 123",
    neighborhood: "Centro",
    members: [
      {
        id: "m3",
        name: "Pedro Oliveira",
        birthDate: new Date(2010, 7, 20),
        relationship: "filho",
        isChild: true,
        school: "Escola Municipal São José",
        grade: "5º ano",
        shift: "morning",
        familyId: "1",
      },
      {
        id: "m4",
        name: "Ana Oliveira",
        birthDate: new Date(2012, 11, 5),
        relationship: "filho",
        isChild: true,
        school: "Escola Municipal São José",
        grade: "3º ano",
        shift: "afternoon",
        familyId: "1",
      },
    ],
    documents: [],
    createdAt: new Date(),
  },
  {
    id: "2",
    responsibleName: "Família Santos",
    cep: "12345-679",
    address: "Av. Principal, 456",
    neighborhood: "Jardim Esperança",
    members: [
      {
        id: "m5",
        name: "Lucas Santos",
        birthDate: new Date(2011, 3, 15),
        relationship: "filho",
        isChild: true,
        school: "Escola Estadual Dom Pedro",
        grade: "4º ano",
        shift: "morning",
        familyId: "2",
      },
    ],
    documents: [],
    createdAt: new Date(),
  },
]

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
    status: "accepted",
    observations: "Urgente. Escola relatou episódios recentes de conflitos com colegas.",
    createdAt: new Date(2023, 9, 10),
  },
  {
    id: "3",
    childId: "m5",
    familyId: "2",
    referredBy: "user-2",
    referredByName: "Carlos Ferreira",
    referredTo: "psy1",
    referredToName: "Dr. João Santos",
    reason: "Criança com dificuldades de aprendizagem e possível TDAH.",
    status: "pending",
    observations: "Família solicitou avaliação psicológica para diagnóstico.",
    createdAt: new Date(2023, 10, 5),
  },
]

const REFERRAL_STATUS_COLORS = {
  pending: "bg-yellow-100 text-yellow-800",
  accepted: "bg-blue-100 text-blue-800",
  in_progress: "bg-green-100 text-green-800",
  completed: "bg-indigo-100 text-indigo-800",
  canceled: "bg-red-100 text-red-800",
}

const REFERRAL_STATUS_LABELS = {
  pending: "Pendente",
  accepted: "Aceito",
  in_progress: "Em Andamento",
  completed: "Concluído",
  canceled: "Cancelado",
}

export function ChildSelector({ onChildSelect, userId }: ChildSelectorProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState<"referred" | "all">("referred")
  const [referredChildren, setReferredChildren] = useState<
    Array<{
      child: FamilyMember & { familyName: string; familyId: string }
      referral: PsychologicalReferral
    }>
  >([])
  const [allChildren, setAllChildren] = useState<Array<FamilyMember & { familyName: string; familyId: string }>>([])
  const [filteredChildren, setFilteredChildren] = useState<
    Array<{
      child: FamilyMember & { familyName: string; familyId: string }
      referral?: PsychologicalReferral
    }>
  >([])

  useEffect(() => {
    // Extrair todas as crianças/adolescentes das famílias
    const children = mockFamilies.flatMap((family) =>
      family.members
        .filter((member) => member.isChild)
        .map((child) => ({
          ...child,
          familyName: family.responsibleName,
          familyId: family.id,
        })),
    )
    setAllChildren(children)

    // Filtrar encaminhamentos para este psicólogo
    const userReferrals = mockReferrals.filter(
      (ref) => ref.referredTo === userId && ["pending", "accepted", "in_progress"].includes(ref.status),
    )

    // Mapear crianças com seus encaminhamentos
    const childrenWithReferrals = userReferrals
      .map((referral) => {
        const child = children.find((c) => c.id === referral.childId)
        if (!child) return null
        return { child, referral }
      })
      .filter(Boolean) as Array<{
      child: FamilyMember & { familyName: string; familyId: string }
      referral: PsychologicalReferral
    }>

    setReferredChildren(childrenWithReferrals)

    // Inicialmente, mostrar apenas crianças encaminhadas
    setFilteredChildren(childrenWithReferrals.map((item) => item))
  }, [userId])

  useEffect(() => {
    // Filtrar com base na aba ativa e no termo de busca
    if (activeTab === "referred") {
      const filtered = referredChildren.filter(
        ({ child }) =>
          child.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          child.familyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          child.school?.toLowerCase().includes(searchTerm.toLowerCase()),
      )
      setFilteredChildren(filtered)
    } else {
      const filtered = allChildren
        .filter(
          (child) =>
            child.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            child.familyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            child.school?.toLowerCase().includes(searchTerm.toLowerCase()),
        )
        .map((child) => {
          const referral = mockReferrals.find(
            (ref) =>
              ref.childId === child.id &&
              ref.referredTo === userId &&
              ["pending", "accepted", "in_progress"].includes(ref.status),
          )
          return { child, referral }
        })
      setFilteredChildren(filtered)
    }
  }, [searchTerm, activeTab, referredChildren, allChildren, userId])

  const calculateAge = (birthDate: Date): number => {
    const today = new Date()
    const birth = new Date(birthDate)
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    return age
  }

  const getShiftLabel = (shift?: string): string => {
    const labels = {
      morning: "Manhã",
      afternoon: "Tarde",
      fulltime: "Integral",
    }
    return shift ? labels[shift as keyof typeof labels] || shift : ""
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Selecione a Criança/Adolescente</CardTitle>
        <CardDescription>
          Selecione uma criança ou adolescente para registrar um atendimento psicológico
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Tabs
          defaultValue="referred"
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as "referred" | "all")}
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="referred">Encaminhados</TabsTrigger>
            <TabsTrigger value="all">Todos</TabsTrigger>
          </TabsList>

          <TabsContent value="referred" className="mt-4">
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 mb-4">
              <div className="flex items-start gap-3">
                <Brain className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <h3 className="text-sm font-medium text-yellow-800">Crianças/Adolescentes Encaminhados</h3>
                  <p className="text-sm text-yellow-700 mt-1">
                    Estas são as crianças e adolescentes que foram encaminhados para atendimento psicológico com você.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="all" className="mt-4">
            <div className="bg-blue-50 border border-blue-200 rounded-md p-4 mb-4">
              <div className="flex items-start gap-3">
                <Brain className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="text-sm font-medium text-blue-800">Todas as Crianças/Adolescentes</h3>
                  <p className="text-sm text-blue-700 mt-1">
                    Visualizando todas as crianças e adolescentes cadastrados no sistema. As crianças com encaminhamento
                    ativo são destacadas.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            type="text"
            placeholder="Buscar por nome, família ou escola..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="space-y-2 max-h-96 overflow-y-auto">
          {filteredChildren.length > 0 ? (
            filteredChildren.map(({ child, referral }) => (
              <div
                key={child.id}
                className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => onChildSelect(child.id, child.familyId, referral?.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-full ${referral ? "bg-purple-100" : "bg-gray-100"}`}>
                      <User className={`h-5 w-5 ${referral ? "text-purple-600" : "text-gray-600"}`} />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{child.name}</h3>
                      <p className="text-sm text-gray-600">{child.familyName}</p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-xs text-gray-500">{calculateAge(child.birthDate)} anos</span>
                        {child.school && (
                          <>
                            <span className="text-xs text-gray-500">{child.school}</span>
                            <span className="text-xs text-gray-500">{child.grade}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    {child.shift && (
                      <Badge variant="outline" className="text-xs">
                        {getShiftLabel(child.shift)}
                      </Badge>
                    )}
                    {referral && (
                      <Badge variant="outline" className={`text-xs ${REFERRAL_STATUS_COLORS[referral.status]}`}>
                        {REFERRAL_STATUS_LABELS[referral.status]}
                      </Badge>
                    )}
                  </div>
                </div>
                {referral && (
                  <div className="mt-2 p-2 bg-gray-50 rounded text-sm text-gray-700">
                    <p className="font-medium">Motivo do encaminhamento:</p>
                    <p className="line-clamp-2">{referral.reason}</p>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <User className="h-12 w-12 mx-auto text-gray-300 mb-2" />
              <p className="text-gray-500">Nenhuma criança ou adolescente encontrado</p>
              {activeTab === "referred" && (
                <p className="text-gray-400 text-sm mt-1">Não há encaminhamentos ativos para você no momento</p>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
