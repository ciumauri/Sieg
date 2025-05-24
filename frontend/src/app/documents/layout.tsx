import type React from "react"
import { ProtectedLayout } from "@/components/layout/protected-layout"

export default function DocumentsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <ProtectedLayout>{children}</ProtectedLayout>
}
