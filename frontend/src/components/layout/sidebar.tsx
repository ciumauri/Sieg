"use client";

import type React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  UserPlus,
  UsersRound,
  Baby,
  Heart,
  FileText,
  MessageSquare,
  Brain,
  Eye,
  LogOut,
  Package,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/auth-context";
import type { UserRole } from "@/types";

interface MenuItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: UserRole[];
}

const menuItems: MenuItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: Home,
    roles: ["admin", "social_worker", "psychologist"],
  },
  {
    title: "Usuários",
    href: "/users",
    icon: Users,
    roles: ["admin"],
  },
  {
    title: "Famílias",
    href: "/families",
    icon: UsersRound,
    roles: ["admin", "social_worker"],
  },
  {
    title: "Nova Família",
    href: "/families/new",
    icon: UserPlus,
    roles: ["social_worker"],
  },
  {
    title: "Cadastro Criança",
    href: "/children/new",
    icon: Baby,
    roles: ["social_worker"],
  },
  {
    title: "Situação Social",
    href: "/social-situation",
    icon: Heart,
    roles: ["social_worker"],
  },
  {
    title: "Documentos",
    href: "/documents",
    icon: FileText,
    roles: ["social_worker", "psychologist"],
  },
  {
    title: "Atend. Social",
    href: "/social-notes",
    icon: MessageSquare,
    roles: ["social_worker"],
  },
  {
    title: "Anot. Psicológicas",
    href: "/psychological-notes",
    icon: Brain,
    roles: ["psychologist"],
  },
  {
    title: "Visualizar Cadastro",
    href: "/view-registration",
    icon: Eye,
    roles: ["admin", "social_worker", "psychologist"],
  },
  {
    title: "Doações",
    href: "/donations",
    icon: Package,
    roles: ["admin", "social_worker"],
  },
];

export function Sidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  const filteredMenuItems = menuItems.filter(
    (item) => user && item.roles.includes(user.role)
  );

  return (
    <div className="flex h-screen w-64 flex-col bg-white border-r border-gray-200">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-200">
        <div className="flex items-center justify-center w-10 h-10">
          <Image
            src="/logo.png"
            alt="Associação Égide"
            width={40}
            height={40}
            className="object-contain"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-gray-900">
            Associação
          </span>
          <span className="text-lg font-bold text-gray-900">Égide</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {filteredMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <Icon className="w-5 h-5" />
              {item.title}
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="w-8 h-8">
            <AvatarFallback className="bg-indigo-100 text-indigo-700">
              {user?.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {user?.name}
            </p>
            <p className="text-xs text-gray-500 capitalize">
              {user?.role === "admin"
                ? "Administrador"
                : user?.role === "social_worker"
                  ? "Assistente Social"
                  : "Psicólogo"}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={logout}
          className="w-full justify-start gap-2 text-gray-700 hover:text-gray-900"
        >
          <LogOut className="w-4 h-4" />
          Sair
        </Button>
      </div>
    </div>
  );
}
