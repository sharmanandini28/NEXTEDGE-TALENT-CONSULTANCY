"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ShieldCheck,
  ArrowRight,
  BadgeCheck,
  Clock,
  Receipt,
  FileCheck,
  UserCheck,
} from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-16 md:py-24 lg:py-28">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-1/2 left-1/4 h-[600px] w-[600px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute top-1/4 right-0 h-[400px] w-[400px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          {/* Left Side - Content */}
          <div className="order-2 lg:order-1">
            {/* Trust Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
              <ShieldCheck className="h-4 w-4" />
              Admin-screened verified jobs
            </div>

            {/* Main Headline */}
            <h1 className="text-pretty text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Verified Jobs with{" "}
              <span className="text-primary">Transparent</span> Consultancy
              Support
            </h1>

            {/* Subheadline */}
            <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground leading-relaxed">
              Join NEXTEDGE-TALENT, apply to verified opportunities, review
              job-specific service charges before applying, and track your
              application through an admin-screened process.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="w-full sm:w-auto">
                Browse Verified Jobs
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Join ₹99/month
              </Button>
            </div>

            {/* Trust Microcopy */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-success" />
                No hidden charges
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-success" />
                Agreement before apply
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-success" />
                Admin-screened applications
              </div>
            </div>
          </div>

          {/* Right Side - Dashboard Preview Card */}
          <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
            <Card className="w-full max-w-md border-2 border-border/50 bg-gradient-to-br from-card via-card to-muted/30 shadow-2xl">
              <CardContent className="p-0">
                {/* Card Header */}
                <div className="border-b border-border/50 bg-primary/5 px-6 py-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-foreground">
                      Dashboard Preview
                    </h3>
                    <Badge
                      variant="secondary"
                      className="bg-success/10 text-success border-success/20"
                    >
                      <span className="mr-1 h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                      Active
                    </Badge>
                  </div>
                </div>

                {/* Dashboard Items */}
                <div className="divide-y divide-border/50">
                  {/* Membership Status */}
                  <div className="flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <BadgeCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Membership
                        </p>
                        <p className="font-medium text-foreground">Active</p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-primary">
                      ₹99/month
                    </span>
                  </div>

                  {/* Application Status */}
                  <div className="flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10 text-warning">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Application Status
                        </p>
                        <p className="font-medium text-foreground">
                          Under NextEdge Review
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Fee Snapshot */}
                  <div className="flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent-foreground">
                        <Receipt className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Fee Snapshot
                        </p>
                        <p className="font-medium text-foreground">
                          ₹5,000 after joining
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Agreement */}
                  <div className="flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 text-success">
                        <FileCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Agreement
                        </p>
                        <p className="font-medium text-foreground">Accepted</p>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className="border-success/30 text-success"
                    >
                      Signed
                    </Badge>
                  </div>

                  {/* Employer Forwarding */}
                  <div className="flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                        <UserCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Employer Forwarding
                        </p>
                        <p className="font-medium text-foreground">
                          Pending Admin Approval
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
