"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, X, Home, DollarSign, Building, AlertTriangle } from "lucide-react"
import type { SocialSituation } from "@/types"

interface SocialSituationDetailsProps {
  socialSituation: SocialSituation
}

export function SocialSituationDetails({ socialSituation }: SocialSituationDetailsProps) {
  // Formatar data
  const formatDate = (date: Date | undefined): string => {
    if (!date) return "Não informado"
    return new Date(date).toLocaleDateString("pt-BR")
  }

  // Formatar valor monetário
  const formatCurrency = (value: number): string => {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    })
  }

  // Obter rótulo para tipo de moradia
  const getHousingTypeLabel = (type: string): string => {
    const types: Record<string, string> = {
      propria: "Casa Própria",
      alugada: "Casa Alugada",
      cedida: "Casa Cedida",
      ocupacao: "Ocupação",
      "situacao-rua": "Situação de Rua",
      abrigo: "Abrigo/Instituição",
    }
    return types[type] || type
  }

  // Obter rótulo para condição de moradia
  const getHousingConditionLabel = (condition: string | undefined): string => {
    if (!condition) return "Não informado"

    const conditions: Record<string, string> = {
      good: "Boa",
      regular: "Regular",
      poor: "Precária",
    }
    return conditions[condition] || condition
  }

  // Obter rótulo para benefício
  const getBenefitLabel = (benefit: string): string => {
    const benefits: Record<string, string> = {
      "bolsa-familia": "Bolsa Família",
      bpc: "BPC (Benefício de Prestação Continuada)",
      "auxilio-brasil": "Auxílio Brasil",
      "auxilio-emergencial": "Auxílio Emergencial",
      "tarifa-social": "Tarifa Social de Energia Elétrica",
      peti: "PETI (Programa de Erradicação do Trabalho Infantil)",
      outros: "Outros benefícios",
    }
    return benefits[benefit] || benefit
  }

  // Obter rótulo para fonte de renda
  const getIncomeSourceLabel = (source: string): string => {
    const sources: Record<string, string> = {
      formal: "Trabalho Formal",
      informal: "Trabalho Informal",
      aposentadoria: "Aposentadoria",
      pensao: "Pensão",
      beneficios: "Benefícios Sociais",
      outros: "Outros",
    }
    return sources[source] || source
  }

  // Obter rótulo para vulnerabilidade
  const getVulnerabilityLabel = (vulnerability: string): string => {
    const vulnerabilities: Record<string, string> = {
      pobreza: "Pobreza Extrema",
      violencia: "Violência Doméstica",
      drogas: "Uso de Drogas",
      alcoolismo: "Alcoolismo",
      desemprego: "Desemprego",
      "saude-mental": "Problemas de Saúde Mental",
      deficiencia: "Pessoa com Deficiência",
      idoso: "Idoso Dependente",
    }
    return vulnerabilities[vulnerability] || vulnerability
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Situação Social</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Benefícios Sociais */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Benefícios Sociais</h3>
          {socialSituation.benefits.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {socialSituation.benefits.map((benefit) => (
                <Badge key={benefit} variant="outline" className="bg-blue-50 text-blue-700">
                  {getBenefitLabel(benefit)}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">Nenhum benefício registrado</p>
          )}
        </div>

        {/* Renda Familiar */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Renda Familiar</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-5 w-5 text-gray-500" />
                <p className="text-base font-medium">
                  {socialSituation.income?.amount
                    ? formatCurrency(socialSituation.income.amount)
                    : "Renda não informada"}
                </p>
              </div>
              {socialSituation.income?.source && socialSituation.income.source.length > 0 && (
                <div className="mt-2">
                  <p className="text-sm font-medium text-gray-700 mb-1">Fontes de Renda:</p>
                  <div className="flex flex-wrap gap-2">
                    {socialSituation.income.source.map((source) => (
                      <Badge key={source} variant="outline" className="bg-green-50 text-green-700">
                        {getIncomeSourceLabel(source)}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Moradia */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Moradia</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Home className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Tipo de Moradia</p>
                  <p className="text-base">{getHousingTypeLabel(socialSituation.housingType)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Building className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Condição da Moradia</p>
                  <p className="text-base">{getHousingConditionLabel(socialSituation.housingCondition)}</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Infraestrutura Básica:</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  {socialSituation.hasWater ? (
                    <Check className="h-4 w-4 text-green-600" />
                  ) : (
                    <X className="h-4 w-4 text-red-600" />
                  )}
                  <p className="text-sm">Água Encanada</p>
                </div>
                <div className="flex items-center gap-2">
                  {socialSituation.hasElectricity ? (
                    <Check className="h-4 w-4 text-green-600" />
                  ) : (
                    <X className="h-4 w-4 text-red-600" />
                  )}
                  <p className="text-sm">Energia Elétrica</p>
                </div>
                <div className="flex items-center gap-2">
                  {socialSituation.hasSewage ? (
                    <Check className="h-4 w-4 text-green-600" />
                  ) : (
                    <X className="h-4 w-4 text-red-600" />
                  )}
                  <p className="text-sm">Esgoto</p>
                </div>
                <div className="flex items-center gap-2">
                  {socialSituation.hasGarbage ? (
                    <Check className="h-4 w-4 text-green-600" />
                  ) : (
                    <X className="h-4 w-4 text-red-600" />
                  )}
                  <p className="text-sm">Coleta de Lixo</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CRAS */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">CRAS</h3>
          <div className="flex items-center gap-2 mb-2">
            {socialSituation.crasRegistration ? (
              <Check className="h-5 w-5 text-green-600" />
            ) : (
              <X className="h-5 w-5 text-red-600" />
            )}
            <p className="text-base">
              {socialSituation.crasRegistration ? "Possui inscrição no CRAS" : "Não possui inscrição no CRAS"}
            </p>
          </div>
          {socialSituation.crasRegistration && socialSituation.crasRegistrationDate && (
            <p className="text-sm text-gray-600 ml-7">
              Data de inscrição: {formatDate(socialSituation.crasRegistrationDate)}
            </p>
          )}
        </div>

        {/* Vulnerabilidades */}
        {socialSituation.vulnerabilities && socialSituation.vulnerabilities.length > 0 && (
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Vulnerabilidades</h3>
            <div className="flex flex-wrap gap-2">
              {socialSituation.vulnerabilities.map((vulnerability) => (
                <Badge key={vulnerability} variant="outline" className="bg-red-50 text-red-700">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  {getVulnerabilityLabel(vulnerability)}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Composição Familiar */}
        {socialSituation.familyComposition && (
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Composição Familiar</h3>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-700">{socialSituation.familyComposition}</p>
            </div>
          </div>
        )}

        {/* Observações */}
        {socialSituation.observations && (
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Observações</h3>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-700">{socialSituation.observations}</p>
            </div>
          </div>
        )}

        {/* Informações de Registro */}
        <div className="border-t pt-4 mt-6">
          <div className="flex flex-col md:flex-row md:justify-between text-sm text-gray-500">
            <p>Registrado por: {socialSituation.createdBy}</p>
            <p>Data: {formatDate(socialSituation.createdAt)}</p>
            {socialSituation.updatedAt && <p>Última atualização: {formatDate(socialSituation.updatedAt)}</p>}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
