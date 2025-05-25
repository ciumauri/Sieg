"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface ResponsibleFormData {
  name: string;
  cpf: string;
  phone: string;
  address: string;
}

interface Step1Props {
  data: ResponsibleFormData;
  onDataChange: (data: ResponsibleFormData) => void;
  onNext: () => void;
}

export function Step1Responsible({ data, onDataChange, onNext }: Step1Props) {
  const [formData, setFormData] = useState<ResponsibleFormData>(data);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  // Atualizar o estado local quando os dados externos mudarem
  useEffect(() => {
    setFormData(data);
  }, [data]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // Formatação específica para CPF
    if (name === "cpf") {
      const formattedCpf = formatCPF(value);
      setFormData({ ...formData, [name]: formattedCpf });
      return;
    }

    // Formatação específica para telefone
    if (name === "phone") {
      const formattedPhone = formatPhone(value);
      setFormData({ ...formData, [name]: formattedPhone });
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  const formatCPF = (value: string) => {
    // Remove todos os caracteres não numéricos
    const numericValue = value.replace(/\D/g, "");

    // Limita a 11 dígitos
    const limitedValue = numericValue.slice(0, 11);

    // Aplica a máscara de CPF: 000.000.000-00
    if (limitedValue.length <= 3) {
      return limitedValue;
    } else if (limitedValue.length <= 6) {
      return `${limitedValue.slice(0, 3)}.${limitedValue.slice(3)}`;
    } else if (limitedValue.length <= 9) {
      return `${limitedValue.slice(0, 3)}.${limitedValue.slice(
        3,
        6
      )}.${limitedValue.slice(6)}`;
    } else {
      return `${limitedValue.slice(0, 3)}.${limitedValue.slice(
        3,
        6
      )}.${limitedValue.slice(6, 9)}-${limitedValue.slice(9)}`;
    }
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

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Nome é obrigatório";
    }

    if (!formData.cpf.trim()) {
      newErrors.cpf = "CPF é obrigatório";
    } else if (formData.cpf.replace(/\D/g, "").length !== 11) {
      newErrors.cpf = "CPF deve conter 11 dígitos";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Telefone é obrigatório";
    } else if (formData.phone.replace(/\D/g, "").length < 10) {
      newErrors.phone = "Telefone inválido";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Endereço é obrigatório";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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
                1. Dados do Responsável
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Informe os dados do responsável pela família.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nome completo</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Digite o nome completo"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs">{errors.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="cpf">CPF</Label>
                <Input
                  id="cpf"
                  name="cpf"
                  placeholder="000.000.000-00"
                  value={formData.cpf}
                  onChange={handleChange}
                  className={errors.cpf ? "border-red-500" : ""}
                />
                {errors.cpf && (
                  <p className="text-red-500 text-xs">{errors.cpf}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Telefone</Label>
              <Input
                id="phone"
                name="phone"
                placeholder="(00) 00000-0000"
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? "border-red-500" : ""}
              />
              {errors.phone && (
                <p className="text-red-500 text-xs">{errors.phone}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Endereço</Label>
              <Input
                id="address"
                name="address"
                placeholder="Rua, número, bairro, cidade"
                value={formData.address}
                onChange={handleChange}
                className={errors.address ? "border-red-500" : ""}
              />
              {errors.address && (
                <p className="text-red-500 text-xs">{errors.address}</p>
              )}
            </div>

            <div className="flex justify-end">
              <Button type="submit">Próxima etapa</Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
