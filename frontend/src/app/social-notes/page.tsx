"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FamilySelector } from "@/components/social-situation/family-selector";
import { NoteEditor } from "@/components/social-notes/note-editor";
import { NoteHistory } from "@/components/social-notes/note-history";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import type {
  SocialNote,
  PsychologicalReferral,
  Family,
  FamilyMember,
} from "@/types";
import { useNotifications } from "@/contexts/notification-context";

// Dados de exemplo
const mockNotes: SocialNote[] = [
  {
    id: "1",
    familyId: "1",
    type: "home_visit",
    title: "Visita domiciliar - Acompanhamento escolar",
    content:
      "Realizamos visita domiciliar para acompanhar a situação escolar das crianças da família.\n\n**Observações:**\n- As crianças estão frequentando regularmente a escola\n- Pedro apresentou melhora significativa nas notas\n- Ana continua com dificuldades em matemática\n\n**Situação da moradia:**\n> A casa encontra-se em boas condições de higiene e organização",
    participants: [
      "Maria Oliveira",
      "João Oliveira",
      "Pedro Oliveira",
      "Ana Oliveira",
    ],
    referrals: [
      {
        service: "Escola",
        reason: "Solicitar reforço escolar para Ana",
        date: new Date(2023, 5, 16),
      },
    ],
    nextSteps:
      "Agendar reunião com a coordenação pedagógica da escola para discutir estratégias de apoio para Ana.",
    author: "user-1",
    authorName: "Maria Silva",
    createdAt: new Date(2023, 5, 15),
  },
  {
    id: "2",
    familyId: "1",
    type: "office_meeting",
    title: "Atendimento para renovação de benefícios",
    content:
      "A responsável compareceu à sede para atualização cadastral e renovação de benefícios sociais.\n\n**Documentos apresentados:**\n- RG e CPF atualizados\n- Comprovante de residência\n- Declaração escolar das crianças\n\n**Benefícios renovados:**\n- Bolsa Família\n- Tarifa Social de Energia",
    participants: ["Maria Oliveira"],
    referrals: [
      {
        service: "CRAS - Centro de Referência de Assistência Social",
        reason: "Atualização do CadÚnico",
        date: new Date(2023, 6, 20),
      },
    ],
    nextSteps:
      "Acompanhar o processamento da renovação dos benefícios junto ao CRAS.",
    author: "user-1",
    authorName: "Maria Silva",
    createdAt: new Date(2023, 6, 20),
  },
  {
    id: "3",
    familyId: "1",
    type: "emergency",
    title: "Atendimento emergencial - Problema de saúde",
    content:
      "Família procurou atendimento emergencial devido a problema de saúde do Sr. João.\n\n**Situação:**\nO Sr. João apresentou sintomas de pressão alta e foi encaminhado ao posto de saúde.\n\n**Ações realizadas:**\n1. Acompanhamento ao posto de saúde\n2. Orientação sobre medicação\n3. Agendamento de consulta com cardiologista",
    participants: ["Maria Oliveira", "João Oliveira"],
    referrals: [
      {
        service: "Posto de Saúde",
        reason: "Atendimento médico emergencial",
        date: new Date(2023, 7, 10),
      },
      {
        service: "Hospital",
        reason: "Consulta com cardiologista",
        date: new Date(2023, 7, 15),
      },
    ],
    nextSteps:
      "Realizar visita domiciliar para verificar adesão ao tratamento e condições de saúde.",
    author: "user-1",
    authorName: "Maria Silva",
    createdAt: new Date(2023, 7, 10),
  },
];

