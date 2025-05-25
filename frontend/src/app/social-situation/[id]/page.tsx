"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SocialSituationForm } from "@/components/social-situation/social-situation-form"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import type { SocialSituation } from "@/types"

// Dados de exemplo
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

export default function EditSocialSituationPage() {
  const [socialSituation, setSocialSituation] = useState<SocialSituation | null>(null)
  const [familyName, setFamilyName] = useState<string>("")
  const [isLoading, setIsLoading] = useState(true)
  const { user } = useAuth()
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()

  const id = params.id as string

  // Verificar se o usuário é assistente social
  useEffect(() => {
    if (user && user.role !== "social_worker") {
      router.push("/dashboard")
    }
  }, [user, router])

  // Carregar dados da situação social
  useEffect(() => {
    const loadSocialSituation = async () => {
      setIsLoading(true)
      try {
        // Simulando carregamento de dados
        await new Promise((resolve) => setTimeout(resolve, 800))

        // Aqui você faria a chamada para a API
        setSocialSituation(mockSocialSituation)
        setFamilyName("Família Oliveira") // Normalmente viria da API
      } catch (error) {
        console.error("Erro ao carregar dados:", error)
        toast({
          title: "Erro ao carregar dados",
          description: "Não foi possível carregar os dados da situação social.",
          variant: "destructive",
        })
      } finally {
        setIsLoading(false)
      }
    }

    if (id) {
      loadSocialSituation()
    }
  }, [id, toast])

  const handleSubmit = (data: Partial<SocialSituation>) => {
    // Aqui você faria a integração com a API
    console.log("Dados atualizados da situação social:", data)

    toast({
      title: "Situação social atualizada",
      description: "Os dados da situação social foram atualizados com sucesso.",
    })

    // Redirecionar para a lista de famílias ou outra página relevante
    router.push("/families")
  }

  if (user?.role !== "social_worker") {
    return null
  }

  if (isLoading) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      </div>
    )
  }

  if (!socialSituation) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="text-center py-12">
          <p className="text-xl text-gray-700">Situação social não encontrada</p>
          <Button className="mt-4" onClick={() => router.push("/social-situation")}>
            Voltar
          </Button>
        </div>
      </div>
    )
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
        <h1 className="text-2xl font-bold text-gray-900">Editar Situação Social</h1>
        <p className="text-gray-600">Atualize os dados da situação social de {familyName}</p>
      </div>

      <SocialSituationForm
        familyId={socialSituation.familyId}
        familyName={familyName}
        initialData={socialSituation}
        onSubmit={handleSubmit}
        isEditing={true}
      />
    </div>
  )
}
