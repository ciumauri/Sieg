"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  UsersRound,
  FileText,
  Heart,
  Download,
  BarChart3,
  Settings,
  UserPlus,
} from "lucide-react";
import { useAuth } from "@/contexts/auth-context";

const stats = [
  {
    title: "Famílias Cadastradas",
    value: "234",
    icon: UsersRound,
    color: "bg-blue-500",
  },
  {
    title: "Usuários Ativos",
    value: "17",
    icon: Users,
    color: "bg-green-500",
  },
  {
    title: "Documentos Pendentes",
    value: "42",
    icon: FileText,
    color: "bg-yellow-500",
  },
  {
    title: "Famílias Assistidas",
    value: "127",
    icon: Heart,
    color: "bg-pink-500",
  },
];

const quickActions = [
  {
    title: "Gestão de Usuários",
    description: "Acessar",
    icon: Users,
    href: "/users",
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Relatórios",
    description: "Acessar",
    icon: BarChart3,
    href: "/reports",
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Exportação de Dados",
    description: "Acessar",
    icon: Download,
    href: "/export",
    color: "bg-yellow-100 text-yellow-700",
  },
];

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Associação Égide"
              width={48}
              height={48}
              className="object-contain"
            />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {user?.role === "admin" ? "Painel Administrativo" : "Dashboard"}
              </h1>
              <p className="text-gray-600">
                {user?.role === "admin"
                  ? "Resumo dos principais indicadores do sistema"
                  : "Visão geral das suas atividades"}
              </p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Exportar Dados
          </Button>
          <Button size="sm">
            <BarChart3 className="w-4 h-4 mr-2" />
            Relatórios
          </Button>
          {user?.role === "admin" && (
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Configurações
            </Button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      {stat.title}
                    </p>
                    <p className="text-3xl font-bold text-gray-900">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.color}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      {user?.role === "admin" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Card
                key={action.title}
                className="cursor-pointer hover:shadow-md transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg ${action.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {action.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {action.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Atividade Recente</CardTitle>
          <CardDescription>Últimas ações realizadas no sistema</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <div className="p-2 bg-blue-100 rounded-full">
                <UserPlus className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Nova família cadastrada</p>
                <p className="text-xs text-gray-600">
                  Família Silva - há 2 horas
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <div className="p-2 bg-green-100 rounded-full">
                <FileText className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Documento aprovado</p>
                <p className="text-xs text-gray-600">
                  RG - Família Santos - há 4 horas
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <div className="p-2 bg-yellow-100 rounded-full">
                <Heart className="w-4 h-4 text-yellow-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">
                  Atendimento social registrado
                </p>
                <p className="text-xs text-gray-600">
                  Família Oliveira - há 6 horas
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
