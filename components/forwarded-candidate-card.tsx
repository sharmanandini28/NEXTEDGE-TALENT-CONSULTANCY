"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  MapPin,
  Briefcase,
  GraduationCap,
  FileText,
  Calendar,
  CheckCircle2,
  XCircle,
  MessageSquare,
  Clock,
} from "lucide-react"

interface ForwardedCandidateCardProps {
  id: string
  name: string
  email: string
  phone: string
  location: string
  experience: string
  education: string
  skills: string[]
  appliedJob: string
  appliedDate: string
  adminNote?: string
  status: "new" | "shortlisted" | "interview" | "rejected" | "selected"
}

export function ForwardedCandidateCard({
  name,
  location,
  experience,
  education,
  skills,
  appliedJob,
  appliedDate,
  adminNote,
  status,
}: ForwardedCandidateCardProps) {
  const getStatusBadge = () => {
    switch (status) {
      case "new":
        return (
          <Badge className="bg-info/20 text-info border-info/30">
            New Candidate
          </Badge>
        )
      case "shortlisted":
        return (
          <Badge className="bg-accent/20 text-accent border-accent/30">
            Shortlisted
          </Badge>
        )
      case "interview":
        return (
          <Badge className="bg-warning/20 text-warning border-warning/30">
            Interview Scheduled
          </Badge>
        )
      case "selected":
        return (
          <Badge className="bg-success/20 text-success border-success/30">
            Selected
          </Badge>
        )
      case "rejected":
        return (
          <Badge variant="destructive">
            Rejected
          </Badge>
        )
    }
  }

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  return (
    <Card className="border-border/60 hover:shadow-lg transition-all">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-foreground">{name}</h3>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                {location}
              </div>
            </div>
          </div>
          {getStatusBadge()}
        </div>
      </CardHeader>

      <CardContent className="pb-3 space-y-4">
        {/* Applied Job */}
        <div className="p-3 bg-secondary/50 rounded-lg">
          <p className="text-xs text-muted-foreground mb-1">Applied for</p>
          <p className="font-medium text-sm">{appliedJob}</p>
          <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            {appliedDate}
          </div>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-muted-foreground" />
            <span>{experience}</span>
          </div>
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
            <span className="truncate">{education}</span>
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5">
          {skills.slice(0, 4).map((skill) => (
            <Badge key={skill} variant="outline" className="text-xs">
              {skill}
            </Badge>
          ))}
          {skills.length > 4 && (
            <Badge variant="outline" className="text-xs bg-muted/50">
              +{skills.length - 4} more
            </Badge>
          )}
        </div>

        {/* Admin Note */}
        {adminNote && (
          <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
            <div className="flex items-center gap-1.5 text-xs text-primary mb-1">
              <MessageSquare className="h-3 w-3" />
              NextEdge Admin Note
            </div>
            <p className="text-sm text-foreground">{adminNote}</p>
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-0 flex flex-wrap gap-2">
        <Button size="sm" variant="outline" className="flex-1">
          <FileText className="h-4 w-4 mr-1" />
          View Resume
        </Button>
        {status === "new" && (
          <>
            <Button size="sm" className="flex-1">
              <CheckCircle2 className="h-4 w-4 mr-1" />
              Shortlist
            </Button>
            <Button size="sm" variant="destructive">
              <XCircle className="h-4 w-4" />
            </Button>
          </>
        )}
        {status === "shortlisted" && (
          <Button size="sm" className="flex-1">
            <Calendar className="h-4 w-4 mr-1" />
            Schedule Interview
          </Button>
        )}
        {status === "interview" && (
          <Button size="sm" className="flex-1">
            <CheckCircle2 className="h-4 w-4 mr-1" />
            Mark Selected
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
