"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { FamilySelector } from "@/components/view-registration/family-selector"
import { FamilyDetails } from "@/components/view-registration/family-details"
import { SocialSituationDetails } from "@/components/view-registration/social-situation-details"
import { DocumentsDetails } from "@/components/view-registration/documents-details"
import { NotesDetails } from "@/components/view-registration/notes-details"
import { useAuth } from "@/contexts/auth-context"
import type { Family, SocialSituation, Document, SocialNote, PsychologicalNote } from "@/types"

// Dados de exemplo
const mockFamily: Family = {
  id: "1",
  responsibleName: "Família Oliveira",
  cep: "12345-678",
  address: "Rua das Flores, 123",
  neighborhood: "Centro",
  members: [
    {
      id: "m1",
      name: "Maria Oliveira",
      birthDate: new Date(1980, 5, 15),
      relationship: "responsavel",
      phone: "(11) 98765-4321",
    },
    {
      id: "m2",
      name: "João Oliveira",
      birthDate: new Date(1978, 3, 10),
      relationship: "conjuge",
      phone: "(11) 98765-1234",
    },
    {
      id: "m3",
      name: "Pedro Oliveira",
      birthDate: new Date(2010, 7, 20),
      relationship: "filho",
      isChild: true,
      school: "Escola Municipal São José",
      grade: "5º ano",
      shift: "morning",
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
    },
  ],
  documents: [],
  createdAt: new Date(2023, 1, 10),
}

const mockSocialSituation: SocialSituation = {
  id: "1",
  familyId: "1",
  benefits: ["bolsa-familia", "tarifa-social"],
  housingType: "alugada",
  housingCondition: "regular",
  income: {
    amount: 1200,
    source: ["informal", "beneficios"],
  },
  crasRegistration: true,
  crasRegistrationDate: new Date(2022, 5, 15),
  hasWater: true,
  hasElectricity: true,
  hasSewage: false,
  hasGarbage: true,
  familyComposition: "Família composta por mãe, pai e dois filhos menores de idade.",
  vulnerabilities: ["desemprego", "saude-mental"],
  observations: "Família em situação de vulnerabilidade devido ao desemprego do pai.",
  createdAt: new Date(2023, 1, 10),
  createdBy: "Maria Silva",
}

const mockDocuments: Document[] = [
  {
    id: "1",
    familyId: "1",
    type: "rg",
    category: "identification",
    fileName: "rg-maria-oliveira.pdf",
    fileSize: 1024 * 1024 * 2.5, // 2.5 MB
    fileType: "application/pdf",
    status: "approved",
    uploadedAt: new Date(2023, 5, 15),
    uploadedBy: "Maria Silva",
    reviewedBy: "João Santos",
    updatedAt: new Date(2023, 5, 16),
  },
  {
    id: "2",
    familyId: "1",
    type: "cpf",
    category: "identification",
    fileName: "cpf-maria-oliveira.jpg",
    fileSize: 1024 * 512, // 512 KB
    fileType: "image/jpeg",
    status: "approved",
    uploadedAt: new Date(2023, 5, 15),
    uploadedBy: "Maria Silva",
    reviewedBy: "João Santos",
    updatedAt: new Date(2023, 5, 16),
  },
  {
    id: "3",
    familyId: "1",
    type: "comprovante-endereco",
    category: "residence",
    fileName: "conta-luz-oliveira.pdf",
    fileSize: 1024 * 1024 * 1.2, // 1.2 MB
    fileType: "application/pdf",
    status: "pending",
    uploadedAt: new Date(2023, 6, 10),
    uploadedBy: "Maria Silva",
  },
  {
    id: "4",
    familyId: "1",
    memberId: "m3",
    type: "declaracao-escolar",
    category: "education",
    fileName: "declaracao-escola-pedro.pdf",
    fileSize: 1024 * 1024 * 0.8, // 0.8 MB
    fileType: "application/pdf",
    status: "rejected",
    comments: "Documento ilegível. Por favor, envie uma versão mais clara.",
    uploadedAt: new Date(2023, 6, 20),
    uploadedBy: "Maria Silva",
    reviewedBy: "João Santos",
    updatedAt: new Date(2023, 6, 21),
  },
  {
    id: "5",
    familyId: "1",
    memberId: "m4",
    type: "laudo-medico",
    category: "health",
    fileName: "laudo-ana-oliveira.pdf",
    fileSize: 1024 * 1024 * 3.1, // 3.1 MB
    fileType: "application/pdf",
    status: "approved",
    uploadedAt: new Date(2023, 7, 5),
    uploadedBy: "Maria Silva",
    reviewedBy: "João Santos",
    updatedAt: new Date(2023, 7, 6),
  },
]

