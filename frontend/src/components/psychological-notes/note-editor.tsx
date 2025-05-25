"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Save, Brain } from "lucide-react"
import type { PsychologicalNote } from "@/types"

interface NoteEditorProps {
  childId: string
  childName: string
  familyName: string
  onSave: (note: Omit<PsychologicalNote, "id" | "createdAt">) => void
  onCancel: () => void
  initialData?: Partial<PsychologicalNote>
}

export function NoteEditor({ childId, childName, familyName, onSave, onCancel, initialData }: NoteEditorProps) {
  const [content, setContent] = useState(initialData?.content || "")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value)
    if (error && e.target.value.length >= 50) {
      setError(null)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validação
    if (content.trim().length < 50) {
      setError("O conteúdo do atendimento deve ter pelo menos 50 caracteres")
      return
    }

    setIsSubmitting(true)

    try {
      // Simulando salvamento
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const noteData: Omit<PsychologicalNote, "id" | "createdAt"> = {
        childId,
        content: content.trim(),
        author: "Dr. João Santos", // Normalmente seria o nome do usuário logado
      }

      onSave(noteData)

      toast({
        title: "Atendimento registrado",
        description: `O atendimento de ${childName} foi registrado com sucesso.`,
      })
    } catch (error) {
      console.error("Erro ao salvar atendimento:", error)
      toast({
        title: "Erro ao salvar",
        description: "Ocorreu um erro ao tentar salvar o atendimento. Tente novamente.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Registro de Atendimento Psicológico</CardTitle>
        <CardDescription>
          Registrando atendimento para {childName} da {familyName}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-purple-50 border border-purple-200 rounded-md p-4 mb-4">
            <div className="flex items-start gap-3">
              <Brain className="h-5 w-5 text-purple-600 mt-0.5" />
              <div>
                <h3 className="text-sm font-medium text-purple-800">Informações Confidenciais</h3>
                <p className="text-sm text-purple-700 mt-1">
                  Lembre-se que as informações registradas aqui são confidenciais e devem seguir os princípios éticos da
                  psicologia. Registre apenas informações relevantes para o acompanhamento terapêutico.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Textarea
              placeholder="Descreva detalhadamente o atendimento realizado, observações clínicas, técnicas utilizadas, evolução do caso, etc."
              value={content}
              onChange={handleContentChange}
              rows={15}
              className={error ? "border-red-500" : ""}
            />
            {error && <p className="text-red-500 text-xs">{error}</p>}
            <p className="text-xs text-gray-500">
              Mínimo de 50 caracteres. Seja objetivo e claro, focando nos aspectos relevantes do atendimento.
            </p>
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              <Save className="h-4 w-4 mr-2" />
              {isSubmitting ? "Salvando..." : "Salvar Atendimento"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
