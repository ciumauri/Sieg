"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { UserPlus, X, User, Calendar, Phone, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { FamilyMember } from "@/types/family";

interface FamilyData {
  familyName: string;
  cep: string;
  address: string;
  neighborhood: string;
  members: FamilyMember[];
}

interface Step2Props {
  data: FamilyData;
  onDataChange: (data: FamilyData) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export function Step2Members({
  data,
  onDataChange,
  onNext,
  onPrevious,
}: Step2Props) {
  const [formData, setFormData] = useState<FamilyData>(data);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [currentMember, setCurrentMember] = useState<FamilyMember>({
    id: "",
    name: "",
    birthDate: new Date(),
    relationship: "",
    phone: "",
  });
  const [isAddingMember, setIsAddingMember] = useState(false);
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const { toast } = useToast();

  // Atualizar o estado local quando os dados externos mudarem
  useEffect(() => {
    setFormData(data);
  }, [data]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // Formatação específica para CEP
    if (name === "cep") {
      const formattedCep = formatCEP(value);
      setFormData({ ...formData, [name]: formattedCep });
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  const formatCEP = (value: string) => {
    // Remove todos os caracteres não numéricos
    const numericValue = value.replace(/\D/g, "");

    // Limita a 8 dígitos
    const limitedValue = numericValue.slice(0, 8);

    // Aplica a máscara de CEP: 00000-000
    if (limitedValue.length <= 5) {
      return limitedValue;
    } else {
      return `${limitedValue.slice(0, 5)}-${limitedValue.slice(5)}`;
    }
  };

  const handleMemberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // Formatação específica para telefone
    if (name === "phone") {
      const formattedPhone = formatPhone(value);
      setCurrentMember({ ...currentMember, [name]: formattedPhone });
      return;
    }

    if (name === "birthDate") {
      setCurrentMember({ ...currentMember, [name]: new Date(value) });
      return;
    }

    setCurrentMember({ ...currentMember, [name]: value });
  };

  const formatPhone = (value: string) => {
    // Remove todos os caracteres não numéricos
    const numericValue = value.replace(/\D/g, "");

    // Limita a 11 dígitos (com DDD)
    const limitedValue = numericValue.slice(0, 11);

    // Aplica a máscara de telefone: (00) 00000-0000
    if (limitedValue.length <= 2) {
      return `(${limitedValue}`;
    } else if (limitedValue.length <= 7) {
      return `(${limitedValue.slice(0, 2)}) ${limitedValue.slice(2)}`;
    } else {
      return `(${limitedValue.slice(0, 2)}) ${limitedValue.slice(
        2,
        7
      )}-${limitedValue.slice(7)}`;
    }
  };

  const handleRelationshipChange = (value: string) => {
    setCurrentMember({ ...currentMember, relationship: value });
  };

  const validateMember = () => {
    const newErrors: Record<string, string> = {};

    if (!currentMember.name.trim()) {
      newErrors.memberName = "Nome é obrigatório";
    }

    if (!currentMember.birthDate) {
      newErrors.memberBirthDate = "Data de nascimento é obrigatória";
    }

    if (!currentMember.relationship) {
      newErrors.memberRelationship = "Parentesco é obrigatório";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.familyName.trim()) {
      newErrors.familyName = "Nome da família é obrigatório";
    }

    if (!formData.cep.trim()) {
      newErrors.cep = "CEP é obrigatório";
    } else if (formData.cep.replace(/\D/g, "").length !== 8) {
      newErrors.cep = "CEP deve conter 8 dígitos";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Endereço é obrigatório";
    }

    if (!formData.neighborhood.trim()) {
      newErrors.neighborhood = "Bairro é obrigatório";
    }

    if (formData.members.length === 0) {
      newErrors.members = "Adicione pelo menos um membro à família";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const addMember = () => {
    if (validateMember()) {
      const newMember = {
        ...currentMember,
        id: editingMemberId || Date.now().toString(),
      };

      let updatedMembers: FamilyMember[];

      if (editingMemberId) {
        // Atualizar membro existente
        updatedMembers = formData.members.map((member) =>
          member.id === editingMemberId ? newMember : member
        );
      } else {
        // Adicionar novo membro
        updatedMembers = [...formData.members, newMember];
      }

      setFormData({
        ...formData,
        members: updatedMembers,
      });

      // Limpar o formulário de membro
      setCurrentMember({
        id: "",
        name: "",
        birthDate: new Date(),
        relationship: "",
        phone: "",
      });

      setIsAddingMember(false);
      setEditingMemberId(null);

      toast({
        title: editingMemberId ? "Membro atualizado" : "Membro adicionado",
        description: editingMemberId
          ? "As informações do membro foram atualizadas com sucesso."
          : "O novo membro foi adicionado à família.",
      });
    }
  };

  const editMember = (member: FamilyMember) => {
    setCurrentMember({
      ...member,
      birthDate:
        member.birthDate instanceof Date
          ? member.birthDate
          : new Date(member.birthDate),
    });
    setEditingMemberId(member.id);
    setIsAddingMember(true);
  };

  const removeMember = (id: string) => {
    setFormData({
      ...formData,
      members: formData.members.filter((member) => member.id !== id),
    });

    toast({
      title: "Membro removido",
      description: "O membro foi removido da família.",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onDataChange(formData);
      onNext();
    } else {
      toast({
        title: "Formulário incompleto",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-1">
                2. Cadastro da Família
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Preencha as informações básicas da família e adicione membros
                conforme necessário.
              </p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="familyName">Nome da Família</Label>
                  <Input
                    id="familyName"
                    name="familyName"
                    placeholder="Ex: Oliveira"
                    value={formData.familyName}
                    onChange={handleChange}
                    className={errors.familyName ? "border-red-500" : ""}
                  />
                  {errors.familyName && (
                    <p className="text-red-500 text-xs">{errors.familyName}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cep">CEP</Label>
                  <Input
                    id="cep"
                    name="cep"
                    placeholder="00000-000"
                    value={formData.cep}
                    onChange={handleChange}
                    className={errors.cep ? "border-red-500" : ""}
                  />
                  {errors.cep && (
                    <p className="text-red-500 text-xs">{errors.cep}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="address">Endereço</Label>
                  <Input
                    id="address"
                    name="address"
                    placeholder="Rua, nº, complemento"
                    value={formData.address}
                    onChange={handleChange}
                    className={errors.address ? "border-red-500" : ""}
                  />
                  {errors.address && (
                    <p className="text-red-500 text-xs">{errors.address}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="neighborhood">Bairro</Label>
                  <Input
                    id="neighborhood"
                    name="neighborhood"
                    placeholder="Bairro"
                    value={formData.neighborhood}
                    onChange={handleChange}
                    className={errors.neighborhood ? "border-red-500" : ""}
                  />
                  {errors.neighborhood && (
                    <p className="text-red-500 text-xs">
                      {errors.neighborhood}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  Membros da Família
                </h3>
                {!isAddingMember && (
                  <Button
                    type="button"
                    onClick={() => setIsAddingMember(true)}
                    variant="outline"
                    size="sm"
                    className="gap-1"
                  >
                    <UserPlus className="h-4 w-4" />
                    Adicionar Membro
                  </Button>
                )}
              </div>

              {errors.members && (
                <p className="text-red-500 text-xs mb-2">{errors.members}</p>
              )}

              {isAddingMember ? (
                <div className="bg-gray-50 p-4 rounded-lg mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium text-gray-900">
                      {editingMemberId ? "Editar Membro" : "Novo Membro"}
                    </h4>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setIsAddingMember(false);
                        setEditingMemberId(null);
                        setCurrentMember({
                          id: "",
                          name: "",
                          birthDate: new Date(),
                          relationship: "",
                          phone: "",
                        });
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                      <Label htmlFor="memberName">Nome</Label>
                      <Input
                        id="memberName"
                        name="name"
                        placeholder="Nome do membro"
                        value={currentMember.name}
                        onChange={handleMemberChange}
                        className={errors.memberName ? "border-red-500" : ""}
                      />
                      {errors.memberName && (
                        <p className="text-red-500 text-xs">
                          {errors.memberName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="memberBirthDate">
                        Data de Nascimento
                      </Label>
                      <Input
                        id="memberBirthDate"
                        name="birthDate"
                        type="date"
                        value={
                          currentMember.birthDate instanceof Date
                            ? currentMember.birthDate
                                .toISOString()
                                .split("T")[0]
                            : currentMember.birthDate
                        }
                        onChange={handleMemberChange}
                        className={
                          errors.memberBirthDate ? "border-red-500" : ""
                        }
                      />
                      {errors.memberBirthDate && (
                        <p className="text-red-500 text-xs">
                          {errors.memberBirthDate}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                      <Label htmlFor="memberRelationship">Parentesco</Label>
                      <Select
                        value={currentMember.relationship}
                        onValueChange={handleRelationshipChange}
                      >
                        <SelectTrigger
                          id="memberRelationship"
                          className={
                            errors.memberRelationship ? "border-red-500" : ""
                          }
                        >
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="responsavel">
                            Responsável
                          </SelectItem>
                          <SelectItem value="conjuge">Cônjuge</SelectItem>
                          <SelectItem value="filho">Filho(a)</SelectItem>
                          <SelectItem value="irmao">Irmão/Irmã</SelectItem>
                          <SelectItem value="avo">Avô/Avó</SelectItem>
                          <SelectItem value="outro">Outro</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.memberRelationship && (
                        <p className="text-red-500 text-xs">
                          {errors.memberRelationship}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="memberPhone">Telefone</Label>
                      <Input
                        id="memberPhone"
                        name="phone"
                        placeholder="(00) 00000-0000"
                        value={currentMember.phone}
                        onChange={handleMemberChange}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button type="button" onClick={addMember}>
                      {editingMemberId ? "Atualizar" : "Adicionar"}
                    </Button>
                  </div>
                </div>
              ) : null}

              {formData.members.length > 0 ? (
                <div className="space-y-3">
                  {formData.members.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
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
                        <div>
                          <p className="font-medium text-gray-900">
                            {member.name}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-gray-600">
                            <span className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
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
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {currentMember.birthDate instanceof Date
                                ? currentMember.birthDate.toLocaleDateString(
                                    "pt-BR"
                                  )
                                : new Date(
                                    currentMember.birthDate
                                  ).toLocaleDateString("pt-BR")}
                            </span>
                            {member.phone && (
                              <span className="flex items-center gap-1">
                                <Phone className="h-3 w-3" />
                                {member.phone}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => editMember(member)}
                        >
                          Editar
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-800 hover:bg-red-50"
                          onClick={() => removeMember(member.id)}
                        >
                          Remover
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 bg-gray-50 rounded-lg">
                  <User className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                  <p className="text-gray-500">Nenhum membro adicionado</p>
                  <p className="text-gray-400 text-sm">
                    Clique em Adicionar Membro para incluir pessoas na família
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-between">
              <Button type="button" variant="outline" onClick={onPrevious}>
                Voltar
              </Button>
              <Button type="submit">Próxima etapa</Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
