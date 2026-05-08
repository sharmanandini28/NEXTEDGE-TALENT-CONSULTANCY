"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { OnboardingStepper } from "@/components/onboarding-stepper"
import { InterestPreferenceSelector } from "@/components/interest-preference-selector"
import {
  ArrowLeft,
  ArrowRight,
  User,
  Briefcase,
  FileText,
  Sparkles,
  CheckCircle2,
  Upload,
  Phone,
  Mail,
  MapPin,
} from "lucide-react"

const steps = [
  { id: 1, title: "Basic Info", description: "Your contact details" },
  { id: 2, title: "Preferences", description: "Job interests" },
  { id: 3, title: "Profile", description: "Resume & experience" },
  { id: 4, title: "Membership", description: "Activate access" },
]

export default function CandidateRegistrationPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    about: "",
  })

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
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

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Progress Stepper */}
        <div className="mb-8">
          <OnboardingStepper steps={steps} currentStep={currentStep} variant="horizontal" />
        </div>

        {/* Step Content */}
        <Card>
          {/* Step 1: Basic Info */}
          {currentStep === 1 && (
            <>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Basic Information</CardTitle>
                    <CardDescription>
                      Tell us about yourself so employers can reach you
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        className="pl-9"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Mobile Number *</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        placeholder="+91 98765 43210"
                        className="pl-9"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">Current City *</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="city"
                        placeholder="e.g., New Delhi"
                        className="pl-9"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </>
          )}

          {/* Step 2: Preferences */}
          {currentStep === 2 && (
            <>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Briefcase className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Job Preferences</CardTitle>
                    <CardDescription>
                      Select your interests to get personalized job recommendations
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <InterestPreferenceSelector showSaveButton={false} />
              </CardContent>
            </>
          )}

          {/* Step 3: Profile */}
          {currentStep === 3 && (
            <>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Your Profile</CardTitle>
                    <CardDescription>
                      Upload your resume and tell us about your experience
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Resume Upload */}
                <div className="space-y-2">
                  <Label>Resume / CV</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-3" />
                    <p className="text-sm font-medium">Upload your resume</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      PDF, DOC, or DOCX (Max 5MB)
                    </p>
                    <Button variant="outline" size="sm" className="mt-4">
                      Choose File
                    </Button>
                  </div>
                </div>

                {/* About */}
                <div className="space-y-2">
                  <Label htmlFor="about">About You (Optional)</Label>
                  <Textarea
                    id="about"
                    placeholder="Brief summary of your experience and career goals..."
                    rows={4}
                    value={formData.about}
                    onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                  />
                </div>

                {/* Quick Experience */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Highest Education</Label>
                    <Input placeholder="e.g., B.Com, MBA" />
                  </div>
                  <div className="space-y-2">
                    <Label>Total Experience</Label>
                    <Input placeholder="e.g., 2 years" />
                  </div>
                </div>
              </CardContent>
            </>
          )}

          {/* Step 4: Membership */}
          {currentStep === 4 && (
            <>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Activate Your Membership</CardTitle>
                    <CardDescription>
                      Get full access to verified jobs and apply instantly
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Membership Card */}
                <div className="border-2 border-primary/30 rounded-xl p-6 bg-gradient-to-br from-primary/5 to-accent/5">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-sm text-muted-foreground">Monthly Plan</p>
                      <p className="text-4xl font-bold text-primary">
                        ₹99<span className="text-base font-normal text-muted-foreground">/month</span>
                      </p>
                    </div>
                    <Sparkles className="h-12 w-12 text-primary/30" />
                  </div>

                  <ul className="space-y-3 mb-6">
                    {[
                      "View full job descriptions & company names",
                      "Apply to unlimited verified jobs",
                      "Real-time application tracking",
                      "Priority support from NextEdge team",
                      "See service fee before applying",
                      "Personalized job recommendations",
                    ].map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <Button className="w-full" size="lg">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Activate Membership - ₹99
                  </Button>
                  <p className="text-xs text-center text-muted-foreground mt-3">
                    Cancel anytime. No questions asked.
                  </p>
                </div>

                {/* Skip option */}
                <div className="text-center">
                  <Button variant="ghost" asChild>
                    <Link href="/candidate/dashboard">
                      Skip for now - Continue without membership
                    </Link>
                  </Button>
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
            {currentStep < 4 ? (
              <Button onClick={handleNext}>
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button asChild>
                <Link href="/candidate/dashboard">
                  Go to Dashboard
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            )}
          </CardFooter>
        </Card>
      </main>
    </div>
  )
}
