"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Heart, Plus, X } from "lucide-react"
import type { SocialSituation } from "@/types"

interface SocialSituationFormProps {
  familyId: string
  familyName: string
  initialData?: Partial<SocialSituation>
  onSubmit: (data: Partial<SocialSituation>) => void
  isEditing?: boolean
}

const BENEFITS = [
  { id: "bolsa-familia", label: "Bolsa Família" },
  { id: "bpc", label: "BPC (Benefício de Prestação Continuada)" },
  { id: "auxilio-brasil", label: "Auxílio Brasil" },
  { id: "auxilio-emergencial", label: "Auxílio Emergencial" },
  { id: "tarifa-social", label: "Tarifa Social de Energia Elétrica" },
  { id: "peti", label: "PETI (Programa de Erradicação do Trabalho Infantil)" },
  { id: "outros", label: "Outros benefícios" },
]

const HOUSING_TYPES = [
  { value: "propria", label: "Casa Própria" },
  { value: "alugada", label: "Casa Alugada" },
  { value: "cedida", label: "Casa Cedida" },
  { value: "ocupacao", label: "Ocupação" },
  { value: "situacao-rua", label: "Situação de Rua" },
  { value: "abrigo", label: "Abrigo/Instituição" },
]

const INCOME_SOURCES = [
  { id: "formal", label: "Trabalho Formal" },
  { id: "informal", label: "Trabalho Informal" },
  { id: "aposentadoria", label: "Aposentadoria" },
  { id: "pensao", label: "Pensão" },
  { id: "beneficios", label: "Benefícios Sociais" },
  { id: "outros", label: "Outros" },
]

const VULNERABILITIES = [
  { id: "pobreza", label: "Pobreza Extrema" },
  { id: "violencia", label: "Violência Doméstica" },
  { id: "drogas", label: "Uso de Drogas" },
  { id: "alcoolismo", label: "Alcoolismo" },
  { id: "desemprego", label: "Desemprego" },
  { id: "saude-mental", label: "Problemas de Saúde Mental" },
  { id: "deficiencia", label: "Pessoa com Deficiência" },
  { id: "idoso", label: "Idoso Dependente" },
]

