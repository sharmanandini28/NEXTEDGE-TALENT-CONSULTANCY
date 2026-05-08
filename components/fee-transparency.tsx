"use client"

import { Shield, FileText, Eye, Lock } from "lucide-react"

const features = [
  {
    icon: Eye,
    title: "Visible Before Apply",
    description: "Every service charge is displayed clearly on the job listing before you apply.",
  },
  {
    icon: FileText,
    title: "Saved in Agreement",
    description: "All fee terms are documented in your job-specific agreement for reference.",
  },
  {
    icon: Shield,
    title: "No Hidden Charges",
    description: "What you see is what you pay. No surprises, no additional fees later.",
  },
  {
    icon: Lock,
    title: "Secure Process",
    description: "All payments are processed securely through verified payment channels.",
  },
]

export function FeeTransparency() {
  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Content */}
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium text-primary-foreground">
              100% Transparency
            </div>
            <h2 className="text-pretty text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Fee Transparency You Can Trust
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80">
              No hidden charges. Every job-specific service charge is shown before you apply and saved in your agreement.
            </p>
            <div className="mt-8 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 p-6">
              <p className="text-lg font-medium leading-relaxed">
                &ldquo;We believe in complete transparency. Every candidate deserves to know the exact costs before committing to any opportunity.&rdquo;
              </p>
              <p className="mt-4 text-sm text-primary-foreground/70">
                — NEXTEDGE-TALENT Team
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="rounded-xl border border-primary-foreground/20 bg-primary-foreground/5 p-5 transition-colors hover:bg-primary-foreground/10"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground/10">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-1.5 font-semibold">{feature.title}</h3>
                  <p className="text-sm text-primary-foreground/70">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
