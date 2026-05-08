import { RoleBasedNavbar } from "@/components/role-based-navbar"
import { PublicLockedJobCard } from "@/components/public-locked-job-card"
import { SuccessStoryCard } from "@/components/success-story-card"
import { FeedbackCard } from "@/components/feedback-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import Link from "next/link"
import {
  Shield,
  FileCheck,
  UserCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Building2,
  Users,
  IndianRupee,
  Lock,
  Eye,
  Send,
  Award,
} from "lucide-react"

const publicJobPreviews = [
  {
    title: "Sales Executive",
    salaryRange: "₹18,000 - ₹25,000",
    location: "Delhi NCR",
    experience: "0-2 Years",
    jobType: "Full-time",
    workMode: "On-site",
    postedDate: "2 days ago",
    skills: ["Communication", "Sales", "MS Excel"],
  },
  {
    title: "Customer Support Executive",
    salaryRange: "₹15,000 - ₹22,000",
    location: "Mumbai",
    experience: "Fresher",
    jobType: "Full-time",
    workMode: "Hybrid",
    postedDate: "1 day ago",
    skills: ["English", "Hindi", "Problem Solving"],
  },
]

const successStories = [
  {
    name: "Rahul Sharma",
    location: "Delhi",
    previousRole: "Fresher",
    currentRole: "Sales Manager",
    company: "Leading FMCG Company",
    salaryIncrease: "+120%",
    joinedDate: "March 2024",
    quote:
      "NextEdge helped me find my first job and guided me throughout. The transparent fees gave me confidence.",
    journey: ["Registered", "Selected Preferences", "Applied", "Interviewed", "Joined"],
  },
  {
    name: "Priya Patel",
    location: "Mumbai",
    previousRole: "BPO Agent",
    currentRole: "Team Lead",
    company: "IT Services MNC",
    salaryIncrease: "+85%",
    joinedDate: "January 2024",
    quote:
      "The admin screening ensured I only appeared for serious opportunities. No time wasted on fake jobs.",
    journey: ["Membership", "Shortlisted", "3 Interviews", "Selected"],
  },
]

const feedbacks = [
  {
    name: "Amit Kumar",
    role: "Placed as HR Executive",
    category: "HR",
    rating: 5,
    review:
      "Excellent platform! The membership fee is worth it. I could see all charges upfront before applying.",
    date: "April 2024",
  },
  {
    name: "Sneha Reddy",
    role: "Placed as Accountant",
    category: "Finance",
    rating: 5,
    review:
      "Finally, a consultancy that shows fees before applying. Got placed within 3 weeks of activating membership.",
    date: "March 2024",
  },
  {
    name: "Mohammed Ali",
    role: "Placed as Sales Executive",
    category: "Sales",
    rating: 4,
    review:
      "Good experience overall. The job recommendations based on my preferences were accurate.",
    date: "February 2024",
  },
]

const howItWorksSteps = [
  {
    icon: Users,
    title: "Register & Select Interests",
    description: "Create your profile and select job categories, skills, and preferred locations.",
  },
  {
    icon: Sparkles,
    title: "Activate Membership",
    description: "Pay ₹99/month to unlock full job access and personalized recommendations.",
  },
  {
    icon: Eye,
    title: "View Relevant Jobs",
    description: "See jobs matching your interests with company names and full details.",
  },
  {
    icon: FileCheck,
    title: "Accept Agreement",
    description: "Review job-specific fees and accept transparent agreement before applying.",
  },
  {
    icon: UserCheck,
    title: "Admin Screening",
    description: "Your application is reviewed by NextEdge admin before forwarding to employer.",
  },
  {
    icon: Send,
    title: "Employer Review",
    description: "Qualified candidates are forwarded to employers for interview scheduling.",
  },
]

