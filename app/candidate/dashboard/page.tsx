"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MembershipStatusCard } from "@/components/membership-status-card"
import { MemberJobCard } from "@/components/member-job-card"
import { ApplicationTimeline } from "@/components/application-timeline"
import {
  Briefcase,
  MapPin,
  Sparkles,
  ArrowRight,
  Clock,
  FileText,
  TrendingUp,
  CheckCircle2,
  Settings,
  Star,
} from "lucide-react"
import { MOCK_JOBS, MOCK_APPLICATIONS } from "@/lib/constants/mock-data"

export default function CandidateDashboardPage() {
  const [membershipActive, setMembershipActive] = useState(true)

  // Mock user preferences
  const preferences = {
    categories: ["Sales", "BPO / Customer Support"],
    skills: ["Communication", "MS Excel", "English Speaking"],
    locations: ["Delhi NCR", "Work From Home"],
    experienceLevel: "1-3 Years",
  }

  // Filter jobs based on preferences
  const recommendedJobs = MOCK_JOBS.filter((job) => job.matchScore && job.matchScore >= 75)
    .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0))
    .slice(0, 3)

  // Get application timeline for most recent application
  const recentApplication = MOCK_APPLICATIONS[0]
  const applicationSteps = [
    {
      status: "applied" as const,
      label: "Applied",
      date: recentApplication?.appliedDate,
      isCompleted: true,
    },
    {
      status: "under_review" as const,
      label: "Under NextEdge Review",
      isCompleted: true,
    },
    {
      status: "forwarded" as const,
      label: "Forwarded to Employer",
      date: "May 3, 2026",
      isCompleted: recentApplication?.status === "forwarded",
      isActive: recentApplication?.status === "forwarded",
    },
    {
      status: "interview_scheduled" as const,
      label: "Interview",
      isCompleted: false,
    },
    {
      status: "selected" as const,
      label: "Selected",
      isCompleted: false,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Welcome back, Rahul</h1>
          <p className="text-muted-foreground">
            Here&apos;s what&apos;s happening with your job search
          </p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/candidate/preferences">
            <Settings className="h-4 w-4 mr-2" />
            Update Preferences
          </Link>
        </Button>
      </div>

      {/* Membership Toggle for Demo */}
      <div className="p-4 bg-secondary/50 rounded-lg flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium">Demo Mode: Toggle membership to see both states</span>
        </div>
        <Button
          variant={membershipActive ? "default" : "outline"}
          size="sm"
          onClick={() => setMembershipActive(!membershipActive)}
        >
          {membershipActive ? "Active" : "Inactive"}
        </Button>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue={membershipActive ? "member" : "preview"} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="member" disabled={!membershipActive}>
            <Sparkles className="h-4 w-4 mr-2" />
            Member View
          </TabsTrigger>
          <TabsTrigger value="preview">
            <Star className="h-4 w-4 mr-2" />
            {membershipActive ? "What Others See" : "Preview"}
          </TabsTrigger>
        </TabsList>

        {/* Member View */}
        <TabsContent value="member" className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Briefcase className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{MOCK_APPLICATIONS.length}</p>
                    <p className="text-xs text-muted-foreground">Applications</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-success/10 rounded-lg">
                    <CheckCircle2 className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">1</p>
                    <p className="text-xs text-muted-foreground">Forwarded</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{recommendedJobs.length * 2}</p>
                    <p className="text-xs text-muted-foreground">Matches</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-warning/10 rounded-lg">
                    <Clock className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">22</p>
                    <p className="text-xs text-muted-foreground">Days Left</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Preferences Summary */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Your Preferences</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/candidate/preferences">
                    Edit
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {preferences.categories.map((cat) => (
                  <Badge key={cat} variant="secondary" className="text-xs">
                    <Briefcase className="h-3 w-3 mr-1" />
                    {cat}
                  </Badge>
                ))}
                {preferences.locations.map((loc) => (
                  <Badge key={loc} variant="secondary" className="text-xs">
                    <MapPin className="h-3 w-3 mr-1" />
                    {loc}
                  </Badge>
                ))}
                <Badge variant="outline" className="text-xs">
                  {preferences.experienceLevel}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recommended Jobs */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Recommended Jobs</h2>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/candidate/jobs">
                    View All
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </Button>
              </div>
              <div className="grid gap-4">
                {recommendedJobs.map((job) => (
                  <MemberJobCard
                    key={job.id}
                    id={job.id}
                    title={job.title}
                    company={job.company}
                    salary={job.salary}
                    location={job.location}
                    experience={job.experience}
                    jobType={job.jobType}
                    workMode={job.workMode}
                    postedDate={job.postedDate}
                    skills={job.skills}
                    feeType={job.feeType}
                    feeAmount={job.feeAmount}
                    status={job.status}
                    matchScore={job.matchScore}
                    matchReasons={job.matchReasons}
                    isLocked={false}
                  />
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {/* Membership Card */}
              <MembershipStatusCard
                isActive={true}
                plan="Monthly Membership"
                price="₹99/month"
                startDate="Apr 15, 2026"
                renewalDate="May 15, 2026"
                daysRemaining={22}
                variant="compact"
              />

              {/* Recent Application */}
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Recent Application</CardTitle>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href="/candidate/applications">
                        <FileText className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-secondary/50 rounded-lg">
                    <p className="font-medium text-sm">{recentApplication?.jobTitle}</p>
                    <p className="text-xs text-muted-foreground">{recentApplication?.company}</p>
                  </div>
                  <ApplicationTimeline steps={applicationSteps} variant="vertical" />
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Preview View (What non-members see) */}
        <TabsContent value="preview" className="space-y-6">
          {/* Membership CTA */}
          <MembershipStatusCard
            isActive={false}
            plan="Monthly Membership"
            price="₹99/month"
          />

          {/* Locked Jobs Preview */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Available Jobs (Locked)</h2>
            <p className="text-sm text-muted-foreground">
              Activate your membership to view full job details, company names, and apply
            </p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {MOCK_JOBS.slice(0, 3).map((job) => (
                <MemberJobCard
                  key={job.id}
                  id={job.id}
                  title={job.title}
                  company={job.company}
                  salary={job.salary}
                  location={job.location}
                  experience={job.experience}
                  jobType={job.jobType}
                  workMode={job.workMode}
                  postedDate={job.postedDate}
                  skills={job.skills}
                  feeType={job.feeType}
                  feeAmount={job.feeAmount}
                  status={job.status}
                  matchScore={job.matchScore}
                  isLocked={true}
                />
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
