"use client"

import { cn } from "@/lib/utils"
import { IndianRupee, Gift, Percent, Info } from "lucide-react"

export type FeeType = "free" | "fixed" | "flat" | "percentage" | "slab" | "partner"

interface FeeBadgeProps {
  type: FeeType
  amount?: string
  className?: string
}

const feeConfig: Record<FeeType, { icon: typeof IndianRupee; className: string }> = {
  free: {
    icon: Gift,
    className: "bg-success/10 text-success border-success/20"
  },
  fixed: {
    icon: IndianRupee,
    className: "bg-accent/10 text-accent border-accent/20"
  },
  flat: {
    icon: IndianRupee,
    className: "bg-accent/10 text-accent border-accent/20"
  },
  percentage: {
    icon: Percent,
    className: "bg-primary/10 text-primary border-primary/20"
  },
  slab: {
    icon: Percent,
    className: "bg-primary/10 text-primary border-primary/20"
  },
  partner: {
    icon: Info,
    className: "bg-muted text-muted-foreground border-border"
  }
}

const feeLabels: Record<FeeType, (amount?: string) => string> = {
  free: () => "Free",
  fixed: (amount) => amount || "Fee after joining",
  flat: (amount) => amount || "Fee after joining",
  percentage: (amount) => amount || "% CTC after offer",
  slab: (amount) => amount || "Slab fee after offer",
  partner: () => "Partner fee disclosed"
}

export function FeeBadge({ type, amount, className }: FeeBadgeProps) {
  const config = feeConfig[type]
  const Icon = config.icon

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        config.className,
        className
      )}
    >
      <Icon className="h-3 w-3" />
      {feeLabels[type](amount)}
    </span>
  )
}
