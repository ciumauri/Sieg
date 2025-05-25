"use client";

import { Label } from "@/components/ui/label";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  FileIcon,
  FileText,
  FilePlus,
  Eye,
  Download,
  CheckCircle,
  XCircle,
  Search,
} from "lucide-react";
import type { Document } from "@/types";
import Image from "next/image";

interface DocumentListProps {
  documents: Document[];
  familyName: string;
  onAddDocument: () => void;
  onUpdateDocument: (document: Document) => void;
  userRole: "admin" | "social_worker" | "psychologist";
}

export function DocumentList({
  documents,
  familyName,
  onAddDocument,
  onUpdateDocument,
  userRole,
}: DocumentListProps) {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(
    null
  );
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false);
  const [reviewStatus, setReviewStatus] = useState<"approved" | "rejected">(
    "approved"
  );
  const [reviewComments, setReviewComments] = useState("");

  const { toast } = useToast();

  // Filtrar documentos com base na aba ativa e termo de busca
  const filteredDocuments = documents.filter((doc) => {
    const matchesTab = activeTab === "all" || doc.status === activeTab;
    const matchesSearch =
      doc.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.type.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const handleViewDocument = (document: Document) => {
    setSelectedDocument(document);
    setIsViewDialogOpen(true);
  };

  const handleReviewDocument = (document: Document) => {
    setSelectedDocument(document);
    setReviewStatus("approved"); // Default to approved
    setReviewComments("");
    setIsReviewDialogOpen(true);
  };

  const handleSubmitReview = () => {
    if (!selectedDocument) return;

    const updatedDocument: Document = {
      ...selectedDocument,
      status: reviewStatus,
      comments: reviewComments || selectedDocument.comments,
      updatedAt: new Date(),
      reviewedBy: "Usuário Atual", // Normalmente seria o ID do usuário logado
    };

    onUpdateDocument(updatedDocument);
    setIsReviewDialogOpen(false);

    toast({
      title: `Documento ${
        reviewStatus === "approved" ? "aprovado" : "rejeitado"
      }`,
      description: `O documento foi ${
        reviewStatus === "approved" ? "aprovado" : "rejeitado"
      } com sucesso.`,
    });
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

  return (
    <>
      <Card className="w-full">
        <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div>
            <CardTitle>Documentos de {familyName}</CardTitle>
            <CardDescription>Gerencie os documentos da família</CardDescription>
          </div>
          {(userRole === "admin" || userRole === "social_worker") && (
            <Button onClick={onAddDocument}>
              <FilePlus className="h-4 w-4 mr-2" />
              Adicionar Documento
            </Button>
          )}
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <Tabs
                defaultValue="all"
                value={activeTab}
                onValueChange={setActiveTab}
                className="w-full"
              >
                <TabsList className="grid grid-cols-3 w-full md:w-auto">
                  <TabsTrigger value="all">Todos</TabsTrigger>
                  <TabsTrigger value="pending">Pendentes</TabsTrigger>
                  <TabsTrigger value="approved">Aprovados</TabsTrigger>
                </TabsList>
              </Tabs>

              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar documentos..."
                  className="w-full h-10 pl-9 pr-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {filteredDocuments.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="py-3 px-4 text-left font-medium text-gray-600">
                        Documento
                      </th>
                      <th className="py-3 px-4 text-left font-medium text-gray-600">
                        Categoria
                      </th>
                      <th className="py-3 px-4 text-left font-medium text-gray-600">
                        Data de Upload
                      </th>
                      <th className="py-3 px-4 text-left font-medium text-gray-600">
                        Status
                      </th>
                      <th className="py-3 px-4 text-right font-medium text-gray-600">
                        Ações
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDocuments.map((document) => (
                      <tr
                        key={document.id}
                        className="border-b hover:bg-gray-50"
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <FileIcon className="h-5 w-5 text-blue-600" />
                            <div>
                              <p className="font-medium text-gray-900">
                                {getDocumentTypeLabel(document.type)}
                              </p>
                              <p className="text-xs text-gray-500">
                                {document.fileName}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <Badge variant="outline" className="bg-gray-100">
                            {getCategoryLabel(document.category)}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <p className="text-sm text-gray-700">
                            {formatDate(document.uploadedAt)}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatFileSize(document.fileSize)}
                          </p>
                        </td>
                        <td className="py-3 px-4">
                          {getStatusBadge(document.status)}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleViewDocument(document)}
                            >
                              <Eye className="h-4 w-4" />
                              <span className="sr-only">Visualizar</span>
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
                              <span className="sr-only">Download</span>
                            </Button>
                            {(userRole === "admin" ||
                              userRole === "social_worker") &&
                              document.status === "pending" && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-blue-600"
                                  onClick={() => handleReviewDocument(document)}
                                >
                                  <CheckCircle className="h-4 w-4" />
                                  <span className="sr-only">Revisar</span>
                                </Button>
                              )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                <p className="text-gray-500">Nenhum documento encontrado</p>
                <p className="text-gray-400 text-sm">
                  {searchTerm
                    ? "Tente outro termo de busca ou filtro"
                    : "Adicione documentos para esta família"}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Diálogo de Visualização de Documento */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Visualizar Documento</DialogTitle>
            <DialogDescription>
              {selectedDocument
                ? getDocumentTypeLabel(selectedDocument.type)
                : ""}
            </DialogDescription>
          </DialogHeader>

          {selectedDocument && (
            <div className="space-y-4">
              <div className="aspect-video bg-gray-100 rounded-md flex items-center justify-center relative">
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

      {/* Diálogo de Revisão de Documento */}
      <Dialog open={isReviewDialogOpen} onOpenChange={setIsReviewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Revisar Documento</DialogTitle>
            <DialogDescription>
              {selectedDocument
                ? getDocumentTypeLabel(selectedDocument.type)
                : ""}
            </DialogDescription>
          </DialogHeader>

          {selectedDocument && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-md">
                <FileIcon className="h-8 w-8 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">
                    {selectedDocument.fileName}
                  </p>
                  <p className="text-xs text-gray-500">
                    {formatFileSize(selectedDocument.fileSize)} • Enviado em{" "}
                    {formatDate(selectedDocument.uploadedAt)}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Status do Documento</Label>
                <div className="flex gap-4">
                  <div
                    className={`flex-1 p-3 rounded-md border cursor-pointer ${
                      reviewStatus === "approved"
                        ? "border-green-600 bg-green-50"
                        : "border-gray-200 hover:bg-gray-50"
                    }`}
                    onClick={() => setReviewStatus("approved")}
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle
                        className={`h-5 w-5 ${
                          reviewStatus === "approved"
                            ? "text-green-600"
                            : "text-gray-400"
                        }`}
                      />
                      <span
                        className={
                          reviewStatus === "approved"
                            ? "text-green-700"
                            : "text-gray-700"
                        }
                      >
                        Aprovar
                      </span>
                    </div>
                  </div>

                  <div
                    className={`flex-1 p-3 rounded-md border cursor-pointer ${
                      reviewStatus === "rejected"
                        ? "border-red-600 bg-red-50"
                        : "border-gray-200 hover:bg-gray-50"
                    }`}
                    onClick={() => setReviewStatus("rejected")}
                  >
                    <div className="flex items-center gap-2">
                      <XCircle
                        className={`h-5 w-5 ${
                          reviewStatus === "rejected"
                            ? "text-red-600"
                            : "text-gray-400"
                        }`}
                      />
                      <span
                        className={
                          reviewStatus === "rejected"
                            ? "text-red-700"
                            : "text-gray-700"
                        }
                      >
                        Rejeitar
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="review-comments">Observações (Opcional)</Label>
                <Textarea
                  id="review-comments"
                  placeholder="Adicione comentários sobre a revisão do documento..."
                  value={reviewComments}
                  onChange={(e) => setReviewComments(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="flex justify-end gap-3">
                <Button
                  variant="outline"
                  onClick={() => setIsReviewDialogOpen(false)}
                >
                  Cancelar
                </Button>
                <Button onClick={handleSubmitReview}>Confirmar</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