// Dados de exemplo para encaminhamentos psicológicos
const mockReferrals: PsychologicalReferral[] = [
  {
    id: "1",
    childId: "m3",
    familyId: "1",
    referredBy: "user-1",
    referredByName: "Maria Silva",
    referredTo: "psy1",
    referredToName: "Dr. João Santos",
    reason:
      "Criança apresenta sinais de ansiedade e dificuldade de concentração na escola.",
    status: "in_progress",
    observations:
      "Família muito receptiva ao encaminhamento. Mãe relatou que já havia percebido os sintomas.",
    createdAt: new Date(2023, 8, 5),
    updatedAt: new Date(2023, 8, 7),
  },
  {
    id: "2",
    childId: "m4",
    familyId: "1",
    referredBy: "user-1",
    referredByName: "Maria Silva",
    referredTo: "psy2",
    referredToName: "Dra. Ana Pereira",
    reason: "Adolescente com comportamento agressivo na escola e em casa.",
    status: "pending",
    observations:
      "Urgente. Escola relatou episódios recentes de conflitos com colegas.",
    createdAt: new Date(2023, 9, 10),
  },
];

// Dados de exemplo para famílias
const mockFamilies: Record<string, Family> = {
  "1": {
    id: "1",
    responsibleName: "Família Oliveira",
    cep: "12345-678",
    address: "Rua das Flores, 123",
    neighborhood: "Centro",
    members: [
      {
        id: "m1",
        name: "Maria Oliveira",
        birthDate: new Date(1980, 5, 15),
        relationship: "responsavel",
        phone: "(11) 98765-4321",
      },
      {
        id: "m2",
        name: "João Oliveira",
        birthDate: new Date(1978, 3, 10),
        relationship: "conjuge",
        phone: "(11) 98765-1234",
      },
      {
        id: "m3",
        name: "Pedro Oliveira",
        birthDate: new Date(2010, 7, 20),
        relationship: "filho",
        isChild: true,
        school: "Escola Municipal São José",
        grade: "5º ano",
        shift: "morning",
      },
      {
        id: "m4",
        name: "Ana Oliveira",
        birthDate: new Date(2012, 11, 5),
        relationship: "filho",
        isChild: true,
        school: "Escola Municipal São José",
        grade: "3º ano",
        shift: "afternoon",
      },
    ],
    documents: [],
    createdAt: new Date(2023, 1, 10),
  },
};

type ViewState = "select" | "history" | "new" | "edit";

