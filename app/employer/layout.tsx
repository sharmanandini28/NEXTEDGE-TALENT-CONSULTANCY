"use client"

import { AuthProvider } from "@/lib/contexts/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function EmployerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <DashboardLayout role="employer">{children}</DashboardLayout>
    </AuthProvider>
  )
}
