"use client"

import { BadgeCheck, Users, Building2, FileCheck } from "lucide-react"

const stats = [
  {
    icon: BadgeCheck,
    value: "2,500+",
    label: "Verified Jobs",
    description: "All jobs are admin-screened",
  },
  {
    icon: Users,
    value: "15,000+",
    label: "Active Candidates",
    description: "Growing professional network",
  },
  {
    icon: Building2,
    value: "500+",
    label: "Hiring Partners",
    description: "Trusted companies",
  },
  {
    icon: FileCheck,
    value: "50,000+",
    label: "Applications Screened",
    description: "Quality over quantity",
  },
]

export function TrustStats() {
  return (
    <section className="border-y border-border/40 bg-card py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="group flex flex-col items-center text-center"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="text-3xl font-bold text-foreground md:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-base font-semibold text-foreground">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
