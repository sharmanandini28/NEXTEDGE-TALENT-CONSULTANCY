import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import {
  Shield,
  Eye,
  Users,
  Heart,
  Target,
  CheckCircle2,
  Building2,
  Award,
} from "lucide-react"

const values = [
  {
    icon: Eye,
    title: "Transparency",
    description:
      "We believe in complete fee disclosure. Every job listing shows its service charge upfront, so you always know what to expect.",
  },
  {
    icon: Shield,
    title: "Candidate Protection",
    description:
      "Digital agreements, admin screening, and clear terms ensure candidates are informed and protected throughout the process.",
  },
  {
    icon: CheckCircle2,
    title: "Verified Opportunities",
    description:
      "Every job is reviewed by our admin team before publishing. We verify legitimacy to protect our candidate community.",
  },
  {
    icon: Building2,
    title: "Employer Support",
    description:
      "We help employers access pre-screened, serious candidates while maintaining fair and transparent hiring practices.",
  },
]

const processSteps = [
  {
    title: "Job Submission",
    description: "Employers submit job requirements with their preferred fee structure.",
  },
  {
    title: "Admin Review",
    description: "Our team reviews and verifies every job for authenticity and compliance.",
  },
  {
    title: "Candidate Application",
    description: "Members see job details, fees, and accept terms before applying.",
  },
  {
    title: "Application Screening",
    description: "Admin screens applications for quality and relevance.",
  },
  {
    title: "Profile Forwarding",
    description: "Qualified candidates are forwarded to employers with full profiles.",
  },
  {
    title: "Hiring Decision",
    description: "Employers review and proceed with interviews and hiring.",
  },
]

const stats = [
  { value: "5,000+", label: "Verified Jobs" },
  { value: "50,000+", label: "Candidates" },
  { value: "1,000+", label: "Employer Partners" },
  { value: "95%", label: "Satisfaction Rate" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-b from-muted/30 to-background py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card px-4 py-1.5 mb-6">
                <Award className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-foreground">About NextEdge</span>
              </div>
              <h1 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl text-balance">
                Building Trust in
                <br />
                <span className="text-primary">Job Consultancy</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
                We&apos;re on a mission to transform the job consultancy experience with
                transparency, verified opportunities, and candidate-first practices.
              </p>
            </div>
          </div>
        </section>

        {/* Brand Story */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="grid gap-12 lg:grid-cols-2 items-center">
                <div>
                  <h2 className="text-2xl font-bold text-foreground md:text-3xl mb-6">
                    Our Story
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      NEXTEDGE-TALENT CONSULTANCY was founded with a simple belief: job seekers
                      deserve transparency, and employers deserve quality candidates.
                    </p>
                    <p>
                      In an industry often plagued by hidden fees and unclear processes, we set
                      out to build something different. A platform where every fee is visible
                      upfront, every application is screened, and every job is verified.
                    </p>
                    <p>
                      Today, we serve thousands of candidates and hundreds of employers across
                      India, connecting talent with opportunity through trust and transparency.
                    </p>
                  </div>
                </div>

                <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
                  <CardContent className="p-8">
                    <div className="grid grid-cols-2 gap-6">
                      {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                          <p className="text-3xl font-bold text-primary">{stat.value}</p>
                          <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 md:py-24 bg-muted/30 border-y border-border">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="grid gap-8 md:grid-cols-2">
                <Card className="border-border/60">
                  <CardContent className="p-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-6">
                      <Target className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-4">Our Mission</h3>
                    <p className="text-muted-foreground">
                      To provide transparent, ethical consultancy support that connects serious
                      job seekers with verified opportunities while protecting both candidates
                      and employers through clear agreements and admin oversight.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border/60">
                  <CardContent className="p-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-6">
                      <Heart className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-4">Our Vision</h3>
                    <p className="text-muted-foreground">
                      To become India&apos;s most trusted job consultancy platform, where transparency
                      is the norm, not the exception, and where every candidate and employer
                      can participate with confidence.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Why NextEdge Exists */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                Why NextEdge Exists
              </h2>
              <p className="mt-4 text-muted-foreground">
                We saw problems in the industry and built solutions.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-border/60">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-red-500 mb-2">The Problem</h4>
                    <p className="text-sm text-muted-foreground">
                      Hidden fees, unclear terms, and unverified job postings leave candidates
                      vulnerable and employers frustrated with unqualified applications.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-primary mb-2">Our Solution</h4>
                    <p className="text-sm text-muted-foreground">
                      Transparent fees on every job, admin-verified listings, digital agreements,
                      and screened applications that protect and serve both sides.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Admin Screened Process */}
        <section className="py-16 md:py-24 bg-muted/30 border-y border-border">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                Our Admin-Screened Process
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Every step is designed to ensure quality and trust for all parties.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />
                <div className="space-y-8">
                  {processSteps.map((step, index) => (
                    <div key={index} className="flex gap-6 items-start">
                      <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                        {index + 1}
                      </div>
                      <Card className="flex-1 border-border/60">
                        <CardContent className="p-6">
                          <h4 className="font-semibold text-foreground mb-2">{step.title}</h4>
                          <p className="text-sm text-muted-foreground">{step.description}</p>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">Our Values</h2>
              <p className="mt-4 text-muted-foreground">
                The principles that guide everything we do.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <Card key={index} className="border-border/60 hover:border-primary/30 transition-colors">
                    <CardContent className="p-6 text-center">
                      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Team/Operations Placeholder */}
        <section className="py-16 md:py-24 bg-muted/30 border-t border-border">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">Our Team</h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Dedicated professionals committed to transforming job consultancy.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto">
              <Card className="border-border/60">
                <CardContent className="p-8 text-center">
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                    <Users className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Operations Team</h3>
                  <p className="text-sm text-muted-foreground">
                    Handles job verification and candidate screening
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border/60">
                <CardContent className="p-8 text-center">
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                    <Shield className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Compliance Team</h3>
                  <p className="text-sm text-muted-foreground">
                    Ensures transparency and agreement adherence
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border/60">
                <CardContent className="p-8 text-center">
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                    <Heart className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Support Team</h3>
                  <p className="text-sm text-muted-foreground">
                    Assists candidates and employers throughout the process
                  </p>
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