export default function SocialNotesPage() {
  const [viewState, setViewState] = useState<ViewState>("select");
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>("");
  const [selectedFamilyName, setSelectedFamilyName] = useState<string>("");
  const [notes, setNotes] = useState<SocialNote[]>([]);
  const [referrals, setReferrals] = useState<PsychologicalReferral[]>([]);
  const [editingNote, setEditingNote] = useState<SocialNote | null>(null);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const { addNotification } = useNotifications();

  // Verificar se o usuário é assistente social
  useEffect(() => {
    if (user && user.role !== "social_worker" && user.role !== "admin") {
      router.push("/dashboard");
    }
  }, [user, router]);

  // Carregar anotações quando uma família é selecionada
  useEffect(() => {
    if (selectedFamilyId) {
      // Simulando carregamento de dados
      const loadData = async () => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        // Filtrar anotações da família selecionada
        setNotes(
          mockNotes.filter((note) => note.familyId === selectedFamilyId)
        );
        // Filtrar encaminhamentos da família selecionada
        setReferrals(
          mockReferrals.filter((ref) => ref.familyId === selectedFamilyId)
        );
        // Carregar membros da família
        if (mockFamilies[selectedFamilyId]) {
          setFamilyMembers(mockFamilies[selectedFamilyId].members);
        }
      };

      loadData();
    }
  }, [selectedFamilyId]);

  const handleFamilySelect = (familyId: string, familyName: string) => {
    setSelectedFamilyId(familyId);
    setSelectedFamilyName(familyName);
    setViewState("history");
  };

  const handleAddNote = () => {
    setEditingNote(null);
    setViewState("new");
  };

  const handleEditNote = (note: SocialNote) => {
    setEditingNote(note);
    setViewState("edit");
  };

  const handleViewNote = () => {
    // A visualização é feita no próprio componente NoteHistory
  };

  const handleViewReferral = () => {
    // A visualização é feita no próprio componente NoteHistory
  };

  const handleSaveNote = (noteData: Partial<SocialNote>) => {
    if (editingNote) {
      // Atualizar nota existente
      setNotes(
        notes.map((note) =>
          note.id === editingNote.id ? { ...note, ...noteData } : note
        )
      );
    } else {
      // Adicionar nova nota
      const newNote = noteData as SocialNote;
      setNotes([newNote, ...notes]);
    }

    setViewState("history");
  };

  const handleCreateReferral = (
    referralData: Partial<PsychologicalReferral>
  ) => {
    // Criar novo encaminhamento
    const newReferral: PsychologicalReferral = {
      ...referralData,
      id: Date.now().toString(),
      familyId: selectedFamilyId,
      status: "pending",
      createdAt: new Date(),
    } as PsychologicalReferral;

    setReferrals([newReferral, ...referrals]);

    // Enviar notificação para o psicólogo
    if (referralData.referredTo) {
      addNotification({
        type: "referral_new",
        title: "Novo encaminhamento recebido",
        message: `Você recebeu um encaminhamento para ${
          referralData.childId
            ? familyMembers.find((m) => m.id === referralData.childId)?.name
            : "criança"
        }`,
        userId: referralData.referredTo,
        data: {
          referralId: newReferral.id,
          childId: referralData.childId,
          childName: familyMembers.find((m) => m.id === referralData.childId)
            ?.name,
          familyId: selectedFamilyId,
          familyName: selectedFamilyName,
          socialWorkerName: user?.name,
        },
      });
    }

    toast({
      title: "Encaminhamento criado",
      description: "O encaminhamento psicológico foi criado com sucesso.",
    });
  };

  const handleCancelEdit = () => {
    setEditingNote(null);
    setViewState("history");
  };

  const handleBackNavigation = () => {
    if (viewState === "history") {
      setViewState("select");
      setSelectedFamilyId("");
      setSelectedFamilyName("");
    } else if (viewState === "new" || viewState === "edit") {
      setViewState("history");
    } else {
      router.back();
    }
  };

  if (user?.role !== "social_worker" && user?.role !== "admin") {
    return null;
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          className="gap-1 text-gray-600"
          onClick={handleBackNavigation}
        >
          <ArrowLeft className="h-4 w-4" />
          {viewState === "select"
            ? "Voltar"
            : viewState === "history"
            ? "Selecionar outra família"
            : "Voltar para histórico"}
        </Button>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Atendimento Social</h1>
        <p className="text-gray-600">
          {viewState === "select"
            ? "Selecione uma família para registrar ou visualizar atendimentos"
            : viewState === "history"
            ? `Histórico de atendimentos de ${selectedFamilyName}`
            : viewState === "new"
            ? `Novo atendimento para ${selectedFamilyName}`
            : `Editando atendimento de ${selectedFamilyName}`}
        </p>
      </div>

      {viewState === "select" && (
        <FamilySelector onFamilySelect={handleFamilySelect} />
      )}

      {viewState === "history" && (
        <NoteHistory
          notes={notes}
          referrals={referrals}
          familyName={selectedFamilyName}
          onAddNote={handleAddNote}
          onEditNote={handleEditNote}
          onViewNote={handleViewNote}
          onViewReferral={handleViewReferral}
          userRole={user.role}
        />
      )}

      {(viewState === "new" || viewState === "edit") && (
        <NoteEditor
          familyId={selectedFamilyId}
          familyName={selectedFamilyName}
          onSave={handleSaveNote}
          onCancel={handleCancelEdit}
          initialData={editingNote || undefined}
          isEditing={viewState === "edit"}
          familyMembers={familyMembers}
          onCreateReferral={handleCreateReferral}
        />
      )}
    </div>
  );
}
