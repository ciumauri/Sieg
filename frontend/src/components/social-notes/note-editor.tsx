"use client";

import type React from "react";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Quote,
  Save,
  FileText,
  Plus,
  X,
  Users,
  Brain,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import type { SocialNote, PsychologicalReferral, FamilyMember } from "@/types";

interface NoteEditorProps {
  familyId: string;
  familyName: string;
  onSave: (note: Partial<SocialNote>) => void;
  onCancel: () => void;
  initialData?: Partial<SocialNote>;
  isEditing?: boolean;
  familyMembers?: FamilyMember[];
  onCreateReferral?: (referral: Partial<PsychologicalReferral>) => void;
}

const NOTE_TYPES = [
  { value: "home_visit", label: "Visita Domiciliar" },
  { value: "office_meeting", label: "Atendimento na Sede" },
  { value: "phone_call", label: "Contato Telefônico" },
  { value: "referral", label: "Encaminhamento" },
  { value: "follow_up", label: "Acompanhamento" },
  { value: "emergency", label: "Atendimento Emergencial" },
  { value: "other", label: "Outro" },
];

const COMMON_REFERRALS = [
  "CRAS - Centro de Referência de Assistência Social",
  "CREAS - Centro de Referência Especializado de Assistência Social",
  "Conselho Tutelar",
  "Posto de Saúde",
  "Hospital",
  "Escola",
  "Defensoria Pública",
  "Ministério Público",
  "Delegacia",
  "Centro de Apoio Psicossocial (CAPS)",
];

// Dados de exemplo para psicólogos
const PSYCHOLOGISTS = [
  { id: "psy1", name: "Dr. João Santos" },
  { id: "psy2", name: "Dra. Ana Pereira" },
  { id: "psy3", name: "Dr. Carlos Mendes" },
];

