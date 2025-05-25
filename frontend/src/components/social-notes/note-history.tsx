"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  FileText,
  Calendar,
  User,
  Home,
  Building,
  Phone,
  Send,
  Heart,
  AlertCircle,
  Search,
  Eye,
  Edit,
  Plus,
  Brain,
} from "lucide-react";
import type { SocialNote, PsychologicalReferral } from "@/types";

interface NoteHistoryProps {
  notes: SocialNote[];
  referrals?: PsychologicalReferral[];
  familyName: string;
  onAddNote: () => void;
  onEditNote: (note: SocialNote) => void;
  onViewNote: (note: SocialNote) => void;
  onViewReferral?: (referral: PsychologicalReferral) => void;
  userRole: "admin" | "social_worker" | "psychologist";
}

const NOTE_TYPE_ICONS = {
  home_visit: Home,
  office_meeting: Building,
  phone_call: Phone,
  referral: Send,
  follow_up: Heart,
  emergency: AlertCircle,
  other: FileText,
};

const NOTE_TYPE_LABELS = {
  home_visit: "Visita Domiciliar",
  office_meeting: "Atendimento na Sede",
  phone_call: "Contato Telefônico",
  referral: "Encaminhamento",
  follow_up: "Acompanhamento",
  emergency: "Atendimento Emergencial",
  other: "Outro",
};

const NOTE_TYPE_COLORS = {
  home_visit: "bg-blue-100 text-blue-800",
  office_meeting: "bg-green-100 text-green-800",
  phone_call: "bg-purple-100 text-purple-800",
  referral: "bg-yellow-100 text-yellow-800",
  follow_up: "bg-pink-100 text-pink-800",
  emergency: "bg-red-100 text-red-800",
  other: "bg-gray-100 text-gray-800",
};

const REFERRAL_STATUS_COLORS = {
  pending: "bg-yellow-100 text-yellow-800",
  accepted: "bg-blue-100 text-blue-800",
  in_progress: "bg-green-100 text-green-800",
  completed: "bg-indigo-100 text-indigo-800",
  canceled: "bg-red-100 text-red-800",
};

const REFERRAL_STATUS_LABELS = {
  pending: "Pendente",
  accepted: "Aceito",
  in_progress: "Em Andamento",
  completed: "Concluído",
  canceled: "Cancelado",
};

