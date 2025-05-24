"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Users, MapPin, Calendar, Phone, Home } from "lucide-react"
import type { Family } from "@/types"

interface FamilyDetailsProps {
  family: Family
}

export function FamilyDetails({ family }: FamilyDetailsProps) {
  // Encontrar o membro responsável
  const responsibleMember = family.members.find((member) => member.relationship === "responsavel")

  // Calcular a idade de um membro
  const calculateAge = (birthDate: Date): number => {
    const today = new Date()
    const birth = new Date(birthDate)
    let age = today.getFullYear() - birth.getFullYear()

    // Ajustar a idade se ainda não fez aniversário este ano
    if (
      today.getMonth() < birth.getMonth() ||
      (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())
    ) {
      age--
    }

    return age
  }

  // Formatar data
  const formatDate = (date: Date): string => {
    return new Date(date).toLocaleDateString("pt-BR")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Dados da Família</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Informações Básicas */}
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Informações Básicas</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Nome da Família</p>
                  <p className="text-base">{family.responsibleName}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Endereço</p>
                  <p className="text-base">{family.address}</p>
                  <p className="text-sm text-gray-600">
                    {family.neighborhood} - CEP: {family.cep}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Data de Cadastro</p>
                  <p className="text-base">{formatDate(family.createdAt)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Responsável */}
          {responsibleMember && (
            <div className="flex-1">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Responsável</h3>
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="h-16 w-16 bg-indigo-100">
                  <AvatarFallback className="text-indigo-700">
                    {responsibleMember.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()
                      .substring(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-gray-900">{responsibleMember.name}</p>
                  <p className="text-sm text-gray-600">
                    {responsibleMember.birthDate && `${calculateAge(responsibleMember.birthDate)} anos`}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {responsibleMember.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Telefone</p>
                      <p className="text-base">{responsibleMember.phone}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Composição Familiar */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Composição Familiar</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {family.members.map((member) => (
              <div key={member.id} className="p-4 border rounded-lg flex items-start gap-3">
                <Avatar className="h-10 w-10 bg-indigo-100">
                  <AvatarFallback className="text-indigo-700">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()
                      .substring(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-gray-900">{member.name}</p>
                    <Badge variant="outline" className="bg-gray-100">
                      {member.relationship === "responsavel"
                        ? "Responsável"
                        : member.relationship === "conjuge"
                          ? "Cônjuge"
                          : member.relationship === "filho"
                            ? "Filho(a)"
                            : member.relationship === "irmao"
                              ? "Irmão/Irmã"
                              : member.relationship === "avo"
                                ? "Avô/Avó"
                                : "Outro"}
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-600 mt-1">
                    {member.birthDate && (
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(member.birthDate)} ({calculateAge(member.birthDate)} anos)
                      </span>
                    )}
                    {member.phone && (
                      <span className="flex items-center gap-1 mt-1">
                        <Phone className="h-3 w-3" />
                        {member.phone}
                      </span>
                    )}
                    {member.isChild && member.school && (
                      <span className="flex items-center gap-1 mt-1">
                        <Home className="h-3 w-3" />
                        {member.school} - {member.grade}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
