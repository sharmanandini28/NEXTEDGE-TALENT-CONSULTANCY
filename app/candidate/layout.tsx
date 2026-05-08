"use client"

import { AuthProvider } from "@/lib/contexts/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function CandidateLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <DashboardLayout role="candidate">{children}</DashboardLayout>
    </AuthProvider>
  )
}