export function NoteHistory({
  notes,
  referrals = [],
  familyName,
  onAddNote,
  onEditNote,
  onViewNote,
  onViewReferral,
  userRole,
}: NoteHistoryProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedNote, setSelectedNote] = useState<SocialNote | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"notes" | "referrals">("notes");

  // Filtrar notas com base no termo de busca
  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.authorName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Filtrar encaminhamentos com base no termo de busca
  const filteredReferrals = referrals.filter(
    (referral) =>
      referral.referredToName
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      referral.reason.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewNote = (note: SocialNote) => {
    setSelectedNote(note);
    setIsViewDialogOpen(true);
  };

  const formatDate = (date: Date): string => {
    return new Date(date).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const formatTime = (date: Date): string => {
    return new Date(date).toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const renderFormattedContent = (content: string): string => {
    // Converter markdown básico para HTML
    let formatted = content
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") // Negrito
      .replace(/\*(.*?)\*/g, "<em>$1</em>") // Itálico
      .replace(
        /^> (.*)$/gm,
        '<blockquote class="border-l-4 border-gray-300 pl-4 italic">$1</blockquote>'
      ) // Citação
      .replace(/^- (.*)$/gm, '<li class="ml-4">$1</li>') // Lista não ordenada
      .replace(/^(\d+)\. (.*)$/gm, '<li class="ml-4" value="$1">$2</li>') // Lista ordenada
      .replace(/\n/g, "<br />"); // Quebras de linha

    // Envolver listas em tags ul/ol
    formatted = formatted.replace(/(<li.*?>.*?<\/li>\s*)+/g, (match) => {
      if (match.includes('value="')) {
        return `<ol class="list-decimal">${match}</ol>`;
      }
      return `<ul class="list-disc">${match}</ul>`;
    });

    return formatted;
  };

  return (
    <>
      <Card className="w-full">
        <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div>
            <CardTitle>Histórico de Atendimentos</CardTitle>
            <CardDescription>
              Anotações de atendimentos realizados com {familyName}
            </CardDescription>
          </div>
          {userRole === "social_worker" && (
            <Button onClick={onAddNote}>
              <Plus className="h-4 w-4 mr-2" />
              Novo Atendimento
            </Button>
          )}
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Buscar atendimentos..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <Tabs
              defaultValue="notes"
              value={activeTab}
              onValueChange={(value) =>
                setActiveTab(value as "notes" | "referrals")
              }
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="notes">Atendimentos</TabsTrigger>
                <TabsTrigger value="referrals">
                  Encaminhamentos Psicológicos
                </TabsTrigger>
              </TabsList>

              <TabsContent value="notes">
                {filteredNotes.length > 0 ? (
                  <div className="space-y-4 mt-4">
                    {filteredNotes.map((note) => {
                      const Icon = NOTE_TYPE_ICONS[note.type];
                      const typeLabel = NOTE_TYPE_LABELS[note.type];
                      const typeColor = NOTE_TYPE_COLORS[note.type];

                      return (
                        <div
                          key={note.id}
                          className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                          onClick={() => handleViewNote(note)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3 flex-1">
                              <div className={`p-2 rounded-full ${typeColor}`}>
                                <Icon className="h-5 w-5" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="font-medium text-gray-900">
                                    {note.title}
                                  </h3>
                                  <Badge
                                    variant="outline"
                                    className={typeColor}
                                  >
                                    {typeLabel}
                                  </Badge>
                                </div>
                                <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                                  {note.content}
                                </p>
                                <div className="flex items-center gap-4 text-xs text-gray-500">
                                  <span className="flex items-center gap-1">
                                    <User className="h-3 w-3" />
                                    {note.authorName || "Usuário"}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Calendar className="h-3 w-3" />
                                    {formatDate(note.createdAt)} às{" "}
                                    {formatTime(note.createdAt)}
                                  </span>
                                  {note.participants &&
                                    note.participants.length > 0 && (
                                      <span>
                                        {note.participants.length}{" "}
                                        participante(s)
                                      </span>
                                    )}
                                  {note.referrals &&
                                    note.referrals.length > 0 && (
                                      <span>
                                        {note.referrals.length}{" "}
                                        encaminhamento(s)
                                      </span>
                                    )}
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onViewNote(note);
                                }}
                              >
                                <Eye className="h-4 w-4" />
                                <span className="sr-only">Visualizar</span>
                              </Button>
                              {userRole === "social_worker" && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onEditNote(note);
                                  }}
                                >
                                  <Edit className="h-4 w-4" />
                                  <span className="sr-only">Editar</span>
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8 mt-4">
                    <FileText className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                    <p className="text-gray-500">
                      Nenhum atendimento encontrado
                    </p>
                    <p className="text-gray-400 text-sm">
                      {searchTerm
                        ? "Tente outro termo de busca"
                        : "Registre o primeiro atendimento para esta família"}
                    </p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="referrals">
                {filteredReferrals.length > 0 ? (
                  <div className="space-y-4 mt-4">
                    {filteredReferrals.map((referral) => (
                      <div
                        key={referral.id}
                        className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                        onClick={() => {
                          if (onViewReferral) {
                            onViewReferral(referral);
                          }
                        }}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3 flex-1">
                            <div className="p-2 rounded-full bg-purple-100">
                              <Brain className="h-5 w-5 text-purple-600" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-medium text-gray-900">
                                  Encaminhamento para {referral.referredToName}
                                </h3>
                                <Badge
                                  variant="outline"
                                  className={
                                    REFERRAL_STATUS_COLORS[referral.status]
                                  }
                                >
                                  {REFERRAL_STATUS_LABELS[referral.status]}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                                {referral.reason}
                              </p>
                              <div className="flex items-center gap-4 text-xs text-gray-500">
                                <span className="flex items-center gap-1">
                                  <User className="h-3 w-3" />
                                  {referral.referredByName}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  {formatDate(referral.createdAt)}
                                </span>
                              </div>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (onViewReferral) {
                                onViewReferral(referral);
                              }
                            }}
                          >
                            <Eye className="h-4 w-4" />
                            <span className="sr-only">Visualizar</span>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 mt-4">
                    <Brain className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                    <p className="text-gray-500">
                      Nenhum encaminhamento psicológico encontrado
                    </p>
                    <p className="text-gray-400 text-sm">
                      {searchTerm
                        ? "Tente outro termo de busca"
                        : "Crie um encaminhamento psicológico na aba 'Encaminhamento Psicológico'"}
                    </p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>
      </Card>

      {/* Diálogo de Visualização Detalhada */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedNote?.title}</DialogTitle>
          </DialogHeader>

          {selectedNote && (
            <div className="space-y-6">
              {/* Informações Básicas */}
              <div className="flex items-center gap-4 text-sm">
                <Badge
                  variant="outline"
                  className={NOTE_TYPE_COLORS[selectedNote.type]}
                >
                  {NOTE_TYPE_LABELS[selectedNote.type]}
                </Badge>
                <span className="flex items-center gap-1 text-gray-600">
                  <User className="h-4 w-4" />
                  {selectedNote.authorName || "Usuário"}
                </span>
                <span className="flex items-center gap-1 text-gray-600">
                  <Calendar className="h-4 w-4" />
                  {formatDate(selectedNote.createdAt)} às{" "}
                  {formatTime(selectedNote.createdAt)}
                </span>
              </div>

              {/* Conteúdo */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">
                  Descrição do Atendimento
                </h3>
                <div
                  className="prose prose-sm max-w-none text-gray-600"
                  dangerouslySetInnerHTML={{
                    __html: renderFormattedContent(selectedNote.content),
                  }}
                />
              </div>

              {/* Participantes */}
              {selectedNote.participants &&
                selectedNote.participants.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">
                      Participantes
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedNote.participants.map((participant, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-1 rounded-md text-sm"
                        >
                          <User className="h-3 w-3" />
                          <span>{participant}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {/* Encaminhamentos */}
              {selectedNote.referrals && selectedNote.referrals.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">
                    Encaminhamentos Realizados
                  </h3>
                  <div className="space-y-2">
                    {selectedNote.referrals.map((referral, index) => (
                      <div key={index} className="p-3 bg-yellow-50 rounded-md">
                        <p className="font-medium text-gray-900">
                          {referral.service}
                        </p>
                        <p className="text-sm text-gray-600">
                          {referral.reason} • {formatDate(referral.date)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Próximos Passos */}
              {selectedNote.nextSteps && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">
                    Próximos Passos
                  </h3>
                  <p className="text-sm text-gray-600 p-3 bg-gray-50 rounded-md">
                    {selectedNote.nextSteps}
                  </p>
                </div>
              )}

              {/* Data de Atualização */}
              {selectedNote.updatedAt && (
                <div className="text-xs text-gray-500 text-right">
                  Última atualização: {formatDate(selectedNote.updatedAt)} às{" "}
                  {formatTime(selectedNote.updatedAt)}
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
