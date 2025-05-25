"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { FileText, Upload, X, AlertCircle, FileIcon } from "lucide-react";

interface Document {
  id: string;
  type: string;
  file: File | null;
  fileName: string;
  status: "pending" | "approved" | "rejected";
}

interface DocumentsData {
  documents: Document[];
}

interface Step4Props {
  data: DocumentsData;
  onDataChange: (data: DocumentsData) => void;
  onSubmit: () => void;
  onPrevious: () => void;
}

const DOCUMENT_TYPES = [
  { id: "rg", label: "RG (Registro Geral)" },
  { id: "cpf", label: "CPF" },
  { id: "certidao", label: "Certidão de Nascimento/Casamento" },
  { id: "comprovante-endereco", label: "Comprovante de Endereço" },
  { id: "declaracao-escolar", label: "Declaração Escolar" },
  { id: "laudo-medico", label: "Laudo Médico" },
];

export function Step4Documents({
  data,
  onDataChange,
  onSubmit,
  onPrevious,
}: Step4Props) {
  const [formData, setFormData] = useState<DocumentsData>(data);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  // Atualizar o estado local quando os dados externos mudarem
  useEffect(() => {
    setFormData(data);
  }, [data]);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    documentType: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Verificar se o documento já existe
    const existingDocIndex = formData.documents.findIndex(
      (doc) => doc.type === documentType
    );

    if (existingDocIndex >= 0) {
      // Atualizar documento existente
      const updatedDocuments = [...formData.documents];
      updatedDocuments[existingDocIndex] = {
        ...updatedDocuments[existingDocIndex],
        file,
        fileName: file.name,
        status: "pending",
      };

      setFormData({
        ...formData,
        documents: updatedDocuments,
      });
    } else {
      // Adicionar novo documento
      const newDocument: Document = {
        id: Date.now().toString(),
        type: documentType,
        file,
        fileName: file.name,
        status: "pending",
      };

      setFormData({
        ...formData,
        documents: [...formData.documents, newDocument],
      });
    }
  };

  const removeDocument = (documentType: string) => {
    setFormData({
      ...formData,
      documents: formData.documents.filter((doc) => doc.type !== documentType),
    });

    toast({
      title: "Documento removido",
      description: "O documento foi removido com sucesso.",
    });
  };

  const getDocumentByType = (type: string) => {
    return formData.documents.find((doc) => doc.type === type);
  };

  const getDocumentLabel = (type: string) => {
    return DOCUMENT_TYPES.find((docType) => docType.id === type)?.label || type;
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (formData.documents.length === 0) {
      newErrors.documents = "Adicione pelo menos um documento";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onDataChange(formData);
      onSubmit();
    } else {
      toast({
        title: "Formulário incompleto",
        description: "Por favor, adicione pelo menos um documento.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-1">
                4. Documentos
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Faça o upload dos documentos necessários para o cadastro da
                família.
              </p>
            </div>

            {errors.documents && (
              <div className="bg-red-50 p-3 rounded-lg flex items-center gap-2 text-red-700">
                <AlertCircle className="h-5 w-5" />
                <p>{errors.documents}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DOCUMENT_TYPES.map((docType) => {
                const document = getDocumentByType(docType.id);

                return (
                  <div
                    key={docType.id}
                    className={`p-4 rounded-lg border ${
                      document ? "bg-gray-50" : "border-dashed"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Label
                        htmlFor={`file-${docType.id}`}
                        className="font-medium"
                      >
                        {docType.label}
                      </Label>
                      {document && (
                        <div className="flex items-center gap-1">
                          {document.status === "pending" ? (
                            <span className="text-xs text-yellow-600 bg-yellow-100 px-2 py-0.5 rounded-full">
                              Pendente
                            </span>
                          ) : document.status === "approved" ? (
                            <span className="text-xs text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                              Aprovado
                            </span>
                          ) : (
                            <span className="text-xs text-red-600 bg-red-100 px-2 py-0.5 rounded-full">
                              Rejeitado
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {document ? (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm">
                          <FileIcon className="h-4 w-4 text-blue-600" />
                          <span className="truncate max-w-[180px]">
                            {document.fileName}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2"
                            onClick={() => {
                              const fileInput = document.getElementById(
                                `file-${docType.id}`
                              ) as HTMLInputElement;
                              if (fileInput) {
                                fileInput.click();
                              }
                            }}
                          >
                            <Upload className="h-4 w-4" />
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2 text-red-600 hover:text-red-800 hover:bg-red-50"
                            onClick={() => removeDocument(docType.id)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center p-4 border border-dashed rounded-md">
                        <label
                          htmlFor={`file-${docType.id}`}
                          className="flex flex-col items-center gap-2 cursor-pointer"
                        >
                          <FileText className="h-8 w-8 text-gray-400" />
                          <span className="text-sm text-gray-500">
                            Clique para fazer upload
                          </span>
                        </label>
                      </div>
                    )}

                    <Input
                      id={`file-${docType.id}`}
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={(e) => handleFileChange(e, docType.id)}
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between">
              <Button type="button" variant="outline" onClick={onPrevious}>
                Voltar
              </Button>
              <Button type="submit">Finalizar Cadastro</Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
