"use client"

import { Button } from "@/components/ui/button"
import { Lock, Sparkles, CheckCircle2 } from "lucide-react"
import Link from "next/link"

interface MembershipLockOverlayProps {
  title?: string
  description?: string
  benefits?: string[]
  ctaText?: string
  ctaHref?: string
  variant?: "full" | "inline" | "compact"
}

export function MembershipLockOverlay({
  title = "Membership Required",
  description = "Activate your membership to unlock full access to jobs, company details, and apply directly.",
  benefits = [
    "View full job descriptions",
    "See company names",
    "Apply to unlimited jobs",
    "Track application status",
  ],
  ctaText = "Activate Membership - ₹99/month",
  ctaHref = "/candidate/membership",
  variant = "full",
}: MembershipLockOverlayProps) {
  if (variant === "compact") {
    return (
      <div className="flex items-center justify-between gap-4 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-full">
            <Lock className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">{title}</p>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
        </div>
        <Button size="sm" asChild>
          <Link href={ctaHref}>Unlock</Link>
        </Button>
      </div>
    )
  }

  if (variant === "inline") {
    return (
      <div className="relative overflow-hidden rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 via-background to-accent/5 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="p-3 bg-primary/10 rounded-xl">
            <Lock className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">{title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{description}</p>
          </div>
          <Button asChild>
            <Link href={ctaHref}>
              <Sparkles className="h-4 w-4 mr-2" />
              {ctaText}
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="max-w-md mx-4 p-6 bg-card border border-border rounded-2xl shadow-2xl text-center">
        <div className="mx-auto w-16 h-16 flex items-center justify-center bg-primary/10 rounded-2xl mb-4">
          <Lock className="h-8 w-8 text-primary" />
        </div>

        <h2 className="text-xl font-bold text-foreground mb-2">{title}</h2>
        <p className="text-muted-foreground mb-6">{description}</p>

        {benefits.length > 0 && (
          <ul className="text-left space-y-2 mb-6">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0" />
                <span className="text-foreground">{benefit}</span>
              </li>
            ))}
          </ul>
        )}

        <Button className="w-full" size="lg" asChild>
          <Link href={ctaHref}>
            <Sparkles className="h-4 w-4 mr-2" />
            {ctaText}
          </Link>
        </Button>

        <p className="text-xs text-muted-foreground mt-4">
          Cancel anytime. No hidden fees.
        </p>
      </div>
    </div>
  )
}
