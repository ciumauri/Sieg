"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileIcon, Download, FileText } from "lucide-react";
import type { Document } from "@/types";
import Image from "next/image";

interface DocumentsDetailsProps {
  documents: Document[];
  familyMembers: { id: string; name: string }[];
}

export function DocumentsDetails({
  documents,
  familyMembers,
}: DocumentsDetailsProps) {
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(
    null
  );
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  // Filtrar documentos com base na aba ativa
  const filteredDocuments = documents.filter((doc) => {
    if (activeTab === "all") return true;
    return doc.category === activeTab;
  });

  const handleViewDocument = (document: Document) => {
    setSelectedDocument(document);
    setIsViewDialogOpen(true);
  };

  const getDocumentTypeLabel = (type: string): string => {
    const documentTypes: Record<string, string> = {
      rg: "RG (Registro Geral)",
      cpf: "CPF",
      "certidao-nascimento": "Certidão de Nascimento",
      "certidao-casamento": "Certidão de Casamento",
      "comprovante-endereco": "Comprovante de Endereço",
      "comprovante-renda": "Comprovante de Renda",
      "carteira-trabalho": "Carteira de Trabalho",
      "declaracao-escolar": "Declaração Escolar",
      "historico-escolar": "Histórico Escolar",
      "laudo-medico": "Laudo Médico",
      "cartao-vacina": "Cartão de Vacina",
      outro: "Outro Documento",
    };

    return documentTypes[type] || type;
  };

  const getCategoryLabel = (category: string): string => {
    const categories: Record<string, string> = {
      identification: "Identificação",
      income: "Renda",
      residence: "Residência",
      education: "Educação",
      health: "Saúde",
      other: "Outros",
    };

    return categories[category] || category;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge variant="outline" className="bg-yellow-100 text-yellow-800">
            Pendente
          </Badge>
        );
      case "approved":
        return (
          <Badge variant="outline" className="bg-green-100 text-green-800">
            Aprovado
          </Badge>
        );
      case "rejected":
        return (
          <Badge variant="outline" className="bg-red-100 text-red-800">
            Rejeitado
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (
      Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
    );
  };

  const formatDate = (date: Date): string => {
    return new Date(date).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const getMemberName = (memberId: string | undefined): string => {
    if (!memberId) return "Família (Geral)";
    const member = familyMembers.find((m) => m.id === memberId);
    return member ? member.name : "Membro não encontrado";
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Documentos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs
            defaultValue="all"
            value={activeTab}
            onValueChange={setActiveTab}
          >
            <TabsList className="grid grid-cols-3 md:grid-cols-6 w-full">
              <TabsTrigger value="all">Todos</TabsTrigger>
              <TabsTrigger value="identification">Identificação</TabsTrigger>
              <TabsTrigger value="income">Renda</TabsTrigger>
              <TabsTrigger value="residence">Residência</TabsTrigger>
              <TabsTrigger value="education">Educação</TabsTrigger>
              <TabsTrigger value="health">Saúde</TabsTrigger>
            </TabsList>
          </Tabs>

          {filteredDocuments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredDocuments.map((document) => (
                <div
                  key={document.id}
                  className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => handleViewDocument(document)}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-50 rounded-full">
                      <FileIcon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-medium text-gray-900">
                          {getDocumentTypeLabel(document.type)}
                        </h3>
                        {getStatusBadge(document.status)}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {document.fileName}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>{getCategoryLabel(document.category)}</span>
                        <span>{formatFileSize(document.fileSize)}</span>
                        <span>{formatDate(document.uploadedAt)}</span>
                      </div>
                      {document.memberId && (
                        <p className="text-xs text-gray-500 mt-1">
                          Membro: {getMemberName(document.memberId)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 mx-auto text-gray-300 mb-2" />
              <p className="text-gray-500">Nenhum documento encontrado</p>
              <p className="text-gray-400 text-sm">
                {activeTab !== "all"
                  ? "Tente outra categoria"
                  : "Não há documentos registrados para esta família"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Diálogo de Visualização de Documento */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Visualizar Documento</DialogTitle>
          </DialogHeader>

          {selectedDocument && (
            <div className="space-y-4">
              <div className="aspect-video bg-gray-100 rounded-md flex items-center justify-center">
                {selectedDocument.fileType.startsWith("image/") ? (
                  <Image
                    src={selectedDocument.fileUrl || "/placeholder.svg"}
                    alt={selectedDocument.fileName}
                    fill
                    className="object-contain"
                  />
                ) : (
                  <div className="text-center">
                    <FileIcon className="h-16 w-16 mx-auto text-blue-600 mb-2" />
                    <p className="text-gray-700">{selectedDocument.fileName}</p>
                    <p className="text-sm text-gray-500">
                      {formatFileSize(selectedDocument.fileSize)}
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-700">
                    Informações do Documento
                  </h3>
                  <dl className="mt-2 text-sm">
                    <div className="flex justify-between py-1">
                      <dt className="text-gray-500">Tipo:</dt>
                      <dd className="text-gray-900">
                        {getDocumentTypeLabel(selectedDocument.type)}
                      </dd>
                    </div>
                    <div className="flex justify-between py-1">
                      <dt className="text-gray-500">Categoria:</dt>
                      <dd className="text-gray-900">
                        {getCategoryLabel(selectedDocument.category)}
                      </dd>
                    </div>
                    <div className="flex justify-between py-1">
                      <dt className="text-gray-500">Tamanho:</dt>
                      <dd className="text-gray-900">
                        {formatFileSize(selectedDocument.fileSize)}
                      </dd>
                    </div>
                    <div className="flex justify-between py-1">
                      <dt className="text-gray-500">Data de Upload:</dt>
                      <dd className="text-gray-900">
                        {formatDate(selectedDocument.uploadedAt)}
                      </dd>
                    </div>
                    {selectedDocument.memberId && (
                      <div className="flex justify-between py-1">
                        <dt className="text-gray-500">Membro:</dt>
                        <dd className="text-gray-900">
                          {getMemberName(selectedDocument.memberId)}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700">Status</h3>
                  <dl className="mt-2 text-sm">
                    <div className="flex justify-between py-1">
                      <dt className="text-gray-500">Situação:</dt>
                      <dd>{getStatusBadge(selectedDocument.status)}</dd>
                    </div>
                    <div className="flex justify-between py-1">
                      <dt className="text-gray-500">Enviado por:</dt>
                      <dd className="text-gray-900">
                        {selectedDocument.uploadedBy}
                      </dd>
                    </div>
                    {selectedDocument.reviewedBy && (
                      <div className="flex justify-between py-1">
                        <dt className="text-gray-500">Revisado por:</dt>
                        <dd className="text-gray-900">
                          {selectedDocument.reviewedBy}
                        </dd>
                      </div>
                    )}
                    {selectedDocument.updatedAt && (
                      <div className="flex justify-between py-1">
                        <dt className="text-gray-500">Data de Revisão:</dt>
                        <dd className="text-gray-900">
                          {formatDate(selectedDocument.updatedAt)}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              </div>

              {selectedDocument.comments && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700">
                    Observações
                  </h3>
                  <p className="mt-1 text-sm text-gray-600 p-3 bg-gray-50 rounded-md">
                    {selectedDocument.comments}
                  </p>
                </div>
              )}

              <div className="flex justify-end gap-3">
                <Button
                  variant="outline"
                  onClick={() => setIsViewDialogOpen(false)}
                >
                  Fechar
                </Button>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
