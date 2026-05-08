"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  MapPin,
  Briefcase,
  IndianRupee,
  Lock,
  Building2,
  Eye,
  EyeOff,
} from "lucide-react"
import Link from "next/link"

interface PublicLockedJobCardProps {
  title: string
  salaryRange?: string
  location: string
  experience: string
  jobType: string
  workMode: string
  postedDate: string
  skills?: string[]
}

export function PublicLockedJobCard({
  title,
  salaryRange = "Salary Hidden",
  location,
  experience,
  jobType,
  workMode,
  postedDate,
  skills = [],
}: PublicLockedJobCardProps) {
  return (
    <Card className="relative overflow-hidden border-border/60 bg-card transition-all hover:shadow-lg">
      {/* Lock overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none z-10" />

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg text-foreground line-clamp-1">
              {title}
            </h3>
            <div className="flex items-center gap-1.5 mt-1.5 text-muted-foreground">
              <Building2 className="h-4 w-4 flex-shrink-0" />
              <span className="text-sm flex items-center gap-1">
                <EyeOff className="h-3 w-3" />
                Company Hidden
              </span>
            </div>
          </div>
          <Badge
            variant="secondary"
            className="bg-primary/10 text-primary border-0 flex-shrink-0"
          >
            <Lock className="h-3 w-3 mr-1" />
            Locked
          </Badge>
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
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <IndianRupee className="h-4 w-4 flex-shrink-0" />
            <span className="truncate blur-sm select-none">{salaryRange}</span>
          </div>
          <div className="text-muted-foreground text-xs">{postedDate}</div>
        </div>

        {/* Skills - blurred */}
        {skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {skills.slice(0, 3).map((skill) => (
              <Badge
                key={skill}
                variant="outline"
                className="text-xs bg-muted/50 blur-[2px] select-none"
              >
                {skill}
              </Badge>
            ))}
            {skills.length > 3 && (
              <Badge
                variant="outline"
                className="text-xs bg-muted/50 blur-[2px] select-none"
              >
                +{skills.length - 3} more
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

        {/* Full description locked notice */}
        <div className="flex items-center gap-2 py-2 px-3 bg-muted/50 rounded-lg border border-dashed border-border">
          <Eye className="h-4 w-4 text-muted-foreground flex-shrink-0" />
          <p className="text-xs text-muted-foreground">
            Full job description and company details are hidden
          </p>
        </div>
      </CardContent>

      <CardFooter className="pt-0 relative z-20">
        <div className="w-full space-y-2">
          <Button disabled className="w-full" variant="secondary">
            <Lock className="h-4 w-4 mr-2" />
            Login to Apply
          </Button>
          <Button variant="outline" className="w-full" asChild>
            <Link href="/register/candidate">
              Activate Membership to Unlock
            </Link>
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
