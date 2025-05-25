"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FamilyStepper } from "@/components/families/family-stepper"
import { Step1Responsible } from "@/components/families/step-1-responsible"
import { Step2Members } from "@/components/families/step-2-members"
import { Step3Social } from "@/components/families/step-3-social"
import { Step4Documents } from "@/components/families/step-4-documents"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import type { FormData } from "@/types"

const STEPS = ["Responsável", "Membros", "Situação Social", "Documentos"]

export default function NewFamilyPage() {
  const [currentStep, setCurrentStep] = useState<number>(0)
  const [formData, setFormData] = useState<FormData>({
    responsible: {
      name: "",
      cpf: "",
      phone: "",
      address: "",
    },
    family: {
      familyName: "",
      cep: "",
      address: "",
      neighborhood: "",
      members: [],
    },
    socialSituation: {
      benefits: [],
      housingType: "",
      observations: "",
      crasRegistration: false,
      hasWater: false,
      hasElectricity: false,
      hasSewage: false,
      hasGarbage: false,
      housingCondition: "regular",
      income: { amount: 0, source: [] },
      vulnerabilities: [],
    },
    documents: {
      documents: [],
    },
  })

  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  // Redireciona se não for assistente social
  useEffect(() => {
    if (user && user.role !== "social_worker") {
      router.push("/dashboard")
    }
  }, [user, router])

  const handleDataChange = <K extends keyof FormData>(key: K, data: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: data }))
  }

  const handleNext = () => setCurrentStep((prev) => prev + 1)

  const handlePrevious = () => setCurrentStep((prev) => prev - 1)

  const handleSubmit = () => {
    console.log("Dados do cadastro:", formData)

    toast({
      title: "Família cadastrada com sucesso!",
      description: `A família ${formData.family.familyName} foi cadastrada com sucesso.`,
    })

    router.push("/families")
  }

  if (user?.role !== "social_worker") return null

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <Button variant="ghost" size="sm" className="gap-1 text-gray-600" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Button>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Cadastro de Família</h1>
        <p className="text-gray-600">Preencha os dados para cadastrar uma nova família no sistema.</p>
      </div>

      <FamilyStepper steps={STEPS} currentStep={currentStep} />

      {currentStep === 0 && (
        <Step1Responsible
          data={formData.responsible}
          onDataChange={(data) => handleDataChange("responsible", data)}
          onNext={handleNext}
        />
      )}

      {currentStep === 1 && (
        <Step2Members
          data={formData.family}
          onDataChange={(data) => handleDataChange("family", data)}
          onNext={handleNext}
          onPrevious={handlePrevious}
        />
      )}

      {currentStep === 2 && (
        <Step3Social
          data={formData.socialSituation}
          onDataChange={(data) => handleDataChange("socialSituation", data)}
          onNext={handleNext}
          onPrevious={handlePrevious}
        />
      )}

      {currentStep === 3 && (
        <Step4Documents
          data={formData.documents}
          onDataChange={(data) => handleDataChange("documents", data)}
          onSubmit={handleSubmit}
          onPrevious={handlePrevious}
        />
      )}
    </div>
  )
}
