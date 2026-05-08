"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  Sparkles,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Calendar,
  CreditCard,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"

interface MembershipStatusCardProps {
  isActive: boolean
  plan?: string
  price?: string
  startDate?: string
  renewalDate?: string
  daysRemaining?: number
  benefits?: string[]
  variant?: "full" | "compact"
}

export function MembershipStatusCard({
  isActive,
  plan = "Monthly Membership",
  price = "₹99/month",
  startDate,
  renewalDate,
  daysRemaining = 0,
  benefits = [
    "View full job descriptions",
    "See company names",
    "Apply to unlimited jobs",
    "Track application status",
    "Priority support",
  ],
  variant = "full",
}: MembershipStatusCardProps) {
  if (variant === "compact") {
    return (
      <Card
        className={`border-2 ${
          isActive ? "border-success/30 bg-success/5" : "border-warning/30 bg-warning/5"
        }`}
      >
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`p-2 rounded-lg ${
                  isActive ? "bg-success/10" : "bg-warning/10"
                }`}
              >
                {isActive ? (
                  <Sparkles className="h-5 w-5 text-success" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-warning" />
                )}
              </div>
              <div>
                <p className="font-semibold text-sm">
                  {isActive ? "Membership Active" : "Membership Inactive"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {isActive
                    ? `${daysRemaining} days remaining`
                    : "Activate to unlock full access"}
                </p>
              </div>
            </div>
            <Button size="sm" asChild>
              <Link href="/candidate/membership">
                {isActive ? "Manage" : "Activate"}
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card
      className={`border-2 overflow-hidden ${
        isActive
          ? "border-success/30"
          : "border-primary/30"
      }`}
    >
      {/* Header gradient */}
      <div
        className={`h-2 ${
          isActive
            ? "bg-gradient-to-r from-success via-success/80 to-accent"
            : "bg-gradient-to-r from-primary via-primary/80 to-accent"
        }`}
      />

      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`p-3 rounded-xl ${
                isActive ? "bg-success/10" : "bg-primary/10"
              }`}
            >
              <Sparkles
                className={`h-6 w-6 ${
                  isActive ? "text-success" : "text-primary"
                }`}
              />
            </div>
            <div>
              <h3 className="font-bold text-lg">{plan}</h3>
              <p className="text-2xl font-bold text-primary">{price}</p>
            </div>
          </div>
          <Badge
            className={
              isActive
                ? "bg-success/20 text-success border-success/30"
                : "bg-warning/20 text-warning border-warning/30"
            }
          >
            {isActive ? (
              <>
                <CheckCircle2 className="h-3 w-3 mr-1" />
                Active
              </>
            ) : (
              <>
                <Clock className="h-3 w-3 mr-1" />
                Inactive
              </>
            )}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pb-4">
        {isActive && (
          <>
            {/* Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subscription period</span>
                <span className="font-medium">{daysRemaining} days left</span>
              </div>
              <Progress value={(daysRemaining / 30) * 100} className="h-2" />
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              {startDate && (
                <div className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Started</p>
                    <p className="font-medium">{startDate}</p>
                  </div>
                </div>
              )}
              {renewalDate && (
                <div className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Renews</p>
                    <p className="font-medium">{renewalDate}</p>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {/* Benefits */}
        <div className="space-y-2">
          <p className="text-sm font-medium">
            {isActive ? "Your benefits" : "Unlock these benefits"}
          </p>
          <ul className="space-y-1.5">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2 text-sm">
                <CheckCircle2
                  className={`h-4 w-4 flex-shrink-0 ${
                    isActive ? "text-success" : "text-muted-foreground"
                  }`}
                />
                <span
                  className={
                    isActive ? "text-foreground" : "text-muted-foreground"
                  }
                >
                  {benefit}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <Button className="w-full" size="lg" asChild>
          <Link href="/candidate/membership">
            {isActive ? (
              <>Manage Membership</>
            ) : (
              <>
                Activate Now - {price}
                <ArrowRight className="h-4 w-4 ml-2" />
              </>
            )}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
