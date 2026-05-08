"use client"

import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { useAuth, type UserRole } from "@/lib/contexts/auth-context"
import { cn } from "@/lib/utils"

interface DashboardLayoutProps {
  children: React.ReactNode
  role: UserRole
  className?: string
}

export function DashboardLayout({
  children,
  role,
  className,
}: DashboardLayoutProps) {
  const { user } = useAuth()

  // Use auth context user info if available, otherwise use defaults
  const userName = user?.name || "User"
  const userEmail = user?.email || "user@example.com"

  return (
    <div className="min-h-screen bg-background flex">
      {role && (
        <DashboardSidebar
          role={role}
          userName={userName}
          userEmail={userEmail}
        />
      )}
      <main
        className={cn(
          "flex-1 min-h-screen",
          role ? "lg:pl-0" : "",
          className
        )}
      >
        <div className="container mx-auto px-4 py-6 lg:px-8 pt-16 lg:pt-6">
          {children}
        </div>
      </main>
    </div>
  )
}
