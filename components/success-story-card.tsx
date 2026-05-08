"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  TrendingUp,
  MapPin,
  Briefcase,
  Calendar,
  Quote,
  ArrowRight,
} from "lucide-react"

interface SuccessStoryCardProps {
  name: string
  location: string
  previousRole?: string
  currentRole: string
  company: string
  salaryIncrease?: string
  joinedDate: string
  quote: string
  journey?: string[]
  variant?: "full" | "compact"
}

export function SuccessStoryCard({
  name,
  location,
  previousRole,
  currentRole,
  company,
  salaryIncrease,
  joinedDate,
  quote,
  journey = [],
  variant = "full",
}: SuccessStoryCardProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  if (variant === "compact") {
    return (
      <Card className="border-border/60 hover:shadow-lg transition-all h-full">
        <CardContent className="p-5 space-y-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold">{name}</h3>
              <p className="text-sm text-muted-foreground">{currentRole}</p>
            </div>
          </div>

          <div className="relative">
            <Quote className="absolute -top-1 -left-1 h-6 w-6 text-primary/20" />
            <p className="text-sm text-muted-foreground pl-5 line-clamp-3 italic">
              {quote}
            </p>
          </div>

          {salaryIncrease && (
            <Badge className="bg-success/20 text-success border-success/30">
              <TrendingUp className="h-3 w-3 mr-1" />
              {salaryIncrease} salary increase
            </Badge>
          )}
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border/60 hover:shadow-lg transition-all overflow-hidden">
      {/* Header gradient */}
      <div className="h-1.5 bg-gradient-to-r from-primary via-accent to-primary" />

      <CardContent className="p-6 space-y-5">
        {/* Profile */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-14 w-14">
              <AvatarFallback className="bg-primary/10 text-primary font-bold text-lg">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-bold text-lg">{name}</h3>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                {location}
              </div>
            </div>
          </div>
          {salaryIncrease && (
            <Badge className="bg-success/20 text-success border-success/30">
              <TrendingUp className="h-3 w-3 mr-1" />
              {salaryIncrease}
            </Badge>
          )}
        </div>

        {/* Career Transition */}
        <div className="flex items-center gap-3 p-4 bg-secondary/50 rounded-xl">
          {previousRole && (
            <>
              <div className="flex-1 text-center">
                <p className="text-xs text-muted-foreground mb-1">Before</p>
                <p className="text-sm font-medium">{previousRole}</p>
              </div>
              <ArrowRight className="h-5 w-5 text-primary flex-shrink-0" />
            </>
          )}
          <div className="flex-1 text-center">
            <p className="text-xs text-muted-foreground mb-1">Now</p>
            <p className="text-sm font-bold text-primary">{currentRole}</p>
            <p className="text-xs text-muted-foreground">{company}</p>
          </div>
        </div>

        {/* Quote */}
        <div className="relative">
          <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary/10" />
          <blockquote className="text-muted-foreground pl-6 italic">
            &ldquo;{quote}&rdquo;
          </blockquote>
        </div>

        {/* Journey Timeline */}
        {journey.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Journey with NextEdge
            </p>
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {journey.map((step, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className="text-xs whitespace-nowrap"
                  >
                    {step}
                  </Badge>
                  {index < journey.length - 1 && (
                    <ArrowRight className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center gap-4 pt-2 border-t border-border text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Placed via NextEdge</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            <span>Joined {joinedDate}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
