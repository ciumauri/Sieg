"use client"

import type React from "react"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Baby, Plus, X } from "lucide-react"
import type { FamilyMember } from "@/types"

interface ChildFormProps {
  onSubmit: (data: Partial<FamilyMember>) => void
  families: { id: string; name: string }[]
}

export function ChildForm({ onSubmit, families }: ChildFormProps) {
  const [formData, setFormData] = useState<Partial<FamilyMember>>({
    name: "",
    birthDate: undefined,
    relationship: "filho",
    school: "",
    grade: "",
    shift: undefined,
    clinicalFactors: [],
    medications: [],
    allergies: [],
    specialNeeds: "",
    hobbies: [],
    familyId: "",
    isChild: true,
    observations: "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [currentClinicalFactor, setCurrentClinicalFactor] = useState("")
  const [currentMedication, setCurrentMedication] = useState("")
  const [currentAllergy, setCurrentAllergy] = useState("")
  const [currentHobby, setCurrentHobby] = useState("")

  const { toast } = useToast()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target
    // Convertendo a string de data para um objeto Date
    setFormData({ ...formData, birthDate: value ? new Date(value) : undefined })
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value })
  }

  const addClinicalFactor = () => {
    if (currentClinicalFactor.trim()) {
      setFormData({
        ...formData,
        clinicalFactors: [...(formData.clinicalFactors || []), currentClinicalFactor.trim()],
      })
      setCurrentClinicalFactor("")
    }
  }

  const removeClinicalFactor = (factor: string) => {
    setFormData({
      ...formData,
      clinicalFactors: (formData.clinicalFactors || []).filter((item) => item !== factor),
    })
  }

  const addMedication = () => {
    if (currentMedication.trim()) {
      setFormData({
        ...formData,
        medications: [...(formData.medications || []), currentMedication.trim()],
      })
      setCurrentMedication("")
    }
  }

  const removeMedication = (medication: string) => {
    setFormData({
      ...formData,
      medications: (formData.medications || []).filter((item) => item !== medication),
    })
  }

  const addAllergy = () => {
    if (currentAllergy.trim()) {
      setFormData({
        ...formData,
        allergies: [...(formData.allergies || []), currentAllergy.trim()],
      })
      setCurrentAllergy("")
    }
  }

  const removeAllergy = (allergy: string) => {
    setFormData({
      ...formData,
      allergies: (formData.allergies || []).filter((item) => item !== allergy),
    })
  }

  const addHobby = () => {
    if (currentHobby.trim()) {
      setFormData({
        ...formData,
        hobbies: [...(formData.hobbies || []), currentHobby.trim()],
      })
      setCurrentHobby("")
    }
  }

  const removeHobby = (hobby: string) => {
    setFormData({
      ...formData,
      hobbies: (formData.hobbies || []).filter((item) => item !== hobby),
    })
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name?.trim()) {
      newErrors.name = "Nome é obrigatório"
    }

    if (!formData.birthDate) {
      newErrors.birthDate = "Data de nascimento é obrigatória"
    } else {
      const today = new Date()
      const birthDate = new Date(formData.birthDate)
      const age = today.getFullYear() - birthDate.getFullYear()

      // Verificar se a criança tem menos de 18 anos
      if (
        age > 18 ||
        (age === 18 && today.getMonth() >= birthDate.getMonth() && today.getDate() >= birthDate.getDate())
      ) {
        newErrors.birthDate = "A criança deve ter menos de 18 anos"
      }
    }

    if (!formData.familyId) {
      newErrors.familyId = "Família é obrigatória"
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

      // Gerar um ID único para a criança
      const childData = {
        ...formData,
        id: Date.now().toString(),
      }

      onSubmit(childData)

      toast({
        title: "Criança cadastrada com sucesso!",
        description: `${formData.name} foi adicionado(a) ao sistema.`,
      })

      // Limpar o formulário
      setFormData({
        name: "",
        birthDate: undefined,
        relationship: "filho",
        school: "",
        grade: "",
        shift: undefined,
        clinicalFactors: [],
        medications: [],
        allergies: [],
        specialNeeds: "",
        hobbies: [],
        familyId: "",
        isChild: true,
        observations: "",
      })
    } catch (error) {
      console.log(error)
      toast({
        title: "Erro ao cadastrar criança",
        description: "Ocorreu um erro ao tentar cadastrar a criança. Tente novamente.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const calculateAge = (birthDate: Date | undefined) => {
    if (!birthDate) return ""

    const today = new Date()
    const birth = new Date(birthDate)
    let age = today.getFullYear() - birth.getFullYear()

    // Ajustar a idade se ainda não fez aniversário este ano
    if (
      today.getMonth() < birth.getMonth() ||
      (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())
    ) {
      age--
    }

    return `${age} anos`
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-100 rounded-full">
            <Baby className="h-5 w-5 text-indigo-600" />
          </div>
          <div>
            <CardTitle>Cadastro de Criança/Adolescente</CardTitle>
            <CardDescription>Preencha os dados para cadastrar uma criança no sistema</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Dados Pessoais */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">1. Dados Pessoais</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nome completo</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Digite o nome completo"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="birthDate">Data de Nascimento</Label>
                <Input
                  id="birthDate"
                  name="birthDate"
                  type="date"
                  value={formData.birthDate ? new Date(formData.birthDate).toISOString().split("T")[0] : ""}
                  onChange={handleDateChange}
                  className={errors.birthDate ? "border-red-500" : ""}
                />
                {errors.birthDate && <p className="text-red-500 text-xs">{errors.birthDate}</p>}
                {formData.birthDate && (
                  <p className="text-xs text-gray-500">Idade: {calculateAge(formData.birthDate)}</p>
                )}
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <Label htmlFor="familyId">Família</Label>
              <Select value={formData.familyId} onValueChange={(value) => handleSelectChange("familyId", value)}>
                <SelectTrigger id="familyId" className={errors.familyId ? "border-red-500" : ""}>
                  <SelectValue placeholder="Selecione a família" />
                </SelectTrigger>
                <SelectContent>
                  {families.map((family) => (
                    <SelectItem key={family.id} value={family.id}>
                      {family.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.familyId && <p className="text-red-500 text-xs">{errors.familyId}</p>}
            </div>
          </div>

          {/* Dados Escolares */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">2. Dados Escolares</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="school">Escola</Label>
                <Input
                  id="school"
                  name="school"
                  placeholder="Nome da escola"
                  value={formData.school || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="grade">Série/Ano</Label>
                <Input
                  id="grade"
                  name="grade"
                  placeholder="Ex: 5º ano"
                  value={formData.grade || ""}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <Label htmlFor="shift">Turno</Label>
              <Select
                value={formData.shift}
                onValueChange={(value) => handleSelectChange("shift", value as "morning" | "afternoon" | "fulltime")}
              >
                <SelectTrigger id="shift">
                  <SelectValue placeholder="Selecione o turno" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="morning">Manhã</SelectItem>
                  <SelectItem value="afternoon">Tarde</SelectItem>
                  <SelectItem value="fulltime">Integral</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Dados de Saúde */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">3. Dados de Saúde</h3>

            {/* Fatores Clínicos */}
            <div className="space-y-2 mb-4">
              <Label>Fatores Clínicos</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Ex: TDAH, Autismo, etc."
                  value={currentClinicalFactor}
                  onChange={(e) => setCurrentClinicalFactor(e.target.value)}
                />
                <Button type="button" onClick={addClinicalFactor} className="shrink-0">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {formData.clinicalFactors && formData.clinicalFactors.length > 0 ? (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.clinicalFactors.map((factor, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-1 bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md text-sm"
                    >
                      <span>{factor}</span>
                      <button
                        type="button"
                        onClick={() => removeClinicalFactor(factor)}
                        className="text-indigo-500 hover:text-indigo-700"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            {/* Medicações */}
            <div className="space-y-2 mb-4">
              <Label>Medicações</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Ex: Ritalina, Fluoxetina, etc."
                  value={currentMedication}
                  onChange={(e) => setCurrentMedication(e.target.value)}
                />
                <Button type="button" onClick={addMedication} className="shrink-0">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {formData.medications && formData.medications.length > 0 ? (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.medications.map((medication, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-1 rounded-md text-sm"
                    >
                      <span>{medication}</span>
                      <button
                        type="button"
                        onClick={() => removeMedication(medication)}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            {/* Alergias */}
            <div className="space-y-2 mb-4">
              <Label>Alergias</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Ex: Lactose, Glúten, etc."
                  value={currentAllergy}
                  onChange={(e) => setCurrentAllergy(e.target.value)}
                />
                <Button type="button" onClick={addAllergy} className="shrink-0">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {formData.allergies && formData.allergies.length > 0 ? (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.allergies.map((allergy, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-1 bg-red-50 text-red-700 px-2 py-1 rounded-md text-sm"
                    >
                      <span>{allergy}</span>
                      <button
                        type="button"
                        onClick={() => removeAllergy(allergy)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            {/* Necessidades Especiais */}
            <div className="space-y-2">
              <Label htmlFor="specialNeeds">Necessidades Especiais</Label>
              <Textarea
                id="specialNeeds"
                name="specialNeeds"
                placeholder="Descreva necessidades especiais, se houver..."
                value={formData.specialNeeds || ""}
                onChange={handleChange}
                rows={3}
              />
            </div>
          </div>

          {/* Informações Adicionais */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">4. Informações Adicionais</h3>

            {/* Hobbies e Interesses */}
            <div className="space-y-2 mb-4">
              <Label>Hobbies e Interesses</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Ex: Futebol, Desenho, etc."
                  value={currentHobby}
                  onChange={(e) => setCurrentHobby(e.target.value)}
                />
                <Button type="button" onClick={addHobby} className="shrink-0">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {formData.hobbies && formData.hobbies.length > 0 ? (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.hobbies.map((hobby, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded-md text-sm"
                    >
                      <span>{hobby}</span>
                      <button
                        type="button"
                        onClick={() => removeHobby(hobby)}
                        className="text-green-500 hover:text-green-700"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            {/* Observações */}
            <div className="space-y-2">
              <Label htmlFor="observations">Observações</Label>
              <Textarea
                id="observations"
                name="observations"
                placeholder="Observações adicionais sobre a criança..."
                value={formData.observations || ""}
                onChange={handleChange}
                rows={4}
              />
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Cadastrando..." : "Cadastrar Criança"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
