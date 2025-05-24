"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FamilySelector } from "@/components/documents/family-selector"
import { DocumentList } from "@/components/documents/document-list"
import { DocumentUpload } from "@/components/documents/document-upload"
import { useAuth } from "@/contexts/auth-context"
import type { Document } from "@/types"

// Dados de exemplo para membros da família
const mockFamilyMembers = [
  { id: "m1", name: "Maria Oliveira (Responsável)" },
  { id: "m2", name: "João Oliveira" },
  { id: "m3", name: "Pedro Oliveira" },
  { id: "m4", name: "Ana Oliveira" },
]

// Dados de exemplo para documentos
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

type ViewState = "select" | "list" | "upload"

export default function DocumentsPage() {
  const [viewState, setViewState] = useState<ViewState>("select")
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>("")
  const [selectedFamilyName, setSelectedFamilyName] = useState<string>("")
  const [documents, setDocuments] = useState<Document[]>([])
  const [familyMembers, setFamilyMembers] = useState<{ id: string; name: string }[]>([])
  const { user } = useAuth()
  const router = useRouter()

  // Verificar se o usuário tem permissão
  useEffect(() => {
    if (user && user.role !== "social_worker" && user.role !== "psychologist") {
      router.push("/dashboard")
    }
  }, [user, router])

  // Carregar documentos quando uma família é selecionada
  useEffect(() => {
    if (selectedFamilyId) {
      // Simulando carregamento de dados
      const loadDocuments = async () => {
        await new Promise((resolve) => setTimeout(resolve, 500))
        // Filtrar documentos da família selecionada
        setDocuments(mockDocuments.filter((doc) => doc.familyId === selectedFamilyId))
        setFamilyMembers(mockFamilyMembers)
      }

      loadDocuments()
    }
  }, [selectedFamilyId])

  const handleFamilySelect = (familyId: string, familyName: string) => {
    setSelectedFamilyId(familyId)
    setSelectedFamilyName(familyName)
    setViewState("list")
  }

  const handleAddDocument = () => {
    setViewState("upload")
  }

  const handleUploadComplete = (document: Document) => {
    setDocuments([...documents, document])
    setViewState("list")
  }

  const handleUpdateDocument = (updatedDocument: Document) => {
    setDocuments(documents.map((doc) => (doc.id === updatedDocument.id ? updatedDocument : doc)))
  }

  const handleCancelUpload = () => {
    setViewState("list")
  }

  const handleBackNavigation = () => {
    if (viewState === "list") {
      setViewState("select")
      setSelectedFamilyId("")
      setSelectedFamilyName("")
    } else if (viewState === "upload") {
      setViewState("list")
    } else {
      router.back()
    }
  }

  if (user?.role !== "social_worker" && user?.role !== "psychologist") {
    return null
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <Button variant="ghost" size="sm" className="gap-1 text-gray-600" onClick={handleBackNavigation}>
          <ArrowLeft className="h-4 w-4" />
          {viewState === "select" ? "Voltar" : viewState === "list" ? "Selecionar outra família" : "Voltar para lista"}
        </Button>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Documentos</h1>
        <p className="text-gray-600">
          {viewState === "select"
            ? "Selecione uma família para gerenciar documentos"
            : viewState === "list"
              ? `Gerenciando documentos de ${selectedFamilyName}`
              : `Adicionando documento para ${selectedFamilyName}`}
        </p>
      </div>

      {viewState === "select" && <FamilySelector onFamilySelect={handleFamilySelect} />}

      {viewState === "list" && (
        <DocumentList
          documents={documents}
          familyName={selectedFamilyName}
          onAddDocument={handleAddDocument}
          onUpdateDocument={handleUpdateDocument}
          userRole={user.role}
        />
      )}

      {viewState === "upload" && (
        <DocumentUpload
          familyId={selectedFamilyId}
          familyName={selectedFamilyName}
          familyMembers={familyMembers}
          onUploadComplete={handleUploadComplete}
          onCancel={handleCancelUpload}
        />
      )}
    </div>
  )
}
