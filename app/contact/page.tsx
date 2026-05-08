import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Users,
  Building2,
  CreditCard,
  FileText,
  HelpCircle,
} from "lucide-react"
import Link from "next/link"

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "support@nextedge-talent.com",
    href: "mailto:support@nextedge-talent.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+91 98765 43210",
    href: "https://wa.me/919876543210",
  },
  {
    icon: MapPin,
    title: "Office",
    value: "Bangalore, Karnataka, India",
    href: "#",
  },
]

const supportCategories = [
  {
    icon: Users,
    title: "Candidate Support",
    description: "Help with applications, membership, and job search",
    email: "candidates@nextedge-talent.com",
  },
  {
    icon: Building2,
    title: "Employer Support",
    description: "Help with job posting and candidate forwarding",
    email: "employers@nextedge-talent.com",
  },
  {
    icon: CreditCard,
    title: "Payment Support",
    description: "Help with billing, refunds, and transactions",
    email: "billing@nextedge-talent.com",
  },
  {
    icon: FileText,
    title: "Agreement Support",
    description: "Help with job agreements and terms",
    email: "legal@nextedge-talent.com",
  },
]

const quickFaqs = [
  {
    question: "How do I reset my password?",
    answer:
      "You can reset your password from the login page by clicking 'Forgot Password'. You'll receive a reset link on your registered email.",
  },
  {
    question: "How do I cancel my membership?",
    answer:
      "You can cancel your membership from your account settings. Your access will continue until the end of your billing period.",
  },
  {
    question: "How long does job verification take?",
    answer:
      "Our admin team typically reviews and verifies job submissions within 24-48 hours.",
  },
  {
    question: "How do I track my application status?",
    answer:
      "Login to your dashboard to view all your applications and their current status in real-time.",
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Header */}
        <section className="border-b border-border bg-gradient-to-b from-muted/30 to-background py-16 md:py-20">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card px-4 py-1.5 mb-6">
              <HelpCircle className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Help & Support</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
              Contact Us
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Have questions? We&apos;re here to help. Reach out to our team and we&apos;ll get back to you within 24 hours.
            </p>
          </div>
        </section>

        {/* Contact Info + Form Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2 max-w-6xl mx-auto">
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">Get in Touch</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {contactInfo.map((item, index) => {
                      const Icon = item.icon
                      return (
                        <Link key={index} href={item.href}>
                          <Card className="border-border/60 hover:border-primary/30 transition-colors h-full">
                            <CardContent className="p-4 flex items-center gap-4">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                                <Icon className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-foreground">{item.title}</p>
                                <p className="text-sm text-muted-foreground">{item.value}</p>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      )
                    })}
                  </div>
                </div>

                {/* Support Categories */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Support Departments</h3>
                  <div className="space-y-3">
                    {supportCategories.map((category, index) => {
                      const Icon = category.icon
                      return (
                        <Card key={index} className="border-border/60">
                          <CardContent className="p-4 flex items-start gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                              <Icon className="h-5 w-5 text-primary" />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-sm font-semibold text-foreground">{category.title}</h4>
                              <p className="text-xs text-muted-foreground mt-0.5">{category.description}</p>
                              <p className="text-xs text-primary mt-1">{category.email}</p>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* Quick FAQ */}
        <section className="py-16 md:py-24 bg-muted/30 border-t border-border">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
              <Card className="border-border/60">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <HelpCircle className="h-5 w-5 text-primary" />
                    Quick Help
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {quickFaqs.map((faq, index) => (
                      <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger className="text-left text-sm">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-sm">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>

              <div className="mt-8 text-center">
                <p className="text-muted-foreground">
                  Still have questions?{" "}
                  <Link href="/pricing" className="text-primary hover:underline">
                    Check our pricing FAQ
                  </Link>{" "}
                  or{" "}
                  <Link href="/about" className="text-primary hover:underline">
                    learn more about us
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
