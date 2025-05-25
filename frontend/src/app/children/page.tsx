"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Search, Eye, Edit, Trash2, Baby } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import { Child } from "@/types";

const calculateAge = (birthDate: Date) => {
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  return monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ? age - 1
    : age;
};

// Dados de exemplo
const mockChildren = [
  {
    id: "1",
    name: "Lucas Oliveira",
    birthDate: new Date(2015, 5, 15),
    familyId: "1",
    school: "Escola Municipal São José",
    clinicalFactors: ["TDAH"],
    isChild: true as const,
    relationship: "filho" as const,
  },
  {
    id: "2",
    name: "Ana Silva",
    birthDate: new Date(2011, 3, 20),
    familyId: "2",
    school: "Escola Estadual Monteiro Lobato",
    clinicalFactors: [],
    isChild: true as const,
    relationship: "filha" as const,
  },
  {
    id: "3",
    name: "Pedro Santos",
    birthDate: new Date(2017, 8, 10),
    familyId: "3",
    school: "Escola Municipal Pequeno Príncipe",
    clinicalFactors: ["Autismo"],
    isChild: true as const,
    relationship: "filho" as const,
  },
  {
    id: "4",
    name: "Mariana Pereira",
    birthDate: new Date(2008, 11, 5),
    familyId: "4",
    school: "Colégio Estadual Dom Pedro II",
    clinicalFactors: [],
    isChild: true as const,
    relationship: "filha" as const,
  },
  {
    id: "5",
    name: "João Costa",
    birthDate: new Date(2013, 2, 12),
    familyId: "5",
    school: "Escola Municipal Paulo Freire",
    clinicalFactors: ["Dislexia"],
    isChild: true as const,
    relationship: "filho" as const,
  },
];

const familyNames: Record<string, string> = {
  "1": "Família Oliveira",
  "2": "Família Silva",
  "3": "Família Santos",
  "4": "Família Pereira",
  "5": "Família Costa",
};

export default function ChildrenPage() {
  const [children, setChildren] = useState<Child[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [familyFilter, setFamilyFilter] = useState<string>("all");
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  // Verificar se o usuário tem permissão
  useEffect(() => {
    if (user && user.role !== "social_worker" && user.role !== "psychologist") {
      router.push("/dashboard");
    }
  }, [user, router]);

  // Carregar crianças
  useEffect(() => {
    // Simulando carregamento de dados
    const loadChildren = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setChildren(mockChildren);
    };

    loadChildren();
  }, []);

  // Extrair famílias únicas para o filtro
  const families = Array.from(
    new Set(mockChildren.map((child) => child.familyId))
  );

  // Filtrar crianças
  const filteredChildren = children.filter((child) => {
    const matchesSearch = child.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFamily =
      familyFilter === "all" || child.familyId === familyFilter;

    return matchesSearch && matchesFamily;
  });

  const handleDeleteChild = (childId: string) => {
    // Simulando exclusão
    setChildren(children.filter((child) => child.id !== childId));

    toast({
      title: "Criança removida",
      description: "A criança foi removida com sucesso.",
    });
  };

  if (user?.role !== "social_worker" && user?.role !== "psychologist") {
    return null;
  }

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Crianças e Adolescentes
          </h1>
          <p className="text-gray-600">
            Gerencie as crianças cadastradas no sistema
          </p>
        </div>

        {user.role === "social_worker" && (
          <Button onClick={() => router.push("/children/new")}>
            <Plus className="h-4 w-4 mr-2" />
            Nova Criança
          </Button>
        )}
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
          <CardDescription>
            Filtre as crianças por nome ou família
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Buscar por nome"
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="w-full md:w-64">
              <select
                className="w-full h-10 px-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={familyFilter}
                onChange={(e) => setFamilyFilter(e.target.value)}
              >
                <option value="all">Todas as famílias</option>
                {families.map((family) => (
                  <option key={family} value={family}>
                    {family}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Crianças</CardTitle>
          <CardDescription>
            {filteredChildren.length} criança(s) encontrada(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="py-3 px-4 text-left font-medium text-gray-600">
                    Nome
                  </th>
                  <th className="py-3 px-4 text-left font-medium text-gray-600">
                    Idade
                  </th>
                  <th className="py-3 px-4 text-left font-medium text-gray-600">
                    Família
                  </th>
                  <th className="py-3 px-4 text-left font-medium text-gray-600">
                    Escola
                  </th>
                  <th className="py-3 px-4 text-left font-medium text-gray-600">
                    Fatores Clínicos
                  </th>
                  <th className="py-3 px-4 text-right font-medium text-gray-600">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredChildren.length > 0 ? (
                  filteredChildren.map((child) => (
                    <tr key={child.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">{child.name}</td>
                      <td className="py-3 px-4">
                        {calculateAge(child.birthDate)} anos
                      </td>
                      <td className="py-3 px-4">
                        {familyNames[child.familyId ?? ""] ??
                          "Família não encontrada"}
                      </td>
                      <td className="py-3 px-4">{child.school}</td>
                      <td className="py-3 px-4">
                        {(child.clinicalFactors ?? []).length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {(child.clinicalFactors ?? []).map(
                              (factor: string, index: number) => (
                                <Badge
                                  key={index}
                                  variant="outline"
                                  className="bg-indigo-50 text-indigo-700"
                                >
                                  {factor}
                                </Badge>
                              )
                            )}
                          </div>
                        ) : (
                          <span className="text-gray-400 text-sm">Nenhum</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => router.push(`/children/${child.id}`)}
                          >
                            <Eye className="h-4 w-4" />
                            <span className="sr-only">Visualizar</span>
                          </Button>
                          {user.role === "social_worker" && (
                            <>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                  router.push(`/children/${child.id}/edit`)
                                }
                              >
                                <Edit className="h-4 w-4" />
                                <span className="sr-only">Editar</span>
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteChild(child.id)}
                                className="text-red-600 hover:text-red-800 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Excluir</span>
                              </Button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-gray-500">
                      <Baby className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                      <p>Nenhuma criança encontrada</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
