"use client"

import { AuthProvider } from "@/lib/contexts/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <DashboardLayout role="admin">{children}</DashboardLayout>
    </AuthProvider>
  )
}
