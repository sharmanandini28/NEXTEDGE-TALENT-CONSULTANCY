"use client"

import { useState } from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Users,
  Building2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Crown,
  Send,
} from "lucide-react"

const candidateBenefits = [
  "Access all verified job listings",
  "See fee structure before applying",
  "Apply to unlimited jobs",
  "Track application status",
  "Digital agreement acceptance",
  "Priority support",
]

const employerBenefits = [
  "Post jobs for free",
  "Access pre-screened candidates",
  "Admin-verified applications",
  "Flexible fee structures",
  "Dedicated account support",
  "Quality candidate pool",
]

export default function RegisterPage() {
  const [selectedRole, setSelectedRole] = useState<"choice" | "candidate" | "employer">("choice")

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          {selectedRole === "choice" ? (
            // Role Selection
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h1 className="text-3xl font-bold text-foreground md:text-4xl">
                  Join NEXTEDGE-TALENT
                </h1>
                <p className="mt-4 text-muted-foreground">
                  Choose how you want to get started
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                {/* Candidate Card */}
                <Link href="/register/candidate">
                <Card
                  className="relative cursor-pointer border-border/60 hover:border-primary/50 transition-all hover:shadow-lg group"
                >
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                      <Crown className="h-3 w-3" />
                      Popular
                    </span>
                  </div>
                  <CardHeader className="text-center pb-2">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Users className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">Register as Candidate</CardTitle>
                    <CardDescription>
                      Find verified jobs with transparent fees
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center py-4 border-y border-border/50">
                      <span className="text-3xl font-bold text-foreground">₹99</span>
                      <span className="text-muted-foreground">/month</span>
                      <p className="text-xs text-muted-foreground mt-1">
                        Membership for full access
                      </p>
                    </div>

                    <ul className="space-y-3">
                      {candidateBenefits.map((benefit, index) => (
                        <li key={index} className="flex items-center gap-3">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                          <span className="text-sm text-muted-foreground">{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <Button className="w-full group-hover:bg-primary/90">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
                </Link>

                {/* Employer Card */}
                <Link href="/register/employer">
                <Card
                  className="cursor-pointer border-border/60 hover:border-primary/50 transition-all hover:shadow-lg group"
                >
                  <CardHeader className="text-center pb-2 pt-8">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Building2 className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">Register as Employer</CardTitle>
                    <CardDescription>
                      Post jobs and hire pre-screened talent
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center py-4 border-y border-border/50">
                      <span className="text-3xl font-bold text-foreground">Free</span>
                      <p className="text-xs text-muted-foreground mt-1">
                        No cost to post jobs
                      </p>
                    </div>

                    <ul className="space-y-3">
                      {employerBenefits.map((benefit, index) => (
                        <li key={index} className="flex items-center gap-3">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                          <span className="text-sm text-muted-foreground">{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <Button variant="outline" className="w-full">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
                </Link>
              </div>

              <p className="text-center mt-8 text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="text-primary hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          ) : selectedRole === "candidate" ? (
            // Candidate Registration Form
            <div className="max-w-xl mx-auto">
              <Button
                variant="ghost"
                size="sm"
                className="mb-6"
                onClick={() => setSelectedRole("choice")}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to selection
              </Button>

              <Card className="border-border/60">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Create Candidate Account</CardTitle>
                  <CardDescription>
                    Start your ₹99/month membership and access verified jobs
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" placeholder="First name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" placeholder="Last name" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="you@example.com" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" placeholder="+91 XXXXX XXXXX" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input id="password" type="password" placeholder="Create a strong password" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <Input id="confirmPassword" type="password" placeholder="Confirm your password" />
                    </div>

                    <div className="flex items-start space-x-2">
                      <Checkbox id="terms" className="mt-1" />
                      <label
                        htmlFor="terms"
                        className="text-sm text-muted-foreground cursor-pointer leading-relaxed"
                      >
                        I agree to the{" "}
                        <Link href="/about" className="text-primary hover:underline">
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link href="/about" className="text-primary hover:underline">
                          Privacy Policy
                        </Link>
                        . I understand that membership is ₹99/month and job-specific service charges may apply.
                      </label>
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      Create Account & Subscribe
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                      Your ₹99/month membership will begin after account creation.
                      You can cancel anytime.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          ) : (
            // Employer Registration Form
            <div className="max-w-xl mx-auto">
              <Button
                variant="ghost"
                size="sm"
                className="mb-6"
                onClick={() => setSelectedRole("choice")}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to selection
              </Button>

              <Card className="border-border/60">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Create Employer Account</CardTitle>
                  <CardDescription>
                    Post jobs for free and access pre-screened candidates
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name</Label>
                      <Input id="companyName" placeholder="Your company name" />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="contactName">Contact Person</Label>
                        <Input id="contactName" placeholder="Your name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="designation">Designation</Label>
                        <Input id="designation" placeholder="Your role" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="workEmail">Work Email</Label>
                      <Input id="workEmail" type="email" placeholder="you@company.com" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="workPhone">Phone Number</Label>
                      <Input id="workPhone" type="tel" placeholder="+91 XXXXX XXXXX" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="employerPassword">Password</Label>
                      <Input id="employerPassword" type="password" placeholder="Create a strong password" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="employerConfirmPassword">Confirm Password</Label>
                      <Input id="employerConfirmPassword" type="password" placeholder="Confirm your password" />
                    </div>

                    <div className="flex items-start space-x-2">
                      <Checkbox id="employerTerms" className="mt-1" />
                      <label
                        htmlFor="employerTerms"
                        className="text-sm text-muted-foreground cursor-pointer leading-relaxed"
                      >
                        I agree to the{" "}
                        <Link href="/about" className="text-primary hover:underline">
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link href="/about" className="text-primary hover:underline">
                          Privacy Policy
                        </Link>
                        . I confirm that I am authorized to hire on behalf of this company.
                      </label>
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      <Send className="mr-2 h-4 w-4" />
                      Create Employer Account
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                      Employer accounts are verified by our team within 24-48 hours.
                      Job posting is completely free.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
