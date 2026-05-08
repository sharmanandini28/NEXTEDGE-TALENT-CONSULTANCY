"use client"

import { UserPlus, FileText, Send, Filter, Eye, Trophy } from "lucide-react"

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Join Membership",
    description: "Sign up for ₹99/month to access verified job listings and transparent consultancy support.",
  },
  {
    icon: FileText,
    step: "02",
    title: "Complete Profile",
    description: "Build your professional profile with skills, experience, and career preferences.",
  },
  {
    icon: Send,
    step: "03",
    title: "Apply with Agreement",
    description: "Accept job-specific terms and fees clearly shown before applying to any position.",
  },
  {
    icon: Filter,
    step: "04",
    title: "NextEdge Screens",
    description: "Our admin team reviews your application and forwards qualified profiles to employers.",
  },
  {
    icon: Eye,
    step: "05",
    title: "Employer Review",
    description: "Employers review only admin-approved candidates, ensuring quality connections.",
  },
  {
    icon: Trophy,
    step: "06",
    title: "Interview to Offer",
    description: "Track your progress from interview scheduling to final offer and joining.",
  },
]

export function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            Simple Process
          </div>
          <h2 className="text-pretty text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            How It Works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            A transparent journey from application to your dream job
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div
                key={index}
                className="group relative rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Step number */}
                <div className="absolute -top-3 right-6 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                  {step.step}
                </div>

                {/* Icon */}
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>

                {/* Content */}
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
