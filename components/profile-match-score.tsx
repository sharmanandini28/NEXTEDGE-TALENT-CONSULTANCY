"use client"

import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Sparkles, TrendingUp, AlertCircle } from "lucide-react"

interface ProfileMatchScoreProps {
  score: number
  matchingFactors?: string[]
  missingFactors?: string[]
  variant?: "card" | "inline" | "compact"
}

export function ProfileMatchScore({
  score,
  matchingFactors = [],
  missingFactors = [],
  variant = "card",
}: ProfileMatchScoreProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-success"
    if (score >= 60) return "text-accent"
    if (score >= 40) return "text-warning"
    return "text-muted-foreground"
  }

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent Match"
    if (score >= 60) return "Good Match"
    if (score >= 40) return "Fair Match"
    return "Low Match"
  }

  const getProgressColor = (score: number) => {
    if (score >= 80) return "bg-success"
    if (score >= 60) return "bg-accent"
    if (score >= 40) return "bg-warning"
    return "bg-muted"
  }

  if (variant === "compact") {
    return (
      <div className="flex items-center gap-2">
        <Sparkles className={`h-4 w-4 ${getScoreColor(score)}`} />
        <span className={`font-semibold ${getScoreColor(score)}`}>{score}%</span>
      </div>
    )
  }

  if (variant === "inline") {
    return (
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className={`h-4 w-4 ${getScoreColor(score)}`} />
          <span className={`font-semibold ${getScoreColor(score)}`}>
            {score}% Match
          </span>
        </div>
        <div className="flex-1 max-w-32">
          <Progress value={score} className="h-2" />
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 bg-card border border-border rounded-xl space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-lg ${score >= 60 ? "bg-success/10" : "bg-muted"}`}>
            <Sparkles className={`h-5 w-5 ${getScoreColor(score)}`} />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Profile Match</p>
            <p className={`font-bold text-lg ${getScoreColor(score)}`}>
              {score}%
            </p>
          </div>
        </div>
        <Badge
          variant="outline"
          className={`${
            score >= 80
              ? "border-success/30 text-success bg-success/10"
              : score >= 60
              ? "border-accent/30 text-accent bg-accent/10"
              : "border-warning/30 text-warning bg-warning/10"
          }`}
        >
          {getScoreLabel(score)}
        </Badge>
      </div>

      <div className="relative">
        <Progress value={score} className="h-3" />
        <div
          className={`absolute top-0 left-0 h-3 rounded-full transition-all ${getProgressColor(score)}`}
          style={{ width: `${score}%` }}
        />
      </div>

      {matchingFactors.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-sm text-success">
            <TrendingUp className="h-4 w-4" />
            <span className="font-medium">Matching Factors</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {matchingFactors.map((factor) => (
              <Badge
                key={factor}
                variant="outline"
                className="text-xs bg-success/10 text-success border-success/30"
              >
                {factor}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {missingFactors.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <AlertCircle className="h-4 w-4" />
            <span className="font-medium">Could improve</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {missingFactors.map((factor) => (
              <Badge
                key={factor}
                variant="outline"
                className="text-xs bg-muted/50"
              >
                {factor}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
