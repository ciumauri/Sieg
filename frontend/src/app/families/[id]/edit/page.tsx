"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FamilyStepper } from "@/components/families/family-stepper";
import { Step1Responsible } from "@/components/families/step-1-responsible";
import { Step2Members } from "@/components/families/step-2-members";
import { Step3Social } from "@/components/families/step-3-social";
import { Step4Documents } from "@/components/families/step-4-documents";
import { useAuth } from "@/contexts/auth-context";
import type { Family } from "@/types";
import type { FormData } from "@/types";

const STEPS = ["Responsável", "Membros", "Situação Social", "Documentos"];

// Dados mockados para demonstração
const mockFamily: Family = {
  id: "1",
  responsibleName: "Maria Oliveira",
  cep: "12345-678",
  address: "Rua das Flores, 123",
  neighborhood: "Centro",
  members: [
    {
      id: "1",
      name: "Maria Oliveira",
      birthDate: new Date(1985, 5, 15),
      relationship: "Mãe",
      phone: "(11) 98765-4321",
    },
    {
      id: "2",
      name: "João Silva",
      birthDate: new Date(2010, 3, 20),
      relationship: "Filho",
      school: "E.E. Dom Pedro II",
      grade: "5º ano",
      shift: "morning",
      isChild: true,
    },
    {
      id: "3",
      name: "Ana Silva",
      birthDate: new Date(2015, 8, 10),
      relationship: "Filha",
      school: "E.E. Dom Pedro II",
      grade: "1º ano",
      shift: "afternoon",
      isChild: true,
    },
  ],
  socialSituation: {
    id: "1",
    familyId: "1",
    benefits: ["Bolsa Família", "Auxílio Brasil"],
    housingType: "Alugada",
    housingCondition: "regular",
    income: {
      amount: 1500,
      source: ["Trabalho informal", "Benefícios sociais"],
    },
    crasRegistration: true,
    crasRegistrationDate: new Date(2022, 0, 15),
    hasWater: true,
    hasElectricity: true,
    hasSewage: false,
    hasGarbage: true,
    vulnerabilities: ["Baixa renda", "Falta de saneamento"],
    observations:
      "Família em situação de vulnerabilidade social, necessita acompanhamento regular.",
    createdAt: new Date(2023, 5, 15),
    createdBy: "1",
  },
  documents: [
    {
      id: "1",
      familyId: "1",
      type: "RG",
      category: "identification",
      fileName: "rg_maria.pdf",
      fileSize: 1024000,
      fileType: "application/pdf",
      status: "approved",
      uploadedAt: new Date(2023, 5, 16),
      uploadedBy: "1",
    },
    {
      id: "2",
      familyId: "1",
      type: "Comprovante de Residência",
      category: "residence",
      fileName: "comprovante_residencia.pdf",
      fileSize: 512000,
      fileType: "application/pdf",
      status: "approved",
      uploadedAt: new Date(2023, 5, 16),
      uploadedBy: "1",
    },
  ],
  createdAt: new Date(2023, 5, 15),
};

