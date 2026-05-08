"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  MapPin,
  Briefcase,
  IndianRupee,
  Building2,
  Clock,
  CheckCircle2,
  Sparkles,
  ExternalLink,
} from "lucide-react"
import { FeeBadge, type FeeType } from "@/components/fee-badge"
import { StatusBadge, type StatusType } from "@/components/status-badge"
import Link from "next/link"

interface MemberJobCardProps {
  id: string
  title: string
  company: string
  salary: string
  location: string
  experience: string
  jobType: string
  workMode: string
  postedDate: string
  skills?: string[]
  feeType: FeeType
  feeAmount?: string
  status?: StatusType
  matchScore?: number
  matchReasons?: string[]
  isLocked?: boolean
}

export function MemberJobCard({
  id,
  title,
  company,
  salary,
  location,
  experience,
  jobType,
  workMode,
  postedDate,
  skills = [],
  feeType,
  feeAmount,
  status = "verified",
  matchScore,
  matchReasons = [],
  isLocked = false,
}: MemberJobCardProps) {
  if (isLocked) {
    return (
      <Card className="relative overflow-hidden border-border/60 bg-card transition-all opacity-80">
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent pointer-events-none z-10" />

        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg text-foreground line-clamp-1">
                {title}
              </h3>
              <div className="flex items-center gap-1.5 mt-1.5 text-muted-foreground blur-sm">
                <Building2 className="h-4 w-4" />
                <span className="text-sm">Company Hidden</span>
              </div>
            </div>
            {matchScore && (
              <Badge className="bg-accent/20 text-accent border-accent/30 flex-shrink-0">
                <Sparkles className="h-3 w-3 mr-1" />
                {matchScore}% Match
              </Badge>
            )}
          </div>
        </CardHeader>

        <CardContent className="pb-3 space-y-3">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span className="truncate">{location}</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Briefcase className="h-4 w-4" />
              <span className="truncate">{experience}</span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="pt-0 relative z-20">
          <Button className="w-full" asChild>
            <Link href="/candidate/membership">
              Activate Membership to View
            </Link>
          </Button>
        </CardFooter>
      </Card>
    )
  }

  return (
    <Card className="relative overflow-hidden border-border/60 bg-card transition-all hover:shadow-lg hover:border-primary/30">
      {/* Match score highlight */}
      {matchScore && matchScore >= 80 && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-primary to-accent" />
      )}

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <StatusBadge status={status} />
              <FeeBadge type={feeType} amount={feeAmount} />
            </div>
            <h3 className="font-semibold text-lg text-foreground line-clamp-1">
              {title}
            </h3>
            <div className="flex items-center gap-1.5 mt-1.5 text-foreground/80">
              <Building2 className="h-4 w-4 flex-shrink-0" />
              <span className="text-sm font-medium">{company}</span>
              <CheckCircle2 className="h-3.5 w-3.5 text-success" />
            </div>
          </div>
          {matchScore && (
            <Badge
              className={`flex-shrink-0 ${
                matchScore >= 80
                  ? "bg-success/20 text-success border-success/30"
                  : matchScore >= 60
                  ? "bg-accent/20 text-accent border-accent/30"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              <Sparkles className="h-3 w-3 mr-1" />
              {matchScore}% Match
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="pb-3 space-y-3">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{location}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Briefcase className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{experience}</span>
          </div>
          <div className="flex items-center gap-1.5 text-foreground font-medium">
            <IndianRupee className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{salary}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
            <Clock className="h-3.5 w-3.5 flex-shrink-0" />
            <span>{postedDate}</span>
          </div>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {skills.slice(0, 4).map((skill) => (
              <Badge
                key={skill}
                variant="outline"
                className="text-xs bg-secondary/50"
              >
                {skill}
              </Badge>
            ))}
            {skills.length > 4 && (
              <Badge variant="outline" className="text-xs bg-muted/50">
                +{skills.length - 4} more
              </Badge>
            )}
          </div>
        )}

        {/* Job Type / Work Mode badges */}
        <div className="flex gap-2">
          <Badge variant="secondary" className="text-xs">
            {jobType}
          </Badge>
          <Badge variant="secondary" className="text-xs">
            {workMode}
          </Badge>
        </div>

        {/* Match reasons */}
        {matchReasons.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-1">
            {matchReasons.slice(0, 2).map((reason) => (
              <span
                key={reason}
                className="text-[10px] text-accent bg-accent/10 px-2 py-0.5 rounded-full"
              >
                {reason}
              </span>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-0 flex gap-2">
        <Button className="flex-1" asChild>
          <Link href={`/candidate/jobs/${id}`}>
            View Details
            <ExternalLink className="h-4 w-4 ml-2" />
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href={`/candidate/jobs/${id}/apply`}>Apply</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
