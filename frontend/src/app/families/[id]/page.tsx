"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Edit, Users, FileText, Heart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/auth-context";
import type { Family } from "@/types";
import { useToast } from "@/hooks/use-toast";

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

export default function ViewFamilyPage() {
  const [family, setFamily] = useState<Family | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();

  useEffect(() => {
    // Simulando carregamento de dados
    const loadFamily = async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      setFamily(mockFamily);
      setLoading(false);
    };

    loadFamily();
  }, [params.id]);

  const handleDelete = () => {
    if (
      confirm(
        "Tem certeza que deseja excluir esta família? Esta ação não pode ser desfeita."
      )
    ) {
      router.push("/families");
      toast({
        title: "Família excluída",
        description: "A família foi excluída com sucesso.",
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!family) {
    return (
      <div className="p-6">
        <div className="text-center">
          <p className="text-gray-500">Família não encontrada</p>
          <Button className="mt-4" onClick={() => router.push("/families")}>
            Voltar para lista
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            className="gap-1 text-gray-600"
            onClick={() => router.back()}
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Button>
          <h1 className="text-2xl font-bold text-gray-900">
            Visualizar Família
          </h1>
        </div>

        {user?.role === "social_worker" && (
          <div className="flex gap-2">
            <Button onClick={() => router.push(`/families/${params.id}/edit`)}>
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              <Trash2 className="h-4 w-4 mr-2" />
              Excluir
            </Button>
          </div>
        )}
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">
            <Users className="h-4 w-4 mr-2" />
            Dados Gerais
          </TabsTrigger>
          <TabsTrigger value="social">
            <Heart className="h-4 w-4 mr-2" />
            Situação Social
          </TabsTrigger>
          <TabsTrigger value="documents">
            <FileText className="h-4 w-4 mr-2" />
            Documentos
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Informações da Família</CardTitle>
              <CardDescription>Dados cadastrais e endereço</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Responsável
                  </p>
                  <p className="text-base">{family.responsibleName}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">CEP</p>
                  <p className="text-base">{family.cep}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Endereço</p>
                  <p className="text-base">{family.address}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Bairro</p>
                  <p className="text-base">{family.neighborhood}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Data de Cadastro
                  </p>
                  <p className="text-base">
                    {family.createdAt.toLocaleDateString("pt-BR")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Membros da Família</CardTitle>
              <CardDescription>
                {family.members.length} membro(s) cadastrado(s)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {family.members.map((member) => (
                  <div key={member.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{member.name}</h4>
                          {member.isChild && (
                            <Badge variant="secondary">
                              Criança/Adolescente
                            </Badge>
                          )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm">
                          <div>
                            <span className="text-gray-500">Parentesco:</span>{" "}
                            {member.relationship}
                          </div>
                          <div>
                            <span className="text-gray-500">
                              Data de Nascimento:
                            </span>{" "}
                            {member.birthDate.toLocaleDateString("pt-BR")}
                          </div>
                          {member.phone && (
                            <div>
                              <span className="text-gray-500">Telefone:</span>{" "}
                              {member.phone}
                            </div>
                          )}
                          {member.school && (
                            <div>
                              <span className="text-gray-500">Escola:</span>{" "}
                              {member.school}
                            </div>
                          )}
                          {member.grade && (
                            <div>
                              <span className="text-gray-500">Série:</span>{" "}
                              {member.grade}
                            </div>
                          )}
                          {member.shift && (
                            <div>
                              <span className="text-gray-500">Turno:</span>{" "}
                              {member.shift === "morning"
                                ? "Manhã"
                                : member.shift === "afternoon"
                                ? "Tarde"
                                : "Integral"}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="space-y-4">
          {family.socialSituation ? (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Benefícios Sociais</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {family.socialSituation.benefits.length > 0 ? (
                      family.socialSituation.benefits.map((benefit) => (
                        <Badge key={benefit} variant="secondary">
                          {benefit}
                        </Badge>
                      ))
                    ) : (
                      <p className="text-gray-500">
                        Nenhum benefício cadastrado
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Condições de Moradia</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        Tipo de Moradia
                      </p>
                      <p className="text-base">
                        {family.socialSituation.housingType}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        Condição
                      </p>
                      <p className="text-base">
                        {family.socialSituation.housingCondition === "good"
                          ? "Boa"
                          : family.socialSituation.housingCondition ===
                            "regular"
                          ? "Regular"
                          : "Precária"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        Serviços Básicos
                      </p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {family.socialSituation.hasWater && (
                          <Badge variant="outline">Água</Badge>
                        )}
                        {family.socialSituation.hasElectricity && (
                          <Badge variant="outline">Luz</Badge>
                        )}
                        {family.socialSituation.hasSewage && (
                          <Badge variant="outline">Esgoto</Badge>
                        )}
                        {family.socialSituation.hasGarbage && (
                          <Badge variant="outline">Coleta de Lixo</Badge>
                        )}
                      </div>
                    </div>
                    {family.socialSituation.income && (
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          Renda Familiar
                        </p>
                        <p className="text-base">
                          R${" "}
                          {family.socialSituation.income.amount.toLocaleString(
                            "pt-BR",
                            { minimumFractionDigits: 2 }
                          )}
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Vulnerabilidades</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {family.socialSituation.vulnerabilities &&
                    family.socialSituation.vulnerabilities.length > 0 ? (
                      family.socialSituation.vulnerabilities.map(
                        (vulnerability) => (
                          <Badge key={vulnerability} variant="destructive">
                            {vulnerability}
                          </Badge>
                        )
                      )
                    ) : (
                      <p className="text-gray-500">
                        Nenhuma vulnerabilidade identificada
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {family.socialSituation.observations && (
                <Card>
                  <CardHeader>
                    <CardTitle>Observações</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 whitespace-pre-wrap">
                      {family.socialSituation.observations}
                    </p>
                  </CardContent>
                </Card>
              )}
            </>
          ) : (
            <Card>
              <CardContent className="py-8">
                <p className="text-center text-gray-500">
                  Nenhuma informação social cadastrada
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Documentos</CardTitle>
              <CardDescription>
                {family.documents.length} documento(s) cadastrado(s)
              </CardDescription>
            </CardHeader>
            <CardContent>
              {family.documents.length > 0 ? (
                <div className="space-y-2">
                  {family.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="font-medium">{doc.type}</p>
                          <p className="text-sm text-gray-500">
                            {doc.fileName} •{" "}
                            {(doc.fileSize / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={
                          doc.status === "approved"
                            ? "default"
                            : doc.status === "rejected"
                            ? "destructive"
                            : "secondary"
                        }
                      >
                        {doc.status === "approved"
                          ? "Aprovado"
                          : doc.status === "rejected"
                          ? "Rejeitado"
                          : "Pendente"}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-500 py-4">
                  Nenhum documento cadastrado
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
