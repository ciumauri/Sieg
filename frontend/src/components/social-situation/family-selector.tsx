"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Search, Users } from "lucide-react"
import { Input } from "@/components/ui/input"

interface Family {
  id: string
  name: string
  responsibleName: string
  neighborhood: string
  membersCount: number
}

interface FamilySelectorProps {
  onFamilySelect: (familyId: string, familyName: string) => void
}

// Dados de exemplo
const mockFamilies: Family[] = [
  {
    id: "1",
    name: "Família Oliveira",
    responsibleName: "Maria Oliveira",
    neighborhood: "Centro",
    membersCount: 4,
  },
  {
    id: "2",
    name: "Família Silva",
    responsibleName: "João Silva",
    neighborhood: "Vila Nova",
    membersCount: 3,
  },
  {
    id: "3",
    name: "Família Santos",
    responsibleName: "Ana Santos",
    neighborhood: "Jardim América",
    membersCount: 5,
  },
  {
    id: "4",
    name: "Família Pereira",
    responsibleName: "Carlos Pereira",
    neighborhood: "São José",
    membersCount: 2,
  },
  {
    id: "5",
    name: "Família Costa",
    responsibleName: "Fernanda Costa",
    neighborhood: "Bela Vista",
    membersCount: 6,
  },
]

export function FamilySelector({ onFamilySelect }: FamilySelectorProps) {
  const [families, setFamilies] = useState<Family[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>("")
  const [isLoading, setIsLoading] = useState(true)

  // Carregar famílias
  useEffect(() => {
    const loadFamilies = async () => {
      setIsLoading(true)
      // Simulando carregamento de dados
      await new Promise((resolve) => setTimeout(resolve, 800))
      setFamilies(mockFamilies)
      setIsLoading(false)
    }

    loadFamilies()
  }, [])

  // Filtrar famílias com base no termo de busca
  const filteredFamilies = families.filter(
    (family) =>
      family.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      family.responsibleName.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleFamilySelect = (familyId: string) => {
    setSelectedFamilyId(familyId)
  }

  const handleContinue = () => {
    if (selectedFamilyId) {
      const selectedFamily = families.find((family) => family.id === selectedFamilyId)
      if (selectedFamily) {
        onFamilySelect(selectedFamilyId, selectedFamily.name)
      }
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Selecionar Família</CardTitle>
        <CardDescription>Selecione a família para registrar a situação social</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Buscar por nome da família ou responsável"
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            </div>
          ) : filteredFamilies.length > 0 ? (
            <div className="space-y-4">
              <Label>Famílias Encontradas</Label>
              <div className="space-y-2">
                {filteredFamilies.map((family) => (
                  <div
                    key={family.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedFamilyId === family.id
                        ? "border-indigo-600 bg-indigo-50"
                        : "border-gray-200 hover:bg-gray-50"
                    }`}
                    onClick={() => handleFamilySelect(family.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-100 rounded-full">
                          <Users className="h-5 w-5 text-indigo-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{family.name}</p>
                          <p className="text-sm text-gray-600">
                            Responsável: {family.responsibleName} | Bairro: {family.neighborhood}
                          </p>
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">{family.membersCount} membros</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <Users className="h-12 w-12 mx-auto text-gray-300 mb-2" />
              <p className="text-gray-500">Nenhuma família encontrada</p>
              <p className="text-gray-400 text-sm">Tente outro termo de busca</p>
            </div>
          )}

          <div className="pt-4">
            <Button
              onClick={handleContinue}
              className="w-full"
              disabled={!selectedFamilyId || filteredFamilies.length === 0}
            >
              Continuar
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