export function NoteEditor({
  familyId,
  familyName,
  onSave,
  onCancel,
  initialData,
  isEditing = false,
  familyMembers = [],
  onCreateReferral,
}: NoteEditorProps) {
  const [formData, setFormData] = useState<Partial<SocialNote>>(
    initialData || {
      familyId,
      type: "office_meeting",
      title: "",
      content: "",
      participants: [],
      referrals: [],
      nextSteps: "",
      attachments: [],
    }
  );

  const [currentParticipant, setCurrentParticipant] = useState("");
  const [currentReferral, setCurrentReferral] = useState({
    service: "",
    reason: "",
    date: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<"note" | "referral">("note");

  // Estado para encaminhamento psicológico
  const [psychReferral, setPsychReferral] = useState<{
    childId: string;
    psychologistId: string;
    reason: string;
    observations: string;
  }>({
    childId: "",
    psychologistId: "",
    reason: "",
    observations: "",
  });

  const contentRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();

  // Filtrar apenas crianças/adolescentes
  const children = familyMembers.filter((member) => member.isChild);

  // Funções de formatação de texto
  const formatText = (command: string) => {
    const textarea = contentRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end);
    let newText = "";

    switch (command) {
      case "bold":
        newText = `**${selectedText}**`;
        break;
      case "italic":
        newText = `*${selectedText}*`;
        break;
      case "quote":
        newText = `> ${selectedText}`;
        break;
      case "list":
        newText = `- ${selectedText}`;
        break;
      case "ordered-list":
        newText = `1. ${selectedText}`;
        break;
      default:
        return;
    }

    const newContent =
      textarea.value.substring(0, start) +
      newText +
      textarea.value.substring(end);

    setFormData({ ...formData, content: newContent });

    // Reposicionar o cursor
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + newText.length,
        start + newText.length
      );
    }, 0);
  };

  const handleTypeChange = (value: string) => {
    setFormData({
      ...formData,
      type: value as SocialNote["type"],
    });
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      title: e.target.value,
    });
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      content: e.target.value,
    });
  };

  const handleNextStepsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      nextSteps: e.target.value,
    });
  };

  const addParticipant = () => {
    if (currentParticipant.trim()) {
      setFormData({
        ...formData,
        participants: [
          ...(formData.participants || []),
          currentParticipant.trim(),
        ],
      });
      setCurrentParticipant("");
    }
  };

  const removeParticipant = (participant: string) => {
    setFormData({
      ...formData,
      participants: (formData.participants || []).filter(
        (p) => p !== participant
      ),
    });
  };

  const addReferral = () => {
    if (
      currentReferral.service &&
      currentReferral.reason &&
      currentReferral.date
    ) {
      const newReferral = {
        ...currentReferral,
        date: new Date(currentReferral.date),
      };

      setFormData({
        ...formData,
        referrals: [...(formData.referrals || []), newReferral],
      });

      setCurrentReferral({ service: "", reason: "", date: "" });
    }
  };

  const removeReferral = (index: number) => {
    setFormData({
      ...formData,
      referrals: (formData.referrals || []).filter((_, i) => i !== index),
    });
  };

  const handlePsychReferralChange = (field: string, value: string) => {
    setPsychReferral({
      ...psychReferral,
      [field]: value,
    });
  };

  const validateNoteForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title?.trim()) {
      newErrors.title = "Título é obrigatório";
    }

    if (!formData.content?.trim()) {
      newErrors.content = "Conteúdo do atendimento é obrigatório";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateReferralForm = () => {
    const newErrors: Record<string, string> = {};

    if (!psychReferral.childId) {
      newErrors.childId = "Selecione uma criança/adolescente";
    }

    if (!psychReferral.psychologistId) {
      newErrors.psychologistId = "Selecione um psicólogo";
    }

    if (!psychReferral.reason.trim()) {
      newErrors.reason = "Motivo do encaminhamento é obrigatório";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitNote = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateNoteForm()) return;

    setIsSubmitting(true);

    try {
      // Simulando salvamento
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const noteData: Partial<SocialNote> = {
        ...formData,
        id: formData.id || Date.now().toString(),
        createdAt: formData.createdAt || new Date(),
        updatedAt: isEditing ? new Date() : undefined,
        author: "current-user-id", // Normalmente seria o ID do usuário logado
        authorName: "Maria Silva", // Normalmente seria o nome do usuário logado
      };

      onSave(noteData);

      toast({
        title: isEditing ? "Anotação atualizada" : "Anotação salva",
        description: `O atendimento foi ${
          isEditing ? "atualizado" : "registrado"
        } com sucesso.`,
      });
    } catch (error) {
      console.error("Erro ao salvar anotação:", error);
      toast({
        title: "Erro ao salvar",
        description:
          "Ocorreu um erro ao tentar salvar a anotação. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitReferral = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateReferralForm()) return;

    setIsSubmitting(true);

    try {
      // Simulando salvamento
      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (onCreateReferral) {
        const referralData: Partial<PsychologicalReferral> = {
          childId: psychReferral.childId,
          familyId,
          referredBy: "current-user-id", // ID do usuário logado
          referredByName: "Maria Silva", // Nome do usuário logado
          referredTo: psychReferral.psychologistId,
          referredToName:
            PSYCHOLOGISTS.find((p) => p.id === psychReferral.psychologistId)
              ?.name || "",
          reason: psychReferral.reason,
          observations: psychReferral.observations,
          status: "pending",
          createdAt: new Date(),
        };

        onCreateReferral(referralData);
      }

      toast({
        title: "Encaminhamento criado",
        description: "O encaminhamento psicológico foi criado com sucesso.",
      });

      // Limpar formulário
      setPsychReferral({
        childId: "",
        psychologistId: "",
        reason: "",
        observations: "",
      });

      // Voltar para a aba de anotação
      setActiveTab("note");
    } catch (error) {
      console.error("Erro ao criar encaminhamento:", error);
      toast({
        title: "Erro ao criar encaminhamento",
        description:
          "Ocorreu um erro ao tentar criar o encaminhamento. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          {isEditing
            ? "Editar Anotação de Atendimento"
            : "Nova Anotação de Atendimento"}
        </CardTitle>
        <CardDescription>
          {isEditing
            ? `Editando atendimento de ${familyName}`
            : `Registrando atendimento para ${familyName}`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as "note" | "referral")}
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="note">Anotação de Atendimento</TabsTrigger>
            <TabsTrigger value="referral">
              Encaminhamento Psicológico
            </TabsTrigger>
          </TabsList>

          <TabsContent value="note">
            <form onSubmit={handleSubmitNote} className="space-y-6 mt-4">
              {/* Tipo e Título */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="note-type">Tipo de Atendimento</Label>
                  <Select
                    value={formData.type}
                    onValueChange={handleTypeChange}
                  >
                    <SelectTrigger id="note-type">
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      {NOTE_TYPES.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="note-title">Título do Atendimento</Label>
                  <Input
                    id="note-title"
                    placeholder="Ex: Visita para acompanhamento escolar"
                    value={formData.title}
                    onChange={handleTitleChange}
                    className={errors.title ? "border-red-500" : ""}
                  />
                  {errors.title && (
                    <p className="text-red-500 text-xs">{errors.title}</p>
                  )}
                </div>
              </div>

              {/* Editor de Conteúdo */}
              <div className="space-y-2">
                <Label htmlFor="note-content">Descrição do Atendimento</Label>
                <div className="border rounded-md">
                  <div className="flex items-center gap-1 p-2 border-b bg-gray-50">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => formatText("bold")}
                      className="h-8 w-8 p-0"
                    >
                      <Bold className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => formatText("italic")}
                      className="h-8 w-8 p-0"
                    >
                      <Italic className="h-4 w-4" />
                    </Button>
                    <div className="w-px h-6 bg-gray-300 mx-1" />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => formatText("list")}
                      className="h-8 w-8 p-0"
                    >
                      <List className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => formatText("ordered-list")}
                      className="h-8 w-8 p-0"
                    >
                      <ListOrdered className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => formatText("quote")}
                      className="h-8 w-8 p-0"
                    >
                      <Quote className="h-4 w-4" />
                    </Button>
                  </div>
                  <Textarea
                    ref={contentRef}
                    id="note-content"
                    placeholder="Descreva detalhadamente o atendimento realizado..."
                    value={formData.content}
                    onChange={handleContentChange}
                    rows={10}
                    className={`border-0 focus:ring-0 ${
                      errors.content ? "border-red-500" : ""
                    }`}
                  />
                </div>
                {errors.content && (
                  <p className="text-red-500 text-xs">{errors.content}</p>
                )}
                <p className="text-xs text-gray-500">
                  Você pode usar **texto** para negrito, *texto* para itálico, -
                  para listas e {">"} para citações.
                </p>
              </div>

              {/* Participantes */}
              <div className="space-y-2">
                <Label>Participantes do Atendimento</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Nome do participante"
                    value={currentParticipant}
                    onChange={(e) => setCurrentParticipant(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addParticipant();
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={addParticipant}
                    className="shrink-0"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                {formData.participants && formData.participants.length > 0 ? (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.participants.map((participant, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-1 rounded-md text-sm"
                      >
                        <Users className="h-3 w-3" />
                        <span>{participant}</span>
                        <button
                          type="button"
                          onClick={() => removeParticipant(participant)}
                          className="text-blue-500 hover:text-blue-700"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Encaminhamentos */}
              <div className="space-y-2">
                <Label>Encaminhamentos Realizados</Label>
                <div className="space-y-3 p-3 bg-gray-50 rounded-md">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <Label htmlFor="referral-service" className="text-xs">
                        Serviço/Órgão
                      </Label>
                      <Select
                        value={currentReferral.service}
                        onValueChange={(value) =>
                          setCurrentReferral({
                            ...currentReferral,
                            service: value,
                          })
                        }
                      >
                        <SelectTrigger id="referral-service">
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          {COMMON_REFERRALS.map((service) => (
                            <SelectItem key={service} value={service}>
                              {service}
                            </SelectItem>
                          ))}
                          <SelectItem value="outro">Outro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="referral-reason" className="text-xs">
                        Motivo
                      </Label>
                      <Input
                        id="referral-reason"
                        placeholder="Motivo do encaminhamento"
                        value={currentReferral.reason}
                        onChange={(e) =>
                          setCurrentReferral({
                            ...currentReferral,
                            reason: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="referral-date" className="text-xs">
                        Data
                      </Label>
                      <div className="flex gap-2">
                        <Input
                          id="referral-date"
                          type="date"
                          value={currentReferral.date}
                          onChange={(e) =>
                            setCurrentReferral({
                              ...currentReferral,
                              date: e.target.value,
                            })
                          }
                        />
                        <Button type="button" onClick={addReferral} size="sm">
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {formData.referrals && formData.referrals.length > 0 ? (
                  <div className="space-y-2 mt-3">
                    {formData.referrals.map((referral, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-yellow-50 rounded-md"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="h-4 w-4 text-yellow-700" />
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {referral.service}
                            </p>
                            <p className="text-xs text-gray-600">
                              {referral.reason} •{" "}
                              {new Date(referral.date).toLocaleDateString(
                                "pt-BR"
                              )}
                            </p>
                          </div>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeReferral(index)}
                          className="text-red-600 hover:text-red-800 hover:bg-red-50"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Próximos Passos */}
              <div className="space-y-2">
                <Label htmlFor="next-steps">
                  Próximos Passos / Acompanhamento
                </Label>
                <Textarea
                  id="next-steps"
                  placeholder="Descreva as ações de acompanhamento necessárias..."
                  value={formData.nextSteps}
                  onChange={handleNextStepsChange}
                  rows={4}
                />
              </div>

              {/* Botões de Ação */}
              <div className="flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={onCancel}>
                  Cancelar
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  <Save className="h-4 w-4 mr-2" />
                  {isSubmitting
                    ? "Salvando..."
                    : isEditing
                    ? "Atualizar"
                    : "Salvar Anotação"}
                </Button>
              </div>
            </form>
          </TabsContent>

          <TabsContent value="referral">
            <form onSubmit={handleSubmitReferral} className="space-y-6 mt-4">
              <div className="bg-blue-50 border border-blue-200 rounded-md p-4 mb-4">
                <div className="flex items-start gap-3">
                  <Brain className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium text-blue-800">
                      Encaminhamento para Atendimento Psicológico
                    </h3>
                    <p className="text-sm text-blue-700 mt-1">
                      Use este formulário para encaminhar uma criança ou
                      adolescente para atendimento psicológico. O psicólogo
                      receberá uma notificação e poderá aceitar ou rejeitar o
                      encaminhamento.
                    </p>
                  </div>
                </div>
              </div>

              {/* Seleção de Criança */}
              <div className="space-y-2">
                <Label htmlFor="child-select">Criança/Adolescente</Label>
                <Select
                  value={psychReferral.childId}
                  onValueChange={(value) =>
                    handlePsychReferralChange("childId", value)
                  }
                >
                  <SelectTrigger
                    id="child-select"
                    className={errors.childId ? "border-red-500" : ""}
                  >
                    <SelectValue placeholder="Selecione uma criança/adolescente" />
                  </SelectTrigger>
                  <SelectContent>
                    {children.length > 0 ? (
                      children.map((child) => (
                        <SelectItem key={child.id} value={child.id}>
                          {child.name} (
                          {new Date(child.birthDate).getFullYear()})
                        </SelectItem>
                      ))
                    ) : (
                      <SelectItem value="none" disabled>
                        Nenhuma criança/adolescente encontrado
                      </SelectItem>
                    )}
                  </SelectContent>
                </Select>
                {errors.childId && (
                  <p className="text-red-500 text-xs">{errors.childId}</p>
                )}
              </div>

              {/* Seleção de Psicólogo */}
              <div className="space-y-2">
                <Label htmlFor="psychologist-select">Psicólogo</Label>
                <Select
                  value={psychReferral.psychologistId}
                  onValueChange={(value) =>
                    handlePsychReferralChange("psychologistId", value)
                  }
                >
                  <SelectTrigger
                    id="psychologist-select"
                    className={errors.psychologistId ? "border-red-500" : ""}
                  >
                    <SelectValue placeholder="Selecione um psicólogo" />
                  </SelectTrigger>
                  <SelectContent>
                    {PSYCHOLOGISTS.map((psychologist) => (
                      <SelectItem key={psychologist.id} value={psychologist.id}>
                        {psychologist.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.psychologistId && (
                  <p className="text-red-500 text-xs">
                    {errors.psychologistId}
                  </p>
                )}
              </div>

              {/* Motivo do Encaminhamento */}
              <div className="space-y-2">
                <Label htmlFor="referral-reason">
                  Motivo do Encaminhamento
                </Label>
                <Textarea
                  id="referral-reason"
                  placeholder="Descreva o motivo pelo qual a criança/adolescente está sendo encaminhada para atendimento psicológico..."
                  value={psychReferral.reason}
                  onChange={(e) =>
                    handlePsychReferralChange("reason", e.target.value)
                  }
                  rows={4}
                  className={errors.reason ? "border-red-500" : ""}
                />
                {errors.reason && (
                  <p className="text-red-500 text-xs">{errors.reason}</p>
                )}
              </div>

              {/* Observações */}
              <div className="space-y-2">
                <Label htmlFor="referral-observations">
                  Observações Adicionais
                </Label>
                <Textarea
                  id="referral-observations"
                  placeholder="Informações adicionais que possam ser relevantes para o atendimento psicológico..."
                  value={psychReferral.observations}
                  onChange={(e) =>
                    handlePsychReferralChange("observations", e.target.value)
                  }
                  rows={3}
                />
              </div>

              {/* Botões de Ação */}
              <div className="flex justify-end gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveTab("note")}
                >
                  Voltar para Anotação
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  <Brain className="h-4 w-4 mr-2" />
                  {isSubmitting ? "Enviando..." : "Criar Encaminhamento"}
                </Button>
              </div>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