const mockSocialNotes: SocialNote[] = [
  {
    id: "1",
    familyId: "1",
    type: "home_visit",
    title: "Visita domiciliar - Acompanhamento escolar",
    content:
      "Realizamos visita domiciliar para acompanhar a situação escolar das crianças da família.\n\n**Observações:**\n- As crianças estão frequentando regularmente a escola\n- Pedro apresentou melhora significativa nas notas\n- Ana continua com dificuldades em matemática\n\n**Situação da moradia:**\n> A casa encontra-se em boas condições de higiene e organização",
    participants: ["Maria Oliveira", "João Oliveira", "Pedro Oliveira", "Ana Oliveira"],
    referrals: [
      {
        service: "Escola",
        reason: "Solicitar reforço escolar para Ana",
        date: new Date(2023, 5, 16),
      },
    ],
    nextSteps: "Agendar reunião com a coordenação pedagógica da escola para discutir estratégias de apoio para Ana.",
    author: "user-1",
    authorName: "Maria Silva",
    createdAt: new Date(2023, 5, 15),
  },
  {
    id: "2",
    familyId: "1",
    type: "office_meeting",
    title: "Atendimento para renovação de benefícios",
    content:
      "A responsável compareceu à sede para atualização cadastral e renovação de benefícios sociais.\n\n**Documentos apresentados:**\n- RG e CPF atualizados\n- Comprovante de residência\n- Declaração escolar das crianças\n\n**Benefícios renovados:**\n- Bolsa Família\n- Tarifa Social de Energia",
    participants: ["Maria Oliveira"],
    referrals: [
      {
        service: "CRAS - Centro de Referência de Assistência Social",
        reason: "Atualização do CadÚnico",
        date: new Date(2023, 6, 20),
      },
    ],
    nextSteps: "Acompanhar o processamento da renovação dos benefícios junto ao CRAS.",
    author: "user-1",
    authorName: "Maria Silva",
    createdAt: new Date(2023, 6, 20),
  },
]

const mockPsychologicalNotes: PsychologicalNote[] = [
  {
    id: "1",
    childId: "m3",
    content:
      "Pedro demonstrou bom desenvolvimento cognitivo durante a sessão. Apresenta facilidade em atividades lógicas e de raciocínio espacial. Continua com dificuldades de concentração em tarefas prolongadas, mas houve melhora em relação à sessão anterior.",
    author: "João Santos",
    createdAt: new Date(2023, 5, 20),
  },
  {
    id: "2",
    childId: "m4",
    content:
      "Ana apresenta sinais de ansiedade relacionados ao ambiente escolar. Relatou episódios de bullying que estão afetando sua autoestima e desempenho acadêmico. Recomendo acompanhamento semanal e contato com a escola para intervenção.",
    author: "João Santos",
    createdAt: new Date(2023, 6, 5),
  },
]

type ViewState = "select" | "view"

export default function ViewRegistrationPage() {
  const [viewState, setViewState] = useState<ViewState>("select")
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>("")
  const [family, setFamily] = useState<Family | null>(null)
  const [socialSituation, setSocialSituation] = useState<SocialSituation | null>(null)
  const [documents, setDocuments] = useState<Document[]>([])
  const [socialNotes, setSocialNotes] = useState<SocialNote[]>([])
  const [psychologicalNotes, setPsychologicalNotes] = useState<PsychologicalNote[]>([])
  const [activeTab, setActiveTab] = useState("family")
  const [isLoading, setIsLoading] = useState(false)
  const { user } = useAuth()
  const router = useRouter()

  const handleFamilySelect = (familyId: string) => {
    setSelectedFamilyId(familyId)
    setIsLoading(true)

    // Simulando carregamento de dados
    setTimeout(() => {
      setFamily(mockFamily)
      setSocialSituation(mockSocialSituation)
      setDocuments(mockDocuments)
      setSocialNotes(mockSocialNotes)
      setPsychologicalNotes(mockPsychologicalNotes)
      setIsLoading(false)
      setViewState("view")
    }, 1000)
  }

  const handleBackNavigation = () => {
    if (viewState === "view") {
      setViewState("select")
      setSelectedFamilyId("")
      setFamily(null)
      setSocialSituation(null)
      setDocuments([])
      setSocialNotes([])
      setPsychologicalNotes([])
    } else {
      router.back()
    }
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <Button variant="ghost" size="sm" className="gap-1 text-gray-600" onClick={handleBackNavigation}>
          <ArrowLeft className="h-4 w-4" />
          {viewState === "select" ? "Voltar" : "Selecionar outra família"}
        </Button>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Visualizar Cadastro</h1>
        <p className="text-gray-600">
          {viewState === "select"
            ? "Selecione uma família para visualizar o cadastro completo"
            : `Visualizando cadastro de ${family?.responsibleName}`}
        </p>
      </div>

      {viewState === "select" && <FamilySelector onFamilySelect={handleFamilySelect} />}

      {viewState === "view" && (
        <>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
          ) : (
            <Tabs defaultValue="family" value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full mb-6">
                <TabsTrigger value="family">Dados da Família</TabsTrigger>
                <TabsTrigger value="social">Situação Social</TabsTrigger>
                <TabsTrigger value="documents">Documentos</TabsTrigger>
                <TabsTrigger value="notes">Atendimentos</TabsTrigger>
              </TabsList>

              <TabsContent value="family">{family && <FamilyDetails family={family} />}</TabsContent>

              <TabsContent value="social">
                {socialSituation ? (
                  <SocialSituationDetails socialSituation={socialSituation} />
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <p className="text-gray-500">Nenhuma informação de situação social registrada para esta família.</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="documents">
                {family && <DocumentsDetails documents={documents} familyMembers={family.members} />}
              </TabsContent>

              <TabsContent value="notes">
                {family && (
                  <NotesDetails
                    socialNotes={socialNotes}
                    psychologicalNotes={psychologicalNotes}
                    familyMembers={family.members}
                  />
                )}
              </TabsContent>
            </Tabs>
          )}
        </>
      )}
    </div>
  )
}
