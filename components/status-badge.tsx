"use client"

import { cn } from "@/lib/utils"
import { BadgeCheck, Clock, AlertCircle } from "lucide-react"

export type StatusType = "verified" | "pending" | "urgent" | "new"

interface StatusBadgeProps {
  status: StatusType
  className?: string
}

const statusConfig: Record<StatusType, { label: string; icon: typeof BadgeCheck; className: string }> = {
  verified: {
    label: "Verified",
    icon: BadgeCheck,
    className: "bg-success/10 text-success border-success/20"
  },
  pending: {
    label: "Pending",
    icon: Clock,
    className: "bg-warning/10 text-warning-foreground border-warning/20"
  },
  urgent: {
    label: "Urgent",
    icon: AlertCircle,
    className: "bg-destructive/10 text-destructive border-destructive/20"
  },
  new: {
    label: "New",
    icon: BadgeCheck,
    className: "bg-accent/10 text-accent border-accent/20"
  }
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status]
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
      {config.label}
    </span>
  )
}
