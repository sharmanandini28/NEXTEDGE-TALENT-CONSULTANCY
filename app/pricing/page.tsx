import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PricingCard } from "@/components/pricing-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { CheckCircle2, AlertCircle, Info, Shield, Wallet, FileCheck } from "lucide-react"

const membershipFeatures = [
  "Access to all verified job listings",
  "View job-specific fees before applying",
  "Apply to unlimited jobs per month",
  "Accept job agreements digitally",
  "Track application status in real-time",
  "Admin-screened application forwarding",
  "Priority customer support",
  "Career tips and resources",
]

const feeExamples = [
  {
    type: "Free",
    description: "No service charge",
    example: "₹0",
    when: "Entry-level positions, high-volume hiring",
  },
  {
    type: "Fixed Amount",
    description: "One-time fee after joining",
    example: "₹5,000 - ₹15,000",
    when: "Mid-level positions, specific skill roles",
  },
  {
    type: "Percentage of CTC",
    description: "Percentage after offer acceptance",
    example: "5% - 10% CTC",
    when: "Senior roles, specialized positions",
  },
  {
    type: "Partner Fee",
    description: "Fee disclosed by hiring partner",
    example: "Varies",
    when: "Partner company placements",
  },
]

const pricingFaqs = [
  {
    question: "What is included in the ₹99/month membership?",
    answer:
      "The membership gives you access to all verified job listings, ability to see job-specific fees before applying, unlimited job applications, digital agreement acceptance, real-time application tracking, and priority customer support.",
  },
  {
    question: "Why do some jobs have service charges?",
    answer:
      "Service charges vary by job based on hiring complexity, screening requirements, and placement support needed. All charges are disclosed upfront before you apply, ensuring complete transparency.",
  },
  {
    question: "When do I pay the job-specific service charge?",
    answer:
      "Job-specific service charges are only payable after you receive and accept a job offer. You never pay anything during the application process beyond the membership fee.",
  },
  {
    question: "Can I get a refund on my membership?",
    answer:
      "Membership fees are non-refundable once the subscription period has started. However, you can cancel anytime to prevent future charges.",
  },
  {
    question: "Are there any hidden fees?",
    answer:
      "No. We believe in complete transparency. The only fees are: (1) ₹99/month membership, and (2) job-specific service charges that are always shown before you apply.",
  },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-b from-muted/30 to-background py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card px-4 py-1.5 mb-6">
              <Wallet className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Transparent Pricing</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl text-balance">
              Simple Membership. <br />
              <span className="text-primary">Transparent Job Charges.</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              One affordable membership fee. Clear job-specific charges shown before you apply.
              No hidden costs. No surprises.
            </p>
          </div>
        </section>

        {/* Pricing Card Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-md mx-auto">
              <PricingCard
                title="Candidate Membership"
                price="₹99"
                period="month"
                description="Everything you need to find your next opportunity"
                features={membershipFeatures}
                buttonText="Get Started Today"
                buttonHref="/register"
                highlighted={true}
                badge="Most Popular"
              />
            </div>

            {/* Trust note */}
            <div className="mt-8 max-w-md mx-auto">
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-4 flex items-start gap-3">
                  <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground">
                    Job-specific service charges, if applicable, are shown separately before
                    you apply and are only payable after you receive a job offer.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Dynamic Service Charges Section */}
        <section className="py-16 md:py-24 bg-muted/30 border-y border-border">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                Understanding Job-Specific Charges
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Different jobs may have different service charges based on the role,
                hiring complexity, and placement support required.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <Card className="border-border/60 overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="font-semibold">Fee Type</TableHead>
                      <TableHead className="font-semibold">Description</TableHead>
                      <TableHead className="font-semibold">Example</TableHead>
                      <TableHead className="font-semibold hidden md:table-cell">Typically For</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {feeExamples.map((fee, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{fee.type}</TableCell>
                        <TableCell className="text-muted-foreground">{fee.description}</TableCell>
                        <TableCell className="font-medium text-primary">{fee.example}</TableCell>
                        <TableCell className="text-muted-foreground hidden md:table-cell">{fee.when}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </div>

            {/* Key Points */}
            <div className="mt-12 grid gap-6 md:grid-cols-3 max-w-4xl mx-auto">
              <Card className="border-border/60">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Always Visible</h3>
                  <p className="text-sm text-muted-foreground">
                    Fee type and amount shown on every job listing before you apply.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border/60">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <FileCheck className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Agreement Based</h3>
                  <p className="text-sm text-muted-foreground">
                    You accept terms digitally before applying. No surprises.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border/60">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Wallet className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Pay After Offer</h3>
                  <p className="text-sm text-muted-foreground">
                    Service charges only apply after you receive and accept an offer.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Important Notes Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
              <Card className="border-border/60">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-primary" />
                    Important Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">
                        <strong className="text-foreground">No Guarantee:</strong> NextEdge provides
                        transparent consultancy support but does not guarantee job placement.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">
                        <strong className="text-foreground">Admin Screening:</strong> All applications
                        are reviewed by our admin team before forwarding to employers.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">
                        <strong className="text-foreground">Digital Agreement:</strong> You must accept
                        the job-specific agreement before your application is processed.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">
                        <strong className="text-foreground">Refund Policy:</strong> Membership fees
                        are non-refundable. Service charges may have specific refund terms per job.
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-muted/30 border-t border-border">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                Pricing FAQ
              </h2>
              <p className="mt-4 text-muted-foreground">
                Common questions about our pricing and fees.
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                {pricingFaqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
