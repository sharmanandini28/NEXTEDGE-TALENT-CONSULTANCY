"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import {
  Check,
  BadgeCheck,
  ClipboardList,
  History,
  Bell,
  HeadphonesIcon,
  ArrowRight,
} from "lucide-react"

const benefits = [
  {
    icon: BadgeCheck,
    title: "Verified Job Access",
    description: "Access to all admin-screened job listings",
  },
  {
    icon: ClipboardList,
    title: "Apply Access",
    description: "Apply to unlimited verified positions",
  },
  {
    icon: History,
    title: "Application Tracking",
    description: "Track all your applications in one place",
  },
  {
    icon: Check,
    title: "Agreement History",
    description: "Access all your job agreements anytime",
  },
  {
    icon: Bell,
    title: "Interview Updates",
    description: "Real-time notifications on interview status",
  },
  {
    icon: HeadphonesIcon,
    title: "NextEdge Support",
    description: "Dedicated support from our team",
  },
]

export function MembershipSection() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Content */}
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              Simple Pricing
            </div>
            <h2 className="text-pretty text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Candidate Membership
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Get unlimited access to verified jobs and professional consultancy support with our simple monthly membership.
            </p>

            {/* Benefits List */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">
                        {benefit.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Pricing Card */}
          <div className="flex justify-center lg:justify-end">
            <Card className="w-full max-w-md border-2 border-primary/20 bg-gradient-to-b from-card to-muted/30 shadow-xl">
              <CardHeader className="text-center pb-2">
                <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1 text-sm font-medium text-primary-foreground">
                  Most Popular
                </div>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-bold text-foreground">₹99</span>
                  <span className="text-lg text-muted-foreground">/month</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Cancel anytime. No questions asked.
                </p>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-success/10 text-success">
                        <Check className="h-3 w-3" />
                      </div>
                      <span className="text-sm text-foreground">
                        {benefit.title}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button size="lg" className="mt-8 w-full">
                  Join Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <p className="mt-4 text-center text-xs text-muted-foreground">
                  Secure payment • Instant access • Cancel anytime
                </p>
                <p className="mt-3 text-center text-xs text-muted-foreground border-t border-border/50 pt-3">
                  Job-specific service charges, if applicable, are shown
                  separately before applying.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
