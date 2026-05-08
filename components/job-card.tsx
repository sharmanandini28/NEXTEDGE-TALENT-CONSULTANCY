"use client"

import { cn } from "@/lib/utils"
import { MapPin, Briefcase, Clock, Bookmark, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { StatusBadge, type StatusType } from "@/components/status-badge"
import { FeeBadge, type FeeType } from "@/components/fee-badge"

export interface JobCardProps {
  title: string
  company: string
  location: string
  salary: string
  experience: string
  jobType: string
  status: StatusType
  feeType: FeeType
  feeAmount?: string
  className?: string
}

export function JobCard({
  title,
  company,
  location,
  salary,
  experience,
  jobType,
  status,
  feeType,
  feeAmount,
  className,
}: JobCardProps) {
  return (
    <Card
      className={cn(
        "group overflow-hidden border-border/60 bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5",
        className
      )}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-3">
            {/* Header */}
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={status} />
              <FeeBadge type={feeType} amount={feeAmount} />
            </div>

            {/* Title & Company */}
            <div>
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                {title}
              </h3>
              <p className="text-sm text-muted-foreground mt-0.5">{company}</p>
            </div>

            {/* Details */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5" />
                {experience}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {jobType}
              </span>
            </div>

            {/* Salary */}
            <p className="text-base font-semibold text-foreground">{salary}</p>
          </div>

          {/* Save button - visible on larger screens */}
          <button
            className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
            aria-label="Save job"
          >
            <Bookmark className="h-4 w-4" />
          </button>
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-3">
          <Button className="flex-1 sm:flex-none" size="sm">
            Apply Now
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Button>
          <Button variant="outline" size="sm" className="sm:hidden">
            <Bookmark className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
