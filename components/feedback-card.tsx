"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, Quote, CheckCircle2 } from "lucide-react"

interface FeedbackCardProps {
  name: string
  role?: string
  category?: string
  rating: number
  review: string
  date: string
  isVerified?: boolean
}

export function FeedbackCard({
  name,
  role,
  category,
  rating,
  review,
  date,
  isVerified = true,
}: FeedbackCardProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  return (
    <Card className="border-border/60 hover:shadow-lg transition-all h-full">
      <CardContent className="p-5 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="font-semibold text-sm">{name}</h4>
                {isVerified && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                )}
              </div>
              {role && (
                <p className="text-xs text-muted-foreground">{role}</p>
              )}
            </div>
          </div>
          {category && (
            <Badge variant="secondary" className="text-xs">
              {category}
            </Badge>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < rating
                  ? "text-warning fill-warning"
                  : "text-muted-foreground"
              }`}
            />
          ))}
          <span className="text-sm font-medium ml-1">{rating}.0</span>
        </div>

        {/* Review */}
        <div className="relative">
          <Quote className="absolute -top-1 -left-1 h-5 w-5 text-primary/20" />
          <p className="text-sm text-muted-foreground pl-4 line-clamp-4">
            {review}
          </p>
        </div>

        {/* Date */}
        <p className="text-xs text-muted-foreground">{date}</p>
      </CardContent>
    </Card>
  )
}
