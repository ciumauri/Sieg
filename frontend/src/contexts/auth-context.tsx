"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { User } from "@/types"

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simular verificação de token armazenado
    const storedUser = localStorage.getItem("sieg-user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simular autenticação
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Usuários de exemplo
    const mockUsers: User[] = [
      {
        id: "1",
        name: "André Souza",
        email: "admin@sieg.com",
        role: "admin",
        createdAt: new Date(),
      },
      {
        id: "2",
        name: "Maria Silva",
        email: "social@sieg.com",
        role: "social_worker",
        createdAt: new Date(),
      },
      {
        id: "3",
        name: "João Santos",
        email: "psi@sieg.com",
        role: "psychologist",
        createdAt: new Date(),
      },
    ]

    const foundUser = mockUsers.find((u) => u.email === email && password === "123456")

    if (foundUser) {
      setUser(foundUser)
      localStorage.setItem("sieg-user", JSON.stringify(foundUser))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("sieg-user")
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
