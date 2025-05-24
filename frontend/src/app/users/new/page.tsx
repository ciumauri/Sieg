"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { UserForm } from "@/components/users/user-form"
import { useAuth } from "@/contexts/auth-context"

export default function NewUserPage() {
  const { user } = useAuth()
  const router = useRouter()

  // Verificar se o usuário é administrador
  useEffect(() => {
    if (user && user.role !== "admin") {
      router.push("/dashboard")
    }
  }, [user, router])

  if (user?.role !== "admin") {
    return null
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <Button variant="ghost" size="sm" className="gap-1 text-gray-600" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Button>
      </div>

      <UserForm />
    </div>
  )
}
