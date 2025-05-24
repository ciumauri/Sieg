"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FamilySelector } from "@/components/social-situation/family-selector"
import { SocialSituationForm } from "@/components/social-situation/social-situation-form"
import { useAuth } from "@/contexts/auth-context"
import type { SocialSituation } from "@/types"

export default function SocialSituationPage() {
  const [step, setStep] = useState<"select" | "form">("select")
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>("")
  const [selectedFamilyName, setSelectedFamilyName] = useState<string>("")
  const { user } = useAuth()
  const router = useRouter()

  // Verificar se o usuário é assistente social
  useEffect(() => {
    if (user && user.role !== "social_worker") {
      router.push("/dashboard")
    }
  }, [user, router])

  const handleFamilySelect = (familyId: string, familyName: string) => {
    setSelectedFamilyId(familyId)
    setSelectedFamilyName(familyName)
    setStep("form")
  }

  const handleBackToSelection = () => {
    setStep("select")
  }

  const handleSubmit = (data: Partial<SocialSituation>) => {
    // Aqui você faria a integração com a API
    console.log("Dados da situação social:", data)

    // Redirecionar para a lista de famílias ou outra página relevante
    router.push("/families")
  }

  if (user?.role !== "social_worker") {
    return null
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          className="gap-1 text-gray-600"
          onClick={() => (step === "form" ? handleBackToSelection() : router.back())}
        >
          <ArrowLeft className="h-4 w-4" />
          {step === "form" ? "Voltar para seleção" : "Voltar"}
        </Button>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Situação Social</h1>
        <p className="text-gray-600">
          {step === "select"
            ? "Selecione uma família para registrar a situação social"
            : `Registrando situação social para ${selectedFamilyName}`}
        </p>
      </div>

      {step === "select" ? (
        <FamilySelector onFamilySelect={handleFamilySelect} />
      ) : (
        <SocialSituationForm familyId={selectedFamilyId} familyName={selectedFamilyName} onSubmit={handleSubmit} />
      )}
    </div>
  )
}
