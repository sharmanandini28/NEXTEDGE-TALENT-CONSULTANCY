"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { JobCard } from "@/components/job-card"
import { ArrowRight } from "lucide-react"

const sampleJobs = [
  {
    title: "Senior Software Engineer",
    company: "TechCorp India Pvt Ltd",
    location: "Bangalore, Karnataka",
    salary: "₹18L - ₹28L per annum",
    experience: "5-8 years",
    jobType: "Full-time",
    status: "verified" as const,
    feeType: "free" as const,
  },
  {
    title: "Product Manager",
    company: "FinanceHub Solutions",
    location: "Mumbai, Maharashtra",
    salary: "₹22L - ₹35L per annum",
    experience: "4-7 years",
    jobType: "Full-time",
    status: "verified" as const,
    feeType: "fixed" as const,
    feeAmount: "₹5,000 after joining",
  },
  {
    title: "UI/UX Designer",
    company: "Creative Digital Agency",
    location: "Hyderabad, Telangana",
    salary: "₹10L - ₹16L per annum",
    experience: "3-5 years",
    jobType: "Full-time",
    status: "new" as const,
    feeType: "percentage" as const,
    feeAmount: "10% CTC after offer",
  },
  {
    title: "Data Analyst",
    company: "Analytics Pro Services",
    location: "Pune, Maharashtra",
    salary: "₹8L - ₹14L per annum",
    experience: "2-4 years",
    jobType: "Full-time",
    status: "verified" as const,
    feeType: "free" as const,
  },
  {
    title: "DevOps Engineer",
    company: "CloudScale Technologies",
    location: "Chennai, Tamil Nadu",
    salary: "₹15L - ₹25L per annum",
    experience: "4-6 years",
    jobType: "Full-time",
    status: "verified" as const,
    feeType: "partner" as const,
  },
  {
    title: "Business Development Manager",
    company: "GrowthPath Consulting",
    location: "Delhi NCR",
    salary: "₹12L - ₹20L per annum",
    experience: "5-8 years",
    jobType: "Full-time",
    status: "new" as const,
    feeType: "fixed" as const,
    feeAmount: "₹3,000 after joining",
  },
]

export function JobsSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            Latest Opportunities
          </div>
          <h2 className="text-pretty text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Latest Verified Jobs
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Browse admin-screened opportunities with transparent fee structures
          </p>
        </div>

        {/* Jobs Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sampleJobs.map((job, index) => (
            <JobCard key={index} {...job} />
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Button size="lg" variant="outline" asChild>
            <Link href="/jobs">
              View All Jobs
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
