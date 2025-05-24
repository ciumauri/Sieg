"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, Search, Edit, Trash2, UserCog } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import type { User } from "@/types"

// Dados de exemplo
const mockUsers: User[] = [
  {
    id: "1",
    name: "André Souza",
    email: "admin@sieg.com",
    role: "admin",
    createdAt: new Date(2023, 5, 15),
  },
  {
    id: "2",
    name: "Maria Silva",
    email: "social@sieg.com",
    role: "social_worker",
    createdAt: new Date(2023, 6, 20),
  },
  {
    id: "3",
    name: "João Santos",
    email: "psi@sieg.com",
    role: "psychologist",
    createdAt: new Date(2023, 7, 10),
  },
  {
    id: "4",
    name: "Carla Oliveira",
    email: "carla@sieg.com",
    role: "social_worker",
    createdAt: new Date(2023, 8, 5),
  },
  {
    id: "5",
    name: "Roberto Almeida",
    email: "roberto@sieg.com",
    role: "psychologist",
    createdAt: new Date(2023, 9, 12),
  },
]

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState<string>("all")
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  // Verificar se o usuário é administrador
  useEffect(() => {
    if (user && user.role !== "admin") {
      router.push("/dashboard")
    }
  }, [user, router])

  // Carregar usuários
  useEffect(() => {
    // Simulando carregamento de dados
    const loadUsers = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500))
      setUsers(mockUsers)
    }

    loadUsers()
  }, [])

  // Filtrar usuários
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesRole = roleFilter === "all" || user.role === roleFilter

    return matchesSearch && matchesRole
  })

  const handleDeleteUser = (userId: string) => {
    // Simulando exclusão
    setUsers(users.filter((user) => user.id !== userId))

    toast({
      title: "Usuário excluído",
      description: "O usuário foi removido com sucesso.",
    })
  }

  const getRoleName = (role: string): string => {
    switch (role) {
      case "admin":
        return "Administrador"
      case "social_worker":
        return "Assistente Social"
      case "psychologist":
        return "Psicólogo"
      default:
        return role
    }
  }

  const getRoleBadgeColor = (role: string): string => {
    switch (role) {
      case "admin":
        return "bg-purple-100 text-purple-800"
      case "social_worker":
        return "bg-blue-100 text-blue-800"
      case "psychologist":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (user?.role !== "admin") {
    return null
  }

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gerenciamento de Usuários</h1>
          <p className="text-gray-600">Gerencie os usuários do sistema</p>
        </div>

        <Button onClick={() => router.push("/users/new")}>
          <Plus className="h-4 w-4 mr-2" />
          Adicionar Usuário
        </Button>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
          <CardDescription>Filtre os usuários por nome, email ou perfil</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Buscar por nome ou email"
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="w-full md:w-64">
              <select
                className="w-full h-10 px-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
              >
                <option value="all">Todos os perfis</option>
                <option value="admin">Administrador</option>
                <option value="social_worker">Assistente Social</option>
                <option value="psychologist">Psicólogo</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Usuários</CardTitle>
          <CardDescription>{filteredUsers.length} usuário(s) encontrado(s)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="py-3 px-4 text-left font-medium text-gray-600">Nome</th>
                  <th className="py-3 px-4 text-left font-medium text-gray-600">Email</th>
                  <th className="py-3 px-4 text-left font-medium text-gray-600">Perfil</th>
                  <th className="py-3 px-4 text-left font-medium text-gray-600">Data de Cadastro</th>
                  <th className="py-3 px-4 text-right font-medium text-gray-600">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <tr key={user.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">{user.name}</td>
                      <td className="py-3 px-4">{user.email}</td>
                      <td className="py-3 px-4">
                        <Badge variant="outline" className={getRoleBadgeColor(user.role)}>
                          {getRoleName(user.role)}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">{user.createdAt.toLocaleDateString("pt-BR")}</td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                            <span className="sr-only">Editar</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteUser(user.id)}
                            className="text-red-600 hover:text-red-800 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Excluir</span>
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-gray-500">
                      <UserCog className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                      <p>Nenhum usuário encontrado</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
