"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { Menu, Sparkles } from "lucide-react"

type NavType = "public" | "candidate" | "employer" | "admin"

interface NavItem {
  label: string
  href: string
}

const publicNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Jobs", href: "/jobs" },
  { label: "Pricing", href: "/pricing" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "Feedback", href: "/feedback" },
  { label: "For Employers", href: "/for-employers" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

interface RoleBasedNavbarProps {
  type?: NavType
}

export function RoleBasedNavbar({ type = "public" }: RoleBasedNavbarProps) {
  const pathname = usePathname()

  // Don't show public navbar on dashboard routes
  if (
    pathname.startsWith("/candidate/") ||
    pathname.startsWith("/employer/") ||
    pathname.startsWith("/admin/")
  ) {
    return null
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">
                NE
              </span>
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-foreground">NEXTEDGE</span>
              <span className="text-[10px] text-muted-foreground block -mt-1">
                TALENT CONSULTANCY
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {publicNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                  pathname === item.href
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="hidden sm:flex" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button size="sm" className="hidden sm:flex" asChild>
              <Link href="/register/candidate">
                <Sparkles className="h-4 w-4 mr-1.5" />
                Join ₹99/month
              </Link>
            </Button>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col h-full">
                  {/* Logo */}
                  <div className="flex items-center gap-2 pb-6 border-b border-border">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                      <span className="text-primary-foreground font-bold text-sm">
                        NE
                      </span>
                    </div>
                    <div>
                      <span className="font-bold text-foreground">NEXTEDGE</span>
                      <span className="text-[10px] text-muted-foreground block -mt-1">
                        TALENT CONSULTANCY
                      </span>
                    </div>
                  </div>

                  {/* Nav Items */}
                  <nav className="flex-1 py-6 space-y-1">
                    {publicNavItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                          pathname === item.href
                            ? "text-primary bg-primary/10"
                            : "text-foreground hover:bg-muted"
                        )}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>

                  {/* CTA */}
                  <div className="space-y-2 pt-6 border-t border-border">
                    <Button variant="outline" className="w-full" asChild>
                      <Link href="/login">Login</Link>
                    </Button>
                    <Button className="w-full" asChild>
                      <Link href="/register/candidate">
                        <Sparkles className="h-4 w-4 mr-1.5" />
                        Join ₹99/month
                      </Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
