"use client"

import { cn } from "@/lib/utils"
import {
  FileText,
  Search,
  UserCheck,
  Send,
  Calendar,
  CheckCircle2,
  Briefcase,
  Clock,
  XCircle,
} from "lucide-react"

type ApplicationStatus =
  | "applied"
  | "under_review"
  | "admin_screening"
  | "forwarded"
  | "interview_scheduled"
  | "selected"
  | "joined"
  | "rejected"

interface TimelineStep {
  status: ApplicationStatus
  label: string
  description?: string
  date?: string
  isActive?: boolean
  isCompleted?: boolean
  isRejected?: boolean
}

interface ApplicationTimelineProps {
  steps: TimelineStep[]
  variant?: "vertical" | "horizontal"
}

const statusIcons: Record<ApplicationStatus, typeof FileText> = {
  applied: FileText,
  under_review: Search,
  admin_screening: UserCheck,
  forwarded: Send,
  interview_scheduled: Calendar,
  selected: CheckCircle2,
  joined: Briefcase,
  rejected: XCircle,
}

export function ApplicationTimeline({
  steps,
  variant = "vertical",
}: ApplicationTimelineProps) {
  if (variant === "horizontal") {
    return (
      <div className="w-full overflow-x-auto pb-4">
        <div className="flex items-start min-w-max">
          {steps.map((step, index) => {
            const Icon = statusIcons[step.status]
            return (
              <div
                key={step.status}
                className="flex items-center"
              >
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center transition-all",
                      step.isCompleted
                        ? "bg-success text-success-foreground"
                        : step.isActive
                        ? "bg-primary text-primary-foreground"
                        : step.isRejected
                        ? "bg-destructive text-destructive-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-2 text-center max-w-24">
                    <p
                      className={cn(
                        "text-xs font-medium",
                        step.isCompleted || step.isActive
                          ? "text-foreground"
                          : "text-muted-foreground"
                      )}
                    >
                      {step.label}
                    </p>
                    {step.date && (
                      <p className="text-[10px] text-muted-foreground mt-0.5">
                        {step.date}
                      </p>
                    )}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "w-12 h-0.5 mx-1 mt-[-2rem]",
                      step.isCompleted ? "bg-success" : "bg-border"
                    )}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-0">
      {steps.map((step, index) => {
        const Icon = statusIcons[step.status]
        return (
          <div key={step.status} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                  step.isCompleted
                    ? "bg-success text-success-foreground"
                    : step.isActive
                    ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                    : step.isRejected
                    ? "bg-destructive text-destructive-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "w-0.5 flex-1 min-h-12 my-1 transition-all",
                    step.isCompleted ? "bg-success" : "bg-border"
                  )}
                />
              )}
            </div>
            <div className="pt-2 pb-6 flex-1">
              <div className="flex items-center justify-between">
                <p
                  className={cn(
                    "font-medium",
                    step.isCompleted || step.isActive
                      ? "text-foreground"
                      : step.isRejected
                      ? "text-destructive"
                      : "text-muted-foreground"
                  )}
                >
                  {step.label}
                </p>
                {step.date && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {step.date}
                  </div>
                )}
              </div>
              {step.description && (
                <p className="text-sm text-muted-foreground mt-1">
                  {step.description}
                </p>
              )}
              {step.isActive && (
                <div className="mt-2 flex items-center gap-1.5 text-xs text-primary">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  In Progress
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
