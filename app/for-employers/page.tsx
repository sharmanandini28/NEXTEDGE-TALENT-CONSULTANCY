import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Link from "next/link"
import {
  Building2,
  CheckCircle2,
  FileText,
  Users,
  Send,
  ArrowRight,
  Shield,
  Clock,
  Target,
  Briefcase,
  UserCheck,
  BadgeCheck,
} from "lucide-react"

const workflowSteps = [
  {
    icon: FileText,
    title: "Submit Job",
    description: "Fill out the job submission form with role details, requirements, and your preferred fee structure.",
  },
  {
    icon: Shield,
    title: "Admin Review",
    description: "Our team reviews your submission for quality and compliance within 24-48 hours.",
  },
  {
    icon: BadgeCheck,
    title: "Job Published",
    description: "Your verified job listing goes live and is visible to our membership base.",
  },
  {
    icon: UserCheck,
    title: "Candidates Forwarded",
    description: "We screen applications and forward qualified, agreement-accepted candidates to you.",
  },
]

const benefits = [
  {
    icon: Users,
    title: "Pre-Screened Candidates",
    description: "Every candidate is reviewed by our admin team before being forwarded to you.",
  },
  {
    icon: Clock,
    title: "Save Hiring Time",
    description: "Reduce your screening workload with our pre-qualified candidate pool.",
  },
  {
    icon: Target,
    title: "Quality Applications",
    description: "Candidates must accept terms and pay membership, ensuring serious applicants only.",
  },
  {
    icon: Shield,
    title: "Compliance Ready",
    description: "Digital agreements and transparent fee structures protect both parties.",
  },
]

export default function ForEmployersPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border bg-primary py-20 md:py-28">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="container relative mx-auto px-4 md:px-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 mb-6">
                <Building2 className="h-4 w-4 text-primary-foreground" />
                <span className="text-sm font-medium text-primary-foreground">For Employers</span>
              </div>
              <h1 className="text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl text-balance">
                Hire Pre-Screened Candidates.
                <br />
                <span className="text-primary-foreground/80">Post Jobs for Free.</span>
              </h1>
              <p className="mt-6 text-lg text-primary-foreground/80 max-w-2xl">
                Submit your job requirements at no cost. Our admin team reviews applications
                and forwards only qualified, agreement-accepted candidates to you.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="#submit-job">
                    Submit Hiring Requirement
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                  <Link href="/contact">Contact Our Team</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                How Employer Hiring Works
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                A simple, transparent process from job submission to candidate forwarding.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
              {workflowSteps.map((step, index) => {
                const Icon = step.icon
                return (
                  <div key={index} className="relative">
                    <Card className="h-full border-border/60 hover:border-primary/30 transition-colors">
                      <CardContent className="p-6 text-center">
                        <div className="mb-4 flex items-center justify-center">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                        </div>
                        <div className="absolute -top-3 left-6 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                          {index + 1}
                        </div>
                        <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                      </CardContent>
                    </Card>
                    {index < workflowSteps.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 -right-4 w-8 border-t-2 border-dashed border-border" />
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 md:py-24 bg-muted/30 border-y border-border">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                Why Employers Choose NextEdge
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Get access to serious, pre-qualified candidates without the noise.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <Card key={index} className="border-border/60">
                    <CardContent className="p-6">
                      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Candidate Forwarding Explanation */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="grid gap-12 lg:grid-cols-2 items-center">
                <div>
                  <h2 className="text-2xl font-bold text-foreground md:text-3xl mb-6">
                    How Candidate Forwarding Works
                  </h2>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                        1
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">Candidate Applies</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Candidate sees your job, reviews the fee structure, and accepts the agreement.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                        2
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">Admin Reviews</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Our team screens the application for quality, relevance, and completeness.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                        3
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">Profile Forwarded</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Qualified candidates are forwarded to you with full profile details.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                        4
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">You Decide</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Review profiles and proceed with interviews at your convenience.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Trust/Compliance Card */}
                <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-primary" />
                      Trust & Compliance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">
                          All jobs are reviewed for authenticity and compliance
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">
                          Candidates digitally accept terms before applying
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">
                          Fee structures are transparent and agreed upon
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">
                          Admin screening ensures quality applications
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">
                          No cost to employers for job posting
                        </span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Job Submission Form Preview */}
        <section id="submit-job" className="py-16 md:py-24 bg-muted/30 border-t border-border">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                Submit Hiring Requirement
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Fill out the form below and our team will review your job posting within 24-48 hours.
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <Card className="border-border/60">
                <CardContent className="p-6 md:p-8">
                  <form className="space-y-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="companyName">Company Name</Label>
                        <Input id="companyName" placeholder="Your company name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contactName">Contact Person</Label>
                        <Input id="contactName" placeholder="Your name" />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="email@company.com" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" type="tel" placeholder="+91 XXXXX XXXXX" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="jobTitle">Job Title</Label>
                      <Input id="jobTitle" placeholder="e.g., Senior Software Engineer" />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select location" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="bangalore">Bangalore</SelectItem>
                            <SelectItem value="mumbai">Mumbai</SelectItem>
                            <SelectItem value="delhi">Delhi NCR</SelectItem>
                            <SelectItem value="hyderabad">Hyderabad</SelectItem>
                            <SelectItem value="chennai">Chennai</SelectItem>
                            <SelectItem value="pune">Pune</SelectItem>
                            <SelectItem value="remote">Remote</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="jobType">Job Type</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="fulltime">Full-time</SelectItem>
                            <SelectItem value="parttime">Part-time</SelectItem>
                            <SelectItem value="contract">Contract</SelectItem>
                            <SelectItem value="internship">Internship</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Job Description</Label>
                      <Textarea
                        id="description"
                        placeholder="Describe the role, responsibilities, and requirements..."
                        className="min-h-32 resize-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="feeStructure">Preferred Fee Structure</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select fee structure" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="free">Free (No charge to candidate)</SelectItem>
                          <SelectItem value="fixed">Fixed Amount</SelectItem>
                          <SelectItem value="percentage">Percentage of CTC</SelectItem>
                          <SelectItem value="discuss">Discuss with NextEdge</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      <Send className="mr-2 h-4 w-4" />
                      Submit Hiring Requirement
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                      By submitting, you agree to our terms and conditions. Job posting is free for employers.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
