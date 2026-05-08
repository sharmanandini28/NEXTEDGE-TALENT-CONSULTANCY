"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  LayoutDashboard,
  Briefcase,
  Settings,
  FileText,
  CreditCard,
  HelpCircle,
  Menu,
  LogOut,
  Building2,
  Users,
  Plus,
  Calendar,
  ClipboardList,
  Shield,
  FileCheck,
  History,
  UserCircle,
  Sparkles,
} from "lucide-react"

type UserRole = "candidate" | "employer" | "admin"

interface SidebarItem {
  label: string
  href: string
  icon: typeof LayoutDashboard
  badge?: string
}

const candidateNavItems: SidebarItem[] = [
  { label: "Dashboard", href: "/candidate/dashboard", icon: LayoutDashboard },
  { label: "My Jobs", href: "/candidate/jobs", icon: Briefcase },
  { label: "Preferences", href: "/candidate/preferences", icon: Settings },
  { label: "Applications", href: "/candidate/applications", icon: FileText, badge: "3" },
  { label: "Membership", href: "/candidate/membership", icon: Sparkles },
  { label: "Agreements", href: "/candidate/agreements", icon: FileCheck },
  { label: "Payments", href: "/candidate/payments", icon: CreditCard },
  { label: "Support", href: "/contact", icon: HelpCircle },
]

const employerNavItems: SidebarItem[] = [
  { label: "Dashboard", href: "/employer/dashboard", icon: LayoutDashboard },
  { label: "Submit Job", href: "/employer/jobs/new", icon: Plus },
  { label: "My Jobs", href: "/employer/jobs", icon: Briefcase, badge: "5" },
  { label: "Candidates", href: "/employer/candidates", icon: Users, badge: "2" },
  { label: "Interviews", href: "/employer/interviews", icon: Calendar },
  { label: "Company Profile", href: "/employer/profile", icon: Building2 },
  { label: "Support", href: "/contact", icon: HelpCircle },
]

const adminNavItems: SidebarItem[] = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Pending Jobs", href: "/admin/jobs/pending", icon: ClipboardList, badge: "8" },
  { label: "Applications", href: "/admin/applications", icon: FileText, badge: "12" },
  { label: "Candidates", href: "/admin/candidates", icon: Users },
  { label: "Employers", href: "/admin/employers", icon: Building2 },
  { label: "Payments", href: "/admin/payments", icon: CreditCard },
  { label: "Agreements", href: "/admin/agreements", icon: FileCheck },
  { label: "Legal Pages", href: "/admin/legal", icon: Shield },
  { label: "Audit Logs", href: "/admin/audit", icon: History },
]

interface DashboardSidebarProps {
  role: UserRole
  userName?: string
  userEmail?: string
}

export function DashboardSidebar({
  role,
  userName = "User",
  userEmail = "user@example.com",
}: DashboardSidebarProps) {
  const pathname = usePathname()

  const navItems =
    role === "candidate"
      ? candidateNavItems
      : role === "employer"
      ? employerNavItems
      : adminNavItems

  const roleLabel =
    role === "candidate"
      ? "Candidate"
      : role === "employer"
      ? "Employer"
      : "Admin"

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-4 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">NE</span>
          </div>
          <div>
            <span className="font-bold text-sidebar-foreground text-sm">
              NEXTEDGE
            </span>
            <span className="text-[10px] text-muted-foreground block -mt-0.5">
              {roleLabel} Portal
            </span>
          </div>
        </Link>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <UserCircle className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">
              {userName}
            </p>
            <p className="text-xs text-muted-foreground truncate">{userEmail}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 py-4">
        <nav className="px-2 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                )}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span
                    className={cn(
                      "px-2 py-0.5 text-xs font-semibold rounded-full",
                      isActive
                        ? "bg-sidebar-primary-foreground/20 text-sidebar-primary-foreground"
                        : "bg-primary/10 text-primary"
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>
      </ScrollArea>

      {/* Logout */}
      <div className="p-4 border-t border-sidebar-border">
        <Button
          variant="ghost"
          className="w-full justify-start text-muted-foreground hover:text-foreground"
          asChild
        >
          <Link href="/login">
            <LogOut className="h-5 w-5 mr-3" />
            Logout
          </Link>
        </Button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile Sidebar */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden fixed top-4 left-4 z-50"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-0 bg-sidebar">
          <SidebarContent />
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col bg-sidebar border-r border-sidebar-border h-screen sticky top-0">
        <SidebarContent />
      </aside>
    </>
  )
}