export default function EditFamilyPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState<FormData>({
    responsible: {
      name: "",
      cpf: "",
      phone: "",
      address: "",
    },
    family: {
      familyName: "",
      cep: "",
      address: "",
      neighborhood: "",
      members: [],
    },
    socialSituation: {
      benefits: [],
      housingType: "",
      observations: "",
      crasRegistration: false,
      hasWater: false,
      hasElectricity: false,
      hasSewage: false,
      hasGarbage: false,
      housingCondition: "regular",
      income: { amount: 0, source: [] },
      vulnerabilities: [],
    },
    documents: {
      documents: [],
    },
  });

  const { user } = useAuth();
  const router = useRouter();
  const params = useParams();

  // Verificar se o usuário é assistente social
  useEffect(() => {
    if (user && user.role !== "social_worker") {
      router.push("/dashboard");
    }
  }, [user, router]);

  // Carregar dados da família
  useEffect(() => {
    const loadFamily = async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));

      const responsible = mockFamily.members.find(
        (m) => m.relationship === "Mãe" || m.relationship === "Pai"
      );

      setFormData({
        responsible: {
          name: mockFamily.responsibleName,
          cpf: "123.456.789-00", // Mockado
          phone: responsible?.phone || "",
          address: mockFamily.address,
        },
        family: {
          familyName: mockFamily.responsibleName.split(" ")[1] || "Silva",
          cep: mockFamily.cep,
          address: mockFamily.address,
          neighborhood: mockFamily.neighborhood,
          members: mockFamily.members.map((member) => ({
            ...member,
            birthDate: member.birthDate,
          })),
        },
        socialSituation: {
          benefits: mockFamily.socialSituation?.benefits || [],
          housingType: mockFamily.socialSituation?.housingType || "",
          housingCondition:
            mockFamily.socialSituation?.housingCondition || "regular",
          income: mockFamily.socialSituation?.income || {
            amount: 0,
            source: [],
          },
          crasRegistration:
            mockFamily.socialSituation?.crasRegistration || false,
          crasRegistrationDate:
            mockFamily.socialSituation?.crasRegistrationDate,
          hasWater: mockFamily.socialSituation?.hasWater || false,
          hasElectricity: mockFamily.socialSituation?.hasElectricity || false,
          hasSewage: mockFamily.socialSituation?.hasSewage || false,
          hasGarbage: mockFamily.socialSituation?.hasGarbage || false,
          vulnerabilities: mockFamily.socialSituation?.vulnerabilities || [],
          observations: mockFamily.socialSituation?.observations || "",
        },
        documents: {
          documents: mockFamily.documents.map((doc) => ({
            id: doc.id,
            type: doc.type,
            file: null,
            fileName: doc.fileName,
            status: doc.status,
          })),
        },
      });

      setLoading(false);
    };

    loadFamily();
  }, [params.id]);

  const handleResponsibleDataChange = (data: FormData["responsible"]) => {
    setFormData((prev) => ({ ...prev, responsible: data }));
  };

  const handleFamilyDataChange = (data: FormData["family"]) => {
    setFormData((prev) => ({ ...prev, family: data }));
  };

  const handleSocialSituationDataChange = (
    data: FormData["socialSituation"]
  ) => {
    setFormData((prev) => ({ ...prev, socialSituation: data }));
  };

  const handleDocumentsDataChange = (data: FormData["documents"]) => {
    setFormData((prev) => ({ ...prev, documents: data }));
  };

  const handleNext = () => setCurrentStep((prev) => prev + 1);
  const handlePrevious = () => setCurrentStep((prev) => prev - 1);

  const handleSubmit = () => {
    console.log("Dados atualizados:", formData);

    toast("Família atualizada com sucesso!", {
      description: `Os dados da família ${formData.family.familyName} foram atualizados.`,
    });

    router.push(`/families/${params.id}`);
  };

  if (user?.role !== "social_worker") {
    return null;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          className="gap-1 text-gray-600"
          onClick={() => router.back()}
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Button>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Editar Família</h1>
        <p className="text-gray-600">
          Atualize os dados da família cadastrada no sistema.
        </p>
      </div>

      <FamilyStepper steps={STEPS} currentStep={currentStep} />

      {currentStep === 0 && (
        <Step1Responsible
          data={formData.responsible}
          onDataChange={handleResponsibleDataChange}
          onNext={handleNext}
        />
      )}

      {currentStep === 1 && (
        <Step2Members
          data={formData.family}
          onDataChange={handleFamilyDataChange}
          onNext={handleNext}
          onPrevious={handlePrevious}
        />
      )}

      {currentStep === 2 && (
        <Step3Social
          data={formData.socialSituation}
          onDataChange={handleSocialSituationDataChange}
          onNext={handleNext}
          onPrevious={handlePrevious}
        />
      )}

      {currentStep === 3 && (
        <Step4Documents
          data={formData.documents}
          onDataChange={handleDocumentsDataChange}
          onSubmit={handleSubmit}
          onPrevious={handlePrevious}
        />
      )}
    </div>
  );
}
