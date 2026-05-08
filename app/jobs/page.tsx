"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { JobCard } from "@/components/job-card"
import { FilterSidebar } from "@/components/filter-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Search, SlidersHorizontal, CheckCircle2, Crown, ArrowRight } from "lucide-react"
import Link from "next/link"
import type { StatusType } from "@/components/status-badge"
import type { FeeType } from "@/components/fee-badge"

const jobsData: {
  title: string
  company: string
  location: string
  salary: string
  experience: string
  jobType: string
  status: StatusType
  feeType: FeeType
  feeAmount?: string
  skills: string[]
}[] = [
  {
    title: "Senior Software Engineer",
    company: "TechCorp Solutions",
    location: "Bangalore",
    salary: "₹18-25 LPA",
    experience: "5-8 years",
    jobType: "Full-time",
    status: "verified",
    feeType: "free",
    skills: ["React", "Node.js", "TypeScript"],
  },
  {
    title: "Product Manager",
    company: "StartUp India",
    location: "Mumbai",
    salary: "₹20-30 LPA",
    experience: "4-6 years",
    jobType: "Full-time",
    status: "verified",
    feeType: "percentage",
    feeAmount: "8% CTC",
    skills: ["Product Strategy", "Agile", "Analytics"],
  },
  {
    title: "Sales Executive",
    company: "Global Services Ltd",
    location: "Delhi NCR",
    salary: "₹4-6 LPA",
    experience: "1-3 years",
    jobType: "Full-time",
    status: "verified",
    feeType: "fixed",
    feeAmount: "₹5,000",
    skills: ["B2B Sales", "CRM", "Negotiation"],
  },
  {
    title: "HR Manager",
    company: "Enterprise Corp",
    location: "Hyderabad",
    salary: "₹12-18 LPA",
    experience: "5-7 years",
    jobType: "Full-time",
    status: "verified",
    feeType: "partner",
    feeAmount: "Partner",
    skills: ["Recruitment", "Employee Relations", "HRIS"],
  },
  {
    title: "Data Analyst",
    company: "Analytics Pro",
    location: "Pune",
    salary: "₹8-12 LPA",
    experience: "2-4 years",
    jobType: "Full-time",
    status: "new",
    feeType: "free",
    skills: ["SQL", "Python", "Tableau"],
  },
  {
    title: "Marketing Manager",
    company: "Brand Solutions",
    location: "Chennai",
    salary: "₹15-22 LPA",
    experience: "5-8 years",
    jobType: "Full-time",
    status: "verified",
    feeType: "percentage",
    feeAmount: "5% CTC",
    skills: ["Digital Marketing", "Brand Strategy", "Analytics"],
  },
  {
    title: "Customer Support Executive",
    company: "BPO Connect",
    location: "Bangalore",
    salary: "₹3-5 LPA",
    experience: "0-2 years",
    jobType: "Full-time",
    status: "urgent",
    feeType: "free",
    skills: ["Communication", "Problem Solving", "CRM"],
  },
  {
    title: "DevOps Engineer",
    company: "Cloud Systems Inc",
    location: "Remote",
    salary: "₹15-22 LPA",
    experience: "3-5 years",
    jobType: "Full-time",
    status: "verified",
    feeType: "fixed",
    feeAmount: "₹10,000",
    skills: ["AWS", "Docker", "Kubernetes"],
  },
]

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8 md:px-6">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-primary">Admin Verified</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">
            Verified Jobs
          </h1>
          <p className="mt-2 text-muted-foreground">
            Browse through our collection of verified job opportunities with transparent fee structures.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search jobs by title, company, or skills..."
                className="pl-10 h-11"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-3">
              <Select defaultValue="relevance">
                <SelectTrigger className="w-40 h-11">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Most Relevant</SelectItem>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="salary-high">Salary: High to Low</SelectItem>
                  <SelectItem value="salary-low">Salary: Low to High</SelectItem>
                </SelectContent>
              </Select>

              {/* Mobile Filter Button */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="h-11 w-11 lg:hidden">
                    <SlidersHorizontal className="h-4 w-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-full max-w-sm overflow-y-auto">
                  <div className="pt-6">
                    <FilterSidebar />
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-24">
              <Card className="border-border/60">
                <CardContent className="p-4">
                  <FilterSidebar />
                </CardContent>
              </Card>
            </div>
          </aside>

          {/* Jobs List */}
          <div className="flex-1 space-y-6">
            {/* Results Count */}
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing <span className="font-medium text-foreground">{jobsData.length}</span> verified jobs
              </p>
            </div>

            {/* Job Cards Grid */}
            <div className="space-y-4">
              {jobsData.map((job, index) => (
                <JobCard key={index} {...job} />
              ))}
            </div>

            {/* Load More */}
            <div className="flex justify-center pt-6">
              <Button variant="outline" size="lg">
                Load More Jobs
              </Button>
            </div>
          </div>

          {/* Sticky Membership Card - Desktop */}
          <aside className="hidden xl:block w-80 shrink-0">
            <div className="sticky top-24">
              <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Crown className="h-5 w-5 text-primary" />
                    <span className="text-sm font-semibold text-primary">Premium Access</span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    Unlock All Features
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Get unlimited access to verified jobs, priority application forwarding, and transparent fee visibility.
                  </p>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-3xl font-bold text-foreground">₹99</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      Apply to unlimited jobs
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      See fee before applying
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      Track application status
                    </li>
                  </ul>
                  <Button className="w-full" asChild>
                    <Link href="/register">
                      Join Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}
