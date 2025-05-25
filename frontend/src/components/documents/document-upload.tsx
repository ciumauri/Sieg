"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { FileUp, X, FileIcon } from "lucide-react"
import type { Document } from "@/types"

interface DocumentUploadProps {
  familyId: string
  familyName: string
  familyMembers?: { id: string; name: string }[]
  onUploadComplete: (document: Document) => void
  onCancel: () => void
}

const DOCUMENT_TYPES = [
  { id: "rg", label: "RG (Registro Geral)" },
  { id: "cpf", label: "CPF" },
  { id: "certidao-nascimento", label: "Certidão de Nascimento" },
  { id: "certidao-casamento", label: "Certidão de Casamento" },
  { id: "comprovante-endereco", label: "Comprovante de Endereço" },
  { id: "comprovante-renda", label: "Comprovante de Renda" },
  { id: "carteira-trabalho", label: "Carteira de Trabalho" },
  { id: "declaracao-escolar", label: "Declaração Escolar" },
  { id: "historico-escolar", label: "Histórico Escolar" },
  { id: "laudo-medico", label: "Laudo Médico" },
  { id: "cartao-vacina", label: "Cartão de Vacina" },
  { id: "outro", label: "Outro Documento" },
]

const DOCUMENT_CATEGORIES = [
  { id: "identification", label: "Identificação" },
  { id: "income", label: "Renda" },
  { id: "residence", label: "Residência" },
  { id: "education", label: "Educação" },
  { id: "health", label: "Saúde" },
  { id: "other", label: "Outros" },
]

export function DocumentUpload({
  familyId,
  familyName,
  familyMembers = [],
  onUploadComplete,
  onCancel,
}: DocumentUploadProps) {
  const [file, setFile] = useState<File | null>(null)
  const [documentType, setDocumentType] = useState("")
  const [documentCategory, setDocumentCategory] = useState<string>("")
  const [memberId, setMemberId] = useState("")
  const [comments, setComments] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isUploading, setIsUploading] = useState(false)

  const { toast } = useToast()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
    }
  }

  const handleRemoveFile = () => {
    setFile(null)
    // Limpar o input de arquivo
    const fileInput = document.getElementById("document-file") as HTMLInputElement
    if (fileInput) {
      fileInput.value = ""
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!file) {
      newErrors.file = "Selecione um arquivo para upload"
    }

    if (!documentType) {
      newErrors.documentType = "Selecione o tipo de documento"
    }

    if (!documentCategory) {
      newErrors.documentCategory = "Selecione a categoria do documento"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsUploading(true)

    try {
      // Simulando upload de arquivo
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Criar objeto de documento
      const newDocument: Document = {
        id: Date.now().toString(),
        familyId,
        memberId: memberId || undefined,
        type: documentType,
        category: documentCategory as "identification" | "income" | "residence" | "education" | "health" | "other",
        fileName: file?.name || "",
        fileSize: file?.size || 0,
        fileType: file?.type || "",
        fileUrl: URL.createObjectURL(file as Blob), // Simulando URL do arquivo
        status: "pending",
        comments: comments || undefined,
        uploadedAt: new Date(),
        uploadedBy: "Usuário Atual", // Normalmente seria o ID do usuário logado
      }

      onUploadComplete(newDocument)

      toast({
        title: "Documento enviado com sucesso!",
        description: "O documento foi enviado e está aguardando aprovação.",
      })
    } catch (error) {
      console.error("Erro ao enviar documento:", error)
      toast({
        title: "Erro ao enviar documento",
        description: "Ocorreu um erro ao tentar enviar o documento. Tente novamente.",
        variant: "destructive",
      })
    } finally {
      setIsUploading(false)
    }
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Upload de Documento</CardTitle>
        <CardDescription>Envie um novo documento para {familyName}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="document-file">Arquivo</Label>
            {file ? (
              <div className="flex items-center justify-between p-3 border rounded-md bg-gray-50">
                <div className="flex items-center gap-3">
                  <FileIcon className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">{file.name}</p>
                    <p className="text-xs text-gray-500">
                      {formatFileSize(file.size)} • {file.type || "Arquivo"}
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-red-600 hover:text-red-800 hover:bg-red-50"
                  onClick={handleRemoveFile}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-md">
                <FileUp className="h-10 w-10 text-gray-400 mb-2" />
                <p className="text-sm text-gray-600 mb-2">Arraste e solte um arquivo ou clique para selecionar</p>
                <p className="text-xs text-gray-500 mb-4">PDF, JPG, PNG (máx. 10MB)</p>
                <Input
                  id="document-file"
                  type="file"
                  className="hidden"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById("document-file")?.click()}
                >
                  Selecionar Arquivo
                </Button>
              </div>
            )}
            {errors.file && <p className="text-red-500 text-xs">{errors.file}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="document-type">Tipo de Documento</Label>
              <Select value={documentType} onValueChange={setDocumentType}>
                <SelectTrigger id="document-type" className={errors.documentType ? "border-red-500" : ""}>
                  <SelectValue placeholder="Selecione o tipo" />
                </SelectTrigger>
                <SelectContent>
                  {DOCUMENT_TYPES.map((type) => (
                    <SelectItem key={type.id} value={type.id}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.documentType && <p className="text-red-500 text-xs">{errors.documentType}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="document-category">Categoria</Label>
              <Select value={documentCategory} onValueChange={setDocumentCategory}>
                <SelectTrigger id="document-category" className={errors.documentCategory ? "border-red-500" : ""}>
                  <SelectValue placeholder="Selecione a categoria" />
                </SelectTrigger>
                <SelectContent>
                  {DOCUMENT_CATEGORIES.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.documentCategory && <p className="text-red-500 text-xs">{errors.documentCategory}</p>}
            </div>
          </div>

          {familyMembers.length > 0 && (
            <div className="space-y-2">
              <Label htmlFor="member-id">Membro da Família (Opcional)</Label>
              <Select value={memberId} onValueChange={setMemberId}>
                <SelectTrigger id="member-id">
                  <SelectValue placeholder="Selecione um membro (se aplicável)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="family">Família (Geral)</SelectItem>
                  {familyMembers.map((member) => (
                    <SelectItem key={member.id} value={member.id}>
                      {member.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500">
                Selecione um membro específico se o documento pertence a ele, ou deixe em branco se for um documento
                geral da família.
              </p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="comments">Observações (Opcional)</Label>
            <Textarea
              id="comments"
              placeholder="Adicione informações relevantes sobre o documento..."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isUploading}>
              {isUploading ? "Enviando..." : "Enviar Documento"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
