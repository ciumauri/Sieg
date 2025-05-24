"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ChildForm } from "@/components/children/child-form"
import { useAuth } from "@/contexts/auth-context"
import type { FamilyMember } from "@/types"

// Dados de exemplo para famílias
const mockFamilies = [
  { id: "1", name: "Família Oliveira" },
  { id: "2", name: "Família Silva" },
  { id: "3", name: "Família Santos" },
  { id: "4", name: "Família Pereira" },
  { id: "5", name: "Família Costa" },
]

export default function NewChildPage() {
  const [families, setFamilies] = useState<{ id: string; name: string }[]>([])
  const { user } = useAuth()
  const router = useRouter()

  // Verificar se o usuário é assistente social
  useEffect(() => {
    if (user && user.role !== "social_worker") {
      router.push("/dashboard")
    }
  }, [user, router])

  // Carregar famílias
  useEffect(() => {
    // Simulando carregamento de dados
    const loadFamilies = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500))
      setFamilies(mockFamilies)
    }

    loadFamilies()
  }, [])

  const handleSubmit = (childData: Partial<FamilyMember>) => {
    // Aqui você faria a integração com a API
    console.log("Dados da criança:", childData)

    // Redirecionar para a lista de famílias ou outra página relevante
    router.push("/families")
  }

  if (user?.role !== "social_worker") {
    return null
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <Button variant="ghost" size="sm" className="gap-1 text-gray-600" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Button>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Cadastro de Criança/Adolescente</h1>
        <p className="text-gray-600">Preencha os dados para cadastrar uma criança no sistema.</p>
      </div>

      <ChildForm onSubmit={handleSubmit} families={families} />
    </div>
  )
}
