"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Is ₹99/month refundable?",
    answer:
      "The membership fee is non-refundable once you've accessed the platform's services. However, you can cancel your subscription anytime to prevent future charges. We recommend exploring the platform thoroughly during your first month to ensure it meets your needs.",
  },
  {
    question: "Are job service charges same for every job?",
    answer:
      "No, service charges vary by job and employer. Some jobs are completely free, while others may have a fixed fee after joining or a percentage of your CTC. Every job listing clearly displays its service charge before you apply, ensuring complete transparency.",
  },
  {
    question: "Does every application go directly to employer?",
    answer:
      "No. All applications are first reviewed by our NextEdge admin team. We screen applications for quality and relevance before forwarding qualified candidates to employers. This ensures employers receive only the most suitable profiles, improving your chances of getting noticed.",
  },
  {
    question: "Can employer see my profile immediately?",
    answer:
      "Employers can only see profiles that have been reviewed and forwarded by our admin team. This protects your privacy and ensures your profile is presented to employers only when you're a strong match for their requirements.",
  },
  {
    question: "Does NextEdge guarantee a job?",
    answer:
      "No, we do not guarantee job placement. NextEdge provides access to verified job listings, transparent fee structures, and admin-screened application forwarding. Your success depends on your qualifications, interview performance, and alignment with employer requirements. We're here to support your journey, not promise outcomes.",
  },
  {
    question: "Can employers post jobs for free?",
    answer:
      "Yes, employers can submit job listings completely free of charge. Our team reviews each submission for quality and authenticity before publishing. This ensures candidates see only legitimate, verified opportunities while employers get access to our screened candidate pool.",
  },
]

export function FAQSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              Common Questions
            </div>
            <h2 className="text-pretty text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Everything you need to know about our platform
            </p>
          </div>

          {/* FAQ Accordion */}
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-xl border border-border bg-card px-6 data-[state=open]:border-primary/30 data-[state=open]:shadow-sm"
              >
                <AccordionTrigger className="text-left text-base font-medium hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
