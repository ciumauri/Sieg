"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useCallback } from "react"
import { useAuth } from "./auth-context"

export interface Notification {
  id: string
  type: "referral_new" | "referral_accepted" | "referral_rejected" | "referral_completed" | "referral_in_progress"
  title: string
  message: string
  timestamp: Date
  read: boolean
  userId: string
  data?: {
    referralId?: string
    childId?: string
    childName?: string
    familyId?: string
    familyName?: string
    psychologistName?: string
    socialWorkerName?: string
  }
}

interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  addNotification: (notification: Omit<Notification, "id" | "timestamp" | "read">) => void
  markAsRead: (notificationId: string) => void
  markAllAsRead: () => void
  clearNotifications: () => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

// Dados de exemplo de notificações
const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "referral_new",
    title: "Novo encaminhamento recebido",
    message: "Você recebeu um encaminhamento para Pedro Oliveira",
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutos atrás
    read: false,
    userId: "3", // ID do psicólogo
    data: {
      referralId: "1",
      childId: "m3",
      childName: "Pedro Oliveira",
      familyId: "1",
      familyName: "Família Oliveira",
      socialWorkerName: "Maria Silva",
    },
  },
  {
    id: "2",
    type: "referral_accepted",
    title: "Encaminhamento aceito",
    message: "Dr. João Santos aceitou o encaminhamento de Ana Oliveira",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 horas atrás
    read: true,
    userId: "2", // ID do assistente social
    data: {
      referralId: "2",
      childId: "m4",
      childName: "Ana Oliveira",
      familyId: "1",
      familyName: "Família Oliveira",
      psychologistName: "Dr. João Santos",
    },
  },
]

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>([])

  // Carregar notificações do usuário ao fazer login
  useEffect(() => {
    if (user) {
      // Simular carregamento de notificações do servidor
      const userNotifications = mockNotifications.filter((n) => n.userId === user.id)
      setNotifications(userNotifications)
    } else {
      setNotifications([])
    }
  }, [user])

  const unreadCount = notifications.filter((n) => !n.read).length

  const addNotification = useCallback((notification: Omit<Notification, "id" | "timestamp" | "read">) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false,
    }

    setNotifications((prev) => [newNotification, ...prev])

    // Aqui você poderia enviar a notificação para o servidor
    // ou usar WebSockets para notificações em tempo real
  }, [])

  const markAsRead = useCallback((notificationId: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n)))
  }, [])

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const clearNotifications = useCallback(() => {
    setNotifications([])
  }, [])

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        clearNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error("useNotifications must be used within a NotificationProvider")
  }
  return context
}