const faqs = [
  {
    question: "What does the ₹99/month membership include?",
    answer:
      "The membership gives you full access to view job listings, company names, detailed job descriptions, and the ability to apply to unlimited jobs. You also get personalized job recommendations based on your interests.",
  },
  {
    question: "Are there any hidden charges?",
    answer:
      "No hidden charges. The ₹99/month is your membership fee. Any job-specific service charges (if applicable) are clearly shown BEFORE you apply, and you must accept an agreement with all fees disclosed.",
  },
  {
    question: "Does NextEdge guarantee a job?",
    answer:
      "No, we do not guarantee job placement. We provide access to verified opportunities, transparent processes, and admin-screened application forwarding. Your success depends on your qualifications and interview performance.",
  },
  {
    question: "How does admin screening work?",
    answer:
      "When you apply, your application goes to NextEdge admin first. We verify your profile matches the job requirements, check documentation, and only forward qualified candidates to employers. This protects both candidates and employers.",
  },
  {
    question: "Can employers post jobs for free?",
    answer:
      "Yes, employers can submit job listings for free. Each job is reviewed by our admin team for authenticity before being published. Employers only see candidates who have been screened by NextEdge.",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <RoleBasedNavbar />

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-success/10 text-success border-success/30">
              <Shield className="h-3 w-3 mr-1" />
              Trusted by 10,000+ Candidates
            </Badge>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Verified Jobs.{" "}
              <span className="text-primary">Transparent Fees.</span>
              <br />
              Admin-Screened Applications.
            </h1>

            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Apply to real opportunities with clear fee structures. Every
              application is reviewed by our team before reaching employers.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="text-base px-8" asChild>
                <Link href="/register/candidate">
                  <Sparkles className="h-5 w-5 mr-2" />
                  Register as Candidate
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8" asChild>
                <Link href="/for-employers">
                  <Building2 className="h-5 w-5 mr-2" />
                  Post a Job as Employer
                </Link>
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success" />
                No hidden charges
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success" />
                Agreement before apply
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success" />
                Admin-screened applications
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Limited Job Preview Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <Badge variant="secondary" className="mb-4">
              <Lock className="h-3 w-3 mr-1" />
              Limited Preview
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Sample Job Listings
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Full job details and company names are visible only to members
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {publicJobPreviews.map((job, index) => (
              <PublicLockedJobCard key={index} {...job} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button size="lg" asChild>
              <Link href="/register/candidate">
                <Sparkles className="h-5 w-5 mr-2" />
                Activate ₹99/month Membership to Unlock Full Jobs
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/30">
              <Award className="h-3 w-3 mr-1" />
              Success Stories
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Real Candidates, Real Results
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              See how NextEdge has helped candidates find their dream jobs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {successStories.map((story, index) => (
              <SuccessStoryCard key={index} {...story} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button variant="outline" asChild>
              <Link href="/success-stories">
                View More Success Stories
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Candidate Feedback Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              What Candidates Say
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Verified feedback from placed candidates
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {feedbacks.map((feedback, index) => (
              <FeedbackCard key={index} {...feedback} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button variant="outline" asChild>
              <Link href="/feedback">
                Read More Feedback
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              How NextEdge Works
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              A transparent, admin-controlled recruitment process
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {howItWorksSteps.map((step, index) => (
              <Card key={index} className="border-border/60 hover:shadow-lg transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <step.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                          Step {index + 1}
                        </span>
                      </div>
                      <h3 className="font-semibold text-foreground">{step.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Transparency Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <IndianRupee className="h-12 w-12 mx-auto mb-6 opacity-80" />
            <h2 className="text-3xl md:text-4xl font-bold">
              Complete Fee Transparency
            </h2>
            <p className="mt-4 text-lg opacity-90 max-w-2xl mx-auto">
              Every job listing shows its fee structure clearly. You see the
              exact charges before applying - no surprises, no hidden costs.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Free Jobs", desc: "No service charge" },
                { label: "Flat Fee", desc: "Fixed amount shown" },
                { label: "% of CTC", desc: "Percentage disclosed" },
                { label: "Partner Fee", desc: "Partner charges shown" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-primary-foreground/10 backdrop-blur"
                >
                  <p className="font-semibold">{item.label}</p>
                  <p className="text-sm opacity-80">{item.desc}</p>
                </div>
              ))}
            </div>

            <Button size="lg" variant="secondary" className="mt-10" asChild>
              <Link href="/pricing">
                View Full Pricing Details
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Employer CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-primary/20 overflow-hidden">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2">
                  <div className="p-8 md:p-10">
                    <Badge variant="secondary" className="mb-4">
                      For Employers
                    </Badge>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                      Post Jobs for Free
                    </h2>
                    <p className="mt-3 text-muted-foreground">
                      Submit your job requirements at no cost. Our admin team
                      reviews and publishes them. You receive only screened,
                      qualified candidates.
                    </p>

                    <ul className="mt-6 space-y-3">
                      {[
                        "Free job posting",
                        "Admin-screened candidates only",
                        "No unqualified applications",
                        "Quality over quantity",
                      ].map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <Button className="mt-8" asChild>
                      <Link href="/for-employers">
                        Learn More
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                  <div className="bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 p-8 md:p-10 flex items-center justify-center">
                    <div className="text-center">
                      <Building2 className="h-16 w-16 text-primary mx-auto mb-4" />
                      <p className="text-3xl font-bold text-foreground">500+</p>
                      <p className="text-muted-foreground">Partner Employers</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Frequently Asked Questions
              </h2>
            </div>

            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`faq-${index}`}
                  className="bg-card border border-border rounded-xl px-6"
                >
                  <AccordionTrigger className="text-left font-medium hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-foreground text-background">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-background rounded-lg flex items-center justify-center">
                  <span className="text-foreground font-bold text-sm">NE</span>
                </div>
                <span className="font-bold">NEXTEDGE</span>
              </div>
              <p className="text-sm text-background/70">
                Transparent job consultancy with admin-controlled recruitment process.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">For Candidates</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li><Link href="/jobs" className="hover:text-background">Browse Jobs</Link></li>
                <li><Link href="/pricing" className="hover:text-background">Membership Pricing</Link></li>
                <li><Link href="/success-stories" className="hover:text-background">Success Stories</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">For Employers</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li><Link href="/for-employers" className="hover:text-background">Post a Job</Link></li>
                <li><Link href="/about" className="hover:text-background">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-background">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li><Link href="/terms" className="hover:text-background">Terms of Service</Link></li>
                <li><Link href="/privacy" className="hover:text-background">Privacy Policy</Link></li>
                <li><Link href="/refund" className="hover:text-background">Refund Policy</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-background/20 text-center text-sm text-background/60">
            <p>&copy; 2024 NEXTEDGE-TALENT CONSULTANCY. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
