"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Briefcase,
  CheckCircle2,
  Shield,
  Eye,
  Users,
  Building2,
  LogIn,
} from "lucide-react"

const trustPoints = [
  {
    icon: CheckCircle2,
    title: "Verified Jobs Only",
    description: "Every listing is admin-reviewed",
  },
  {
    icon: Shield,
    title: "Transparent Fees",
    description: "Know charges before applying",
  },
  {
    icon: Eye,
    title: "Track Applications",
    description: "Real-time status updates",
  },
]

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left Panel - Brand/Trust */}
        <div className="hidden lg:flex flex-col justify-between bg-primary p-12 text-primary-foreground">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground/20">
                <Briefcase className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                NEXTEDGE<span className="text-primary-foreground/80">-TALENT</span>
              </span>
            </Link>
          </div>

          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
                Welcome back to
                <br />
                your career journey
              </h1>
              <p className="mt-4 text-lg text-primary-foreground/80">
                Access verified opportunities with transparent consultancy support.
              </p>
            </div>

            <div className="space-y-4">
              {trustPoints.map((point, index) => {
                const Icon = point.icon
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-foreground/20">
                      <Icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{point.title}</h4>
                      <p className="text-sm text-primary-foreground/70">{point.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} NEXTEDGE-TALENT. All rights reserved.
          </div>
        </div>

        {/* Right Panel - Login Form */}
        <div className="flex items-center justify-center p-6 md:p-12">
          <div className="w-full max-w-md space-y-8">
            {/* Mobile Logo */}
            <div className="lg:hidden text-center">
              <Link href="/" className="inline-flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                  <Briefcase className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold tracking-tight text-foreground">
                  NEXTEDGE<span className="text-primary">-TALENT</span>
                </span>
              </Link>
            </div>

            <div className="text-center lg:text-left">
              <h2 className="text-2xl font-bold text-foreground">Sign in to your account</h2>
              <p className="mt-2 text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link href="/register" className="text-primary hover:underline">
                  Register here
                </Link>
              </p>
            </div>

            <Tabs defaultValue="candidate" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="candidate" className="gap-2">
                  <Users className="h-4 w-4" />
                  Candidate
                </TabsTrigger>
                <TabsTrigger value="employer" className="gap-2">
                  <Building2 className="h-4 w-4" />
                  Employer
                </TabsTrigger>
              </TabsList>

              <TabsContent value="candidate">
                <Card className="border-border/60">
                  <CardHeader>
                    <CardTitle className="text-lg">Candidate Login</CardTitle>
                    <CardDescription>
                      Access your job applications and membership.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="candidate-email">Email</Label>
                        <Input
                          id="candidate-email"
                          type="email"
                          placeholder="you@example.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="candidate-password">Password</Label>
                          <Link
                            href="#"
                            className="text-xs text-primary hover:underline"
                          >
                            Forgot password?
                          </Link>
                        </div>
                        <Input
                          id="candidate-password"
                          type="password"
                          placeholder="Enter your password"
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="remember-candidate" />
                        <label
                          htmlFor="remember-candidate"
                          className="text-sm text-muted-foreground cursor-pointer"
                        >
                          Remember me for 30 days
                        </label>
                      </div>
                      <Button type="submit" className="w-full">
                        <LogIn className="mr-2 h-4 w-4" />
                        Sign in as Candidate
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="employer">
                <Card className="border-border/60">
                  <CardHeader>
                    <CardTitle className="text-lg">Employer Login</CardTitle>
                    <CardDescription>
                      Access your job postings and candidate profiles.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="employer-email">Work Email</Label>
                        <Input
                          id="employer-email"
                          type="email"
                          placeholder="you@company.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="employer-password">Password</Label>
                          <Link
                            href="#"
                            className="text-xs text-primary hover:underline"
                          >
                            Forgot password?
                          </Link>
                        </div>
                        <Input
                          id="employer-password"
                          type="password"
                          placeholder="Enter your password"
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="remember-employer" />
                        <label
                          htmlFor="remember-employer"
                          className="text-sm text-muted-foreground cursor-pointer"
                        >
                          Remember me for 30 days
                        </label>
                      </div>
                      <Button type="submit" className="w-full">
                        <LogIn className="mr-2 h-4 w-4" />
                        Sign in as Employer
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Admin Note */}
            <div className="rounded-lg border border-border bg-muted/30 p-4">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Admin Access:</strong> Admin login is available through a separate secure portal. Contact support if you need admin credentials.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
