"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";

interface SocialSituationData {
  benefits: string[];
  housingType: string;
  housingCondition?: "good" | "regular" | "poor";
  income?: {
    amount: number;
    source: string[];
  };
  crasRegistration: boolean;
  crasRegistrationDate?: Date;
  hasWater: boolean;
  hasElectricity: boolean;
  hasSewage: boolean;
  hasGarbage: boolean;
  vulnerabilities?: string[];
  observations: string;
}

interface Step3Props {
  data: SocialSituationData;
  onDataChange: (data: SocialSituationData) => void;
  onNext: () => void;
  onPrevious: () => void;
}

const BENEFITS = [
  { id: "bolsa-familia", label: "Bolsa Família" },
  { id: "bpc", label: "BPC (Benefício de Prestação Continuada)" },
  { id: "auxilio-brasil", label: "Auxílio Brasil" },
  { id: "auxilio-emergencial", label: "Auxílio Emergencial" },
  { id: "tarifa-social", label: "Tarifa Social de Energia Elétrica" },
  { id: "peti", label: "PETI (Programa de Erradicação do Trabalho Infantil)" },
  { id: "outros", label: "Outros benefícios" },
];

const HOUSING_TYPES = [
  { value: "propria", label: "Casa Própria" },
  { value: "alugada", label: "Casa Alugada" },
  { value: "cedida", label: "Casa Cedida" },
  { value: "ocupacao", label: "Ocupação" },
  { value: "situacao-rua", label: "Situação de Rua" },
  { value: "abrigo", label: "Abrigo/Instituição" },
];

export function Step3Social({
  data,
  onDataChange,
  onNext,
  onPrevious,
}: Step3Props) {
  const [formData, setFormData] = useState<SocialSituationData>(data);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  // Atualizar o estado local quando os dados externos mudarem
  useEffect(() => {
    setFormData(data);
  }, [data]);

  const handleBenefitChange = (benefitId: string, checked: boolean) => {
    if (checked) {
      setFormData({
        ...formData,
        benefits: [...formData.benefits, benefitId],
      });
    } else {
      setFormData({
        ...formData,
        benefits: formData.benefits.filter((id) => id !== benefitId),
      });
    }
  };

  const handleHousingTypeChange = (value: string) => {
    setFormData({
      ...formData,
      housingType: value,
    });
  };

  const handleCrasRegistrationChange = (checked: boolean) => {
    setFormData({
      ...formData,
      crasRegistration: checked,
    });
  };

  const handleObservationsChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      observations: e.target.value,
    });
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.housingType) {
      newErrors.housingType = "Selecione o tipo de moradia";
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
                3. Situação Social
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Informe os benefícios sociais, tipo de moradia e outras
                informações relevantes.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-md font-medium text-gray-900 mb-2">
                  Benefícios Sociais
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {BENEFITS.map((benefit) => (
                    <div
                      key={benefit.id}
                      className="flex items-center space-x-2"
                    >
                      <Checkbox
                        id={benefit.id}
                        checked={formData.benefits.includes(benefit.id)}
                        onCheckedChange={(checked) =>
                          handleBenefitChange(benefit.id, checked === true)
                        }
                      />
                      <Label htmlFor={benefit.id} className="text-sm">
                        {benefit.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-md font-medium text-gray-900 mb-2">
                  Tipo de Moradia
                </h3>
                <RadioGroup
                  value={formData.housingType}
                  onValueChange={handleHousingTypeChange}
                  className="grid grid-cols-1 md:grid-cols-2 gap-3"
                >
                  {HOUSING_TYPES.map((type) => (
                    <div
                      key={type.value}
                      className="flex items-center space-x-2"
                    >
                      <RadioGroupItem value={type.value} id={type.value} />
                      <Label htmlFor={type.value} className="text-sm">
                        {type.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.housingType && (
                  <p className="text-red-500 text-xs">{errors.housingType}</p>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="crasRegistration"
                  checked={formData.crasRegistration}
                  onCheckedChange={(checked) =>
                    handleCrasRegistrationChange(checked === true)
                  }
                />
                <Label htmlFor="crasRegistration" className="text-sm">
                  Possui inscrição no CRAS (Centro de Referência de Assistência
                  Social)
                </Label>
              </div>

              <div className="space-y-2">
                <Label htmlFor="observations">Observações</Label>
                <Textarea
                  id="observations"
                  placeholder="Informações adicionais sobre a situação social da família..."
                  value={formData.observations}
                  onChange={handleObservationsChange}
                  rows={4}
                />
              </div>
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
