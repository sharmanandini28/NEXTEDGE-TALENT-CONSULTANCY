"use client"

import { Button } from "@/components/ui/button"
import { Building2, CheckCircle2, ArrowRight } from "lucide-react"

const employerBenefits = [
  "Submit job postings for free",
  "Access admin-screened candidates only",
  "No recruitment fees charged",
  "Quality applications, not quantity",
]

export function EmployerCTA() {
  return (
    <section id="employers" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-3xl border border-border bg-card p-8 md:p-12 shadow-lg">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              {/* Content */}
              <div>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Building2 className="h-6 w-6" />
                </div>
                <h2 className="text-pretty text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Employers Can Submit Jobs for Free
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Submit your hiring requirement. NextEdge admin reviews and publishes approved jobs only. You only see candidates we&apos;ve pre-screened for quality.
                </p>
                <ul className="mt-6 space-y-3">
                  {employerBenefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
                      <span className="text-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="flex flex-col items-center lg:items-end">
                <div className="w-full max-w-sm rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center">
                  <div className="text-4xl font-bold text-primary">FREE</div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    for employers to post jobs
                  </p>
                  <Button size="lg" className="mt-6 w-full">
                    Post a Job
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <p className="mt-4 text-xs text-muted-foreground">
                    Jobs go live after admin approval
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
