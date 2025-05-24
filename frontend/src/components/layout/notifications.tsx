"use client"

import { useState } from "react"
import { Bell, Brain, UserCheck, UserX, CheckCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useNotifications } from "@/contexts/notification-context"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

const NOTIFICATION_ICONS = {
  referral_new: Brain,
  referral_accepted: UserCheck,
  referral_rejected: UserX,
  referral_completed: CheckCircle,
  referral_in_progress: Clock,
}

const NOTIFICATION_COLORS = {
  referral_new: "text-blue-600",
  referral_accepted: "text-green-600",
  referral_rejected: "text-red-600",
  referral_completed: "text-gray-600",
  referral_in_progress: "text-yellow-600",
}

export function Notifications() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications()
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  const handleNotificationClick = (notification: (typeof notifications)[0]) => {
    markAsRead(notification.id)

    // Navegar para a página relevante baseado no tipo de notificação
    if (notification.type === "referral_new" && notification.data?.childId) {
      router.push(
        `/psychological-notes?childId=${notification.data.childId}&referralId=${notification.data.referralId}`,
      )
    } else if (notification.data?.familyId) {
      router.push(`/social-notes?familyId=${notification.data.familyId}`)
    }

    setIsOpen(false)
  }

  const formatTimestamp = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - new Date(date).getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return "Agora mesmo"
    if (minutes < 60) return `${minutes} min atrás`
    if (hours < 24) return `${hours}h atrás`
    if (days < 7) return `${days}d atrás`

    return new Date(date).toLocaleDateString("pt-BR")
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
            >
              {unreadCount > 9 ? "9+" : unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-96">
        <DropdownMenuLabel className="flex items-center justify-between">
          <span>Notificações</span>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.preventDefault()
                markAllAsRead()
              }}
              className="text-xs h-auto py-1 px-2"
            >
              Marcar todas como lidas
            </Button>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <ScrollArea className="h-[400px]">
          {notifications.length === 0 ? (
            <div className="p-4 text-center text-sm text-gray-500">Nenhuma notificação</div>
          ) : (
            notifications.map((notification) => {
              const Icon = NOTIFICATION_ICONS[notification.type]
              const colorClass = NOTIFICATION_COLORS[notification.type]

              return (
                <DropdownMenuItem
                  key={notification.id}
                  className={cn("flex items-start gap-3 p-4 cursor-pointer", !notification.read && "bg-blue-50")}
                  onClick={() => handleNotificationClick(notification)}
                >
                  <div className={cn("mt-0.5", colorClass)}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">{notification.title}</p>
                    <p className="text-sm text-gray-600">{notification.message}</p>
                    <p className="text-xs text-gray-400">{formatTimestamp(notification.timestamp)}</p>
                  </div>
                  {!notification.read && <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />}
                </DropdownMenuItem>
              )
            })
          )}
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
