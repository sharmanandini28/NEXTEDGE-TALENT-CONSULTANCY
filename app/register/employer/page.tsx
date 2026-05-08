"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { OnboardingStepper } from "@/components/onboarding-stepper"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  User,
  FileText,
  CheckCircle2,
  Phone,
  Mail,
  Globe,
  MapPin,
  Shield,
} from "lucide-react"

const steps = [
  { id: 1, title: "Contact Info", description: "Your details" },
  { id: 2, title: "Company", description: "Business info" },
  { id: 3, title: "Verification", description: "Submit docs" },
]

const INDUSTRIES = [
  "IT / Software",
  "BPO / KPO",
  "Banking / Finance",
  "Retail / E-commerce",
  "Manufacturing",
  "Healthcare",
  "Education",
  "Real Estate",
  "Media / Entertainment",
  "Other",
]

const COMPANY_SIZES = [
  "1-10 employees",
  "11-50 employees",
  "51-200 employees",
  "201-500 employees",
  "500+ employees",
]

export default function EmployerRegistrationPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full border-success/30">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-8 w-8 text-success" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Registration Submitted</h2>
            <p className="text-muted-foreground mb-6">
              Your employer registration is under review. Our team will verify your 
              company details and notify you within 24-48 hours.
            </p>
            <div className="space-y-3">
              <Button className="w-full" asChild>
                <Link href="/employer/dashboard">Go to Dashboard (Preview)</Link>
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link href="/">Return to Home</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">NE</span>
              </div>
              <div>
                <span className="font-bold text-foreground text-sm">NEXTEDGE</span>
                <span className="text-[10px] text-muted-foreground block -mt-0.5">
                  TALENT CONSULTANCY
                </span>
              </div>
            </Link>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Already registered? Login</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Progress Stepper */}
        <div className="mb-8">
          <OnboardingStepper steps={steps} currentStep={currentStep} variant="horizontal" />
        </div>

        <Card>
          {/* Step 1: Contact Info */}
          {currentStep === 1 && (
            <>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Contact Information</CardTitle>
                    <CardDescription>
                      Your details as the primary point of contact
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your Full Name *</Label>
                    <Input id="name" placeholder="Enter your name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="designation">Designation *</Label>
                    <Input id="designation" placeholder="e.g., HR Manager" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Work Email *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        className="pl-9"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        placeholder="+91 98765 43210"
                        className="pl-9"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </>
          )}

          {/* Step 2: Company Info */}
          {currentStep === 2 && (
            <>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Company Information</CardTitle>
                    <CardDescription>
                      Tell us about your organization
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="company">Company Name *</Label>
                  <Input id="company" placeholder="Enter your company name" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Industry *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        {INDUSTRIES.map((industry) => (
                          <SelectItem key={industry} value={industry}>
                            {industry}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Company Size *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select size" />
                      </SelectTrigger>
                      <SelectContent>
                        {COMPANY_SIZES.map((size) => (
                          <SelectItem key={size} value={size}>
                            {size}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Company Website</Label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="website"
                      placeholder="https://www.yourcompany.com"
                      className="pl-9"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Office Address *</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Textarea
                      id="address"
                      placeholder="Enter your office address"
                      className="pl-9 min-h-20"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="about">About Company</Label>
                  <Textarea
                    id="about"
                    placeholder="Brief description of your company..."
                    rows={3}
                  />
                </div>
              </CardContent>
            </>
          )}

          {/* Step 3: Verification */}
          {currentStep === 3 && (
            <>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Verification Documents</CardTitle>
                    <CardDescription>
                      Submit documents for company verification
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* GST Upload */}
                <div className="space-y-2">
                  <Label>GST Certificate (Optional)</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <FileText className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm">Upload GST Certificate</p>
                    <p className="text-xs text-muted-foreground mt-1">PDF, JPG or PNG (Max 5MB)</p>
                    <Button variant="outline" size="sm" className="mt-3">
                      Choose File
                    </Button>
                  </div>
                </div>

                {/* Company Registration */}
                <div className="space-y-2">
                  <Label>Company Registration Certificate</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <FileText className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm">Upload Registration Certificate</p>
                    <p className="text-xs text-muted-foreground mt-1">PDF, JPG or PNG (Max 5MB)</p>
                    <Button variant="outline" size="sm" className="mt-3">
                      Choose File
                    </Button>
                  </div>
                </div>

                {/* Terms */}
                <div className="p-4 bg-secondary/50 rounded-lg space-y-4">
                  <div className="flex items-start space-x-3">
                    <Checkbox id="terms" className="mt-1" />
                    <label htmlFor="terms" className="text-sm cursor-pointer">
                      I confirm that all information provided is accurate and I have the authority 
                      to register on behalf of this company.
                    </label>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Checkbox id="agree" className="mt-1" />
                    <label htmlFor="agree" className="text-sm cursor-pointer">
                      I agree to the{" "}
                      <Link href="/terms" className="text-primary underline">
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link href="/privacy" className="text-primary underline">
                        Privacy Policy
                      </Link>
                    </label>
                  </div>
                </div>

                {/* Verification Notice */}
                <div className="flex items-start gap-3 p-4 bg-info/10 border border-info/30 rounded-lg">
                  <Shield className="h-5 w-5 text-info flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Verification Process</p>
                    <p className="text-sm text-muted-foreground">
                      Our team will review your submission and verify your company details.
                      You will receive confirmation within 24-48 hours. You can start exploring
                      the dashboard in the meantime.
                    </p>
                  </div>
                </div>
              </CardContent>
            </>
          )}

          {/* Footer Navigation */}
          <CardFooter className="flex justify-between border-t pt-6">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            {currentStep < 3 ? (
              <Button onClick={handleNext}>
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleSubmit}>
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Submit for Verification
              </Button>
            )}
          </CardFooter>
        </Card>
      </main>
    </div>
  )
}