export function SocialSituationForm({
  familyId,
  familyName,
  initialData,
  onSubmit,
  isEditing = false,
}: SocialSituationFormProps) {
  const [formData, setFormData] = useState<Partial<SocialSituation>>(
    initialData || {
      familyId,
      benefits: [],
      housingType: "",
      housingCondition: undefined,
      income: {
        amount: 0,
        source: [],
      },
      crasRegistration: false,
      crasRegistrationDate: undefined,
      hasWater: true,
      hasElectricity: true,
      hasSewage: false,
      hasGarbage: true,
      familyComposition: "",
      vulnerabilities: [],
      observations: "",
      createdAt: new Date(),
      createdBy: "",
    },
  )

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [currentVulnerability, setCurrentVulnerability] = useState("")

  const { toast } = useToast()

  // Atualizar o estado local quando os dados iniciais mudarem
  useEffect(() => {
    if (initialData) {
      setFormData(initialData)
    }
  }, [initialData])

  const handleBenefitChange = (benefitId: string, checked: boolean) => {
    if (checked) {
      setFormData({
        ...formData,
        benefits: [...(formData.benefits || []), benefitId],
      })
    } else {
      setFormData({
        ...formData,
        benefits: (formData.benefits || []).filter((id) => id !== benefitId),
      })
    }
  }

  const handleIncomeSourceChange = (sourceId: string, checked: boolean) => {
    const currentSources = formData.income?.source || []

    if (checked) {
      setFormData({
        ...formData,
        income: {
          ...(formData.income || { amount: 0 }),
          source: [...currentSources, sourceId],
        },
      })
    } else {
      setFormData({
        ...formData,
        income: {
          ...(formData.income || { amount: 0 }),
          source: currentSources.filter((id) => id !== sourceId),
        },
      })
    }
  }

  const handleIncomeAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseFloat(e.target.value) || 0

    setFormData({
      ...formData,
      income: {
        ...(formData.income || { source: [] }),
        amount: value,
      },
    })
  }

  const handleHousingTypeChange = (value: string) => {
    setFormData({
      ...formData,
      housingType: value,
    })
  }

  const handleHousingConditionChange = (value: "good" | "regular" | "poor") => {
    setFormData({
      ...formData,
      housingCondition: value,
    })
  }

  const handleCheckboxChange = (field: keyof SocialSituation, checked: boolean) => {
    setFormData({
      ...formData,
      [field]: checked,
    })
  }

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    // Convertendo a string de data para um objeto Date
    setFormData({
      ...formData,
      [name]: value ? new Date(value) : undefined,
    })
  }

  const addVulnerability = () => {
    if (currentVulnerability.trim()) {
      setFormData({
        ...formData,
        vulnerabilities: [...(formData.vulnerabilities || []), currentVulnerability.trim()],
      })
      setCurrentVulnerability("")
    }
  }

  const removeVulnerability = (vulnerability: string) => {
    setFormData({
      ...formData,
      vulnerabilities: (formData.vulnerabilities || []).filter((item) => item !== vulnerability),
    })
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.housingType) {
      newErrors.housingType = "Selecione o tipo de moradia"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)

    try {
      // Simulando uma chamada de API
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Adicionar ID e timestamps se for um novo registro
      const submissionData = {
        ...formData,
        id: formData.id || Date.now().toString(),
        createdAt: formData.createdAt || new Date(),
        updatedAt: isEditing ? new Date() : undefined,
      }

      onSubmit(submissionData)

      toast({
        title: isEditing ? "Situação social atualizada" : "Situação social registrada",
        description: `Os dados da situação social da ${familyName} foram ${
          isEditing ? "atualizados" : "registrados"
        } com sucesso.`,
      })
    } catch (error) {
      console.error("Erro ao salvar situação social:", error)
      toast({
        title: "Erro ao salvar",
        description: "Ocorreu um erro ao tentar salvar os dados. Tente novamente.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const formatCurrency = (value: number) => {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    })
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="p-2 bg-pink-100 rounded-full">
            <Heart className="h-5 w-5 text-pink-600" />
          </div>
          <div>
            <CardTitle>{isEditing ? "Editar Situação Social" : "Registrar Situação Social"}</CardTitle>
            <CardDescription>
              {isEditing
                ? `Atualize os dados da situação social da ${familyName}`
                : `Preencha os dados da situação social da ${familyName}`}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Benefícios Sociais */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">1. Benefícios Sociais</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {BENEFITS.map((benefit) => (
                <div key={benefit.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={benefit.id}
                    checked={(formData.benefits || []).includes(benefit.id)}
                    onCheckedChange={(checked) => handleBenefitChange(benefit.id, checked === true)}
                  />
                  <Label htmlFor={benefit.id} className="text-sm">
                    {benefit.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Renda Familiar */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">2. Renda Familiar</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="incomeAmount">Valor da Renda Familiar Mensal</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">R$</span>
                  <Input
                    id="incomeAmount"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0,00"
                    className="pl-10"
                    value={formData.income?.amount || ""}
                    onChange={handleIncomeAmountChange}
                  />
                </div>
                {formData.income?.amount ? (
                  <p className="text-xs text-gray-500">Valor: {formatCurrency(formData.income.amount || 0)}</p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label>Fontes de Renda</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {INCOME_SOURCES.map((source) => (
                    <div key={source.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`income-${source.id}`}
                        checked={(formData.income?.source || []).includes(source.id)}
                        onCheckedChange={(checked) => handleIncomeSourceChange(source.id, checked === true)}
                      />
                      <Label htmlFor={`income-${source.id}`} className="text-sm">
                        {source.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Moradia */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">3. Moradia</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="housingType">Tipo de Moradia</Label>
                <Select value={formData.housingType} onValueChange={handleHousingTypeChange}>
                  <SelectTrigger id="housingType" className={errors.housingType ? "border-red-500" : ""}>
                    <SelectValue placeholder="Selecione o tipo de moradia" />
                  </SelectTrigger>
                  <SelectContent>
                    {HOUSING_TYPES.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.housingType && <p className="text-red-500 text-xs">{errors.housingType}</p>}
              </div>

              <div className="space-y-2">
                <Label>Condição da Moradia</Label>
                <RadioGroup
                  value={formData.housingCondition}
                  onValueChange={(value) => handleHousingConditionChange(value as "good" | "regular" | "poor")}
                  className="flex space-x-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="good" id="housing-good" />
                    <Label htmlFor="housing-good" className="text-sm">
                      Boa
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="regular" id="housing-regular" />
                    <Label htmlFor="housing-regular" className="text-sm">
                      Regular
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="poor" id="housing-poor" />
                    <Label htmlFor="housing-poor" className="text-sm">
                      Precária
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label>Infraestrutura Básica</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="hasWater"
                      checked={formData.hasWater}
                      onCheckedChange={(checked) => handleCheckboxChange("hasWater", checked === true)}
                    />
                    <Label htmlFor="hasWater" className="text-sm">
                      Água Encanada
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="hasElectricity"
                      checked={formData.hasElectricity}
                      onCheckedChange={(checked) => handleCheckboxChange("hasElectricity", checked === true)}
                    />
                    <Label htmlFor="hasElectricity" className="text-sm">
                      Energia Elétrica
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="hasSewage"
                      checked={formData.hasSewage}
                      onCheckedChange={(checked) => handleCheckboxChange("hasSewage", checked === true)}
                    />
                    <Label htmlFor="hasSewage" className="text-sm">
                      Esgoto
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="hasGarbage"
                      checked={formData.hasGarbage}
                      onCheckedChange={(checked) => handleCheckboxChange("hasGarbage", checked === true)}
                    />
                    <Label htmlFor="hasGarbage" className="text-sm">
                      Coleta de Lixo
                    </Label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CRAS */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">4. CRAS</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="crasRegistration"
                  checked={formData.crasRegistration}
                  onCheckedChange={(checked) => handleCheckboxChange("crasRegistration", checked === true)}
                />
                <Label htmlFor="crasRegistration" className="text-sm">
                  Possui inscrição no CRAS (Centro de Referência de Assistência Social)
                </Label>
              </div>

              {formData.crasRegistration && (
                <div className="space-y-2">
                  <Label htmlFor="crasRegistrationDate">Data de Inscrição no CRAS</Label>
                  <Input
                    id="crasRegistrationDate"
                    name="crasRegistrationDate"
                    type="date"
                    value={
                      formData.crasRegistrationDate
                        ? new Date(formData.crasRegistrationDate).toISOString().split("T")[0]
                        : ""
                    }
                    onChange={handleDateChange}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Composição Familiar */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">5. Composição Familiar</h3>
            <div className="space-y-2">
              <Label htmlFor="familyComposition">Descrição da Composição Familiar</Label>
              <Textarea
                id="familyComposition"
                name="familyComposition"
                placeholder="Descreva a composição familiar, relações entre os membros, etc."
                value={formData.familyComposition || ""}
                onChange={handleTextChange}
                rows={3}
              />
            </div>
          </div>

          {/* Vulnerabilidades */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">6. Vulnerabilidades</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {VULNERABILITIES.map((vulnerability) => (
                  <div key={vulnerability.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`vuln-${vulnerability.id}`}
                      checked={(formData.vulnerabilities || []).includes(vulnerability.id)}
                      onCheckedChange={(checked) =>
                        checked === true
                          ? setFormData({
                              ...formData,
                              vulnerabilities: [...(formData.vulnerabilities || []), vulnerability.id],
                            })
                          : setFormData({
                              ...formData,
                              vulnerabilities: (formData.vulnerabilities || []).filter(
                                (item) => item !== vulnerability.id,
                              ),
                            })
                      }
                    />
                    <Label htmlFor={`vuln-${vulnerability.id}`} className="text-sm">
                      {vulnerability.label}
                    </Label>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <Label>Outras Vulnerabilidades</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Adicione outras vulnerabilidades"
                    value={currentVulnerability}
                    onChange={(e) => setCurrentVulnerability(e.target.value)}
                  />
                  <Button type="button" onClick={addVulnerability} className="shrink-0">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                {formData.vulnerabilities && formData.vulnerabilities.length > 0 ? (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.vulnerabilities
                      .filter((v) => !VULNERABILITIES.some((predefined) => predefined.id === v))
                      .map((vulnerability, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-1 bg-red-50 text-red-700 px-2 py-1 rounded-md text-sm"
                        >
                          <span>{vulnerability}</span>
                          <button
                            type="button"
                            onClick={() => removeVulnerability(vulnerability)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {/* Observações */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">7. Observações</h3>
            <div className="space-y-2">
              <Label htmlFor="observations">Observações Adicionais</Label>
              <Textarea
                id="observations"
                name="observations"
                placeholder="Informações adicionais sobre a situação social da família..."
                value={formData.observations || ""}
                onChange={handleTextChange}
                rows={4}
              />
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Salvando..." : isEditing ? "Atualizar Situação Social" : "Registrar Situação Social"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
