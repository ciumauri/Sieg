"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Search, Eye, Edit, Trash2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";

// Dados de exemplo
const mockFamilies = [
  {
    id: "1",
    responsibleName: "Maria Oliveira",
    membersCount: 4,
    neighborhood: "Centro",
    createdAt: new Date(2023, 5, 15),
  },
  {
    id: "2",
    responsibleName: "João Silva",
    membersCount: 3,
    neighborhood: "Vila Nova",
    createdAt: new Date(2023, 6, 20),
  },
  {
    id: "3",
    responsibleName: "Ana Santos",
    membersCount: 5,
    neighborhood: "Jardim América",
    createdAt: new Date(2023, 7, 10),
  },
  {
    id: "4",
    responsibleName: "Carlos Pereira",
    membersCount: 2,
    neighborhood: "São José",
    createdAt: new Date(2023, 8, 5),
  },
  {
    id: "5",
    responsibleName: "Fernanda Costa",
    membersCount: 6,
    neighborhood: "Bela Vista",
    createdAt: new Date(2023, 9, 12),
  },
];

interface Family {
  id: string;
  responsibleName: string;
  membersCount: number;
  neighborhood: string;
  createdAt: Date;
}

export default function FamiliesPage() {
  const [families, setFamilies] = useState<Family[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [neighborhoodFilter, setNeighborhoodFilter] = useState<string>("all");
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  // Verificar se o usuário tem permissão
  useEffect(() => {
    if (user && user.role !== "admin" && user.role !== "social_worker") {
      router.push("/dashboard");
    }
  }, [user, router]);

  // Carregar famílias
  useEffect(() => {
    // Simulando carregamento de dados
    const loadFamilies = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setFamilies(mockFamilies);
    };

    loadFamilies();
  }, []);

  // Extrair bairros únicos para o filtro
  const neighborhoods = Array.from(
    new Set(mockFamilies.map((family) => family.neighborhood))
  );

  // Filtrar famílias
  const filteredFamilies = families.filter((family) => {
    const matchesSearch = family.responsibleName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesNeighborhood =
      neighborhoodFilter === "all" ||
      family.neighborhood === neighborhoodFilter;

    return matchesSearch && matchesNeighborhood;
  });

  const handleDeleteFamily = (familyId: string) => {
    // Simulando exclusão
    setFamilies(families.filter((family) => family.id !== familyId));

    toast({
      title: "Família excluída",
      description: "A família foi removida com sucesso.",
    });
  };

  if (user?.role !== "admin" && user?.role !== "social_worker") {
    return null;
  }

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Listagem de Famílias
          </h1>
          <p className="text-gray-600">
            Gerencie as famílias cadastradas no sistema
          </p>
        </div>

        {user.role === "social_worker" && (
          <Button onClick={() => router.push("/families/new")}>
            <Plus className="h-4 w-4 mr-2" />
            Nova Família
          </Button>
        )}
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
          <CardDescription>
            Filtre as famílias por responsável ou bairro
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Buscar por responsável"
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="w-full md:w-64">
              <select
                className="w-full h-10 px-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={neighborhoodFilter}
                onChange={(e) => setNeighborhoodFilter(e.target.value)}
              >
                <option value="all">Todos os bairros</option>
                {neighborhoods.map((neighborhood) => (
                  <option key={neighborhood} value={neighborhood}>
                    {neighborhood}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Famílias</CardTitle>
          <CardDescription>
            {filteredFamilies.length} família(s) encontrada(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="py-3 px-4 text-left font-medium text-gray-600">
                    Responsável
                  </th>
                  <th className="py-3 px-4 text-left font-medium text-gray-600">
                    Membros
                  </th>
                  <th className="py-3 px-4 text-left font-medium text-gray-600">
                    Bairro
                  </th>
                  <th className="py-3 px-4 text-left font-medium text-gray-600">
                    Data de Cadastro
                  </th>
                  <th className="py-3 px-4 text-right font-medium text-gray-600">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredFamilies.length > 0 ? (
                  filteredFamilies.map((family) => (
                    <tr key={family.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">{family.responsibleName}</td>
                      <td className="py-3 px-4">{family.membersCount}</td>
                      <td className="py-3 px-4">{family.neighborhood}</td>
                      <td className="py-3 px-4">
                        {family.createdAt.toLocaleDateString("pt-BR")}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              router.push(`/families/${family.id}`)
                            }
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
                                  router.push(`/families/${family.id}/edit`)
                                }
                              >
                                <Edit className="h-4 w-4" />
                                <span className="sr-only">Editar</span>
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteFamily(family.id)}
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
                    <td colSpan={5} className="py-6 text-center text-gray-500">
                      <Users className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                      <p>Nenhuma família encontrada</p>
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
