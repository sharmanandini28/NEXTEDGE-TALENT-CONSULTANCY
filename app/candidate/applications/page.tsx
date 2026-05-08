"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ApplicationTimeline } from "@/components/application-timeline"
import { FeeBadge } from "@/components/fee-badge"
import {
  Building2,
  Calendar,
  FileText,
  ExternalLink,
  Clock,
  MessageSquare,
} from "lucide-react"
import Link from "next/link"
import { MOCK_APPLICATIONS } from "@/lib/constants/mock-data"

type ApplicationStatus = "applied" | "under_review" | "admin_screening" | "forwarded" | "interview_scheduled" | "selected" | "joined" | "rejected"

const getStatusBadge = (status: ApplicationStatus) => {
  switch (status) {
    case "applied":
      return <Badge variant="secondary">Applied</Badge>
    case "under_review":
      return <Badge className="bg-info/20 text-info border-info/30">Under Review</Badge>
    case "admin_screening":
      return <Badge className="bg-warning/20 text-warning border-warning/30">Admin Screening</Badge>
    case "forwarded":
      return <Badge className="bg-accent/20 text-accent border-accent/30">Forwarded</Badge>
    case "interview_scheduled":
      return <Badge className="bg-primary/20 text-primary border-primary/30">Interview Scheduled</Badge>
    case "selected":
      return <Badge className="bg-success/20 text-success border-success/30">Selected</Badge>
    case "joined":
      return <Badge className="bg-success text-success-foreground">Joined</Badge>
    case "rejected":
      return <Badge variant="destructive">Not Selected</Badge>
  }
}

const getTimelineSteps = (status: ApplicationStatus, appliedDate: string, interviewDate?: string) => {
  const statusOrder: ApplicationStatus[] = [
    "applied",
    "under_review",
    "admin_screening",
    "forwarded",
    "interview_scheduled",
    "selected",
    "joined",
  ]

  const currentIndex = statusOrder.indexOf(status)
  const isRejected = status === "rejected"

  return [
    {
      status: "applied" as const,
      label: "Applied",
      date: appliedDate,
      isCompleted: currentIndex >= 0 && !isRejected,
    },
    {
      status: "under_review" as const,
      label: "Under Review",
      description: "NextEdge team reviewing your application",
      isCompleted: currentIndex >= 1 && !isRejected,
      isActive: currentIndex === 1,
    },
    {
      status: "admin_screening" as const,
      label: "Admin Screening",
      description: "Profile being evaluated for employer fit",
      isCompleted: currentIndex >= 2 && !isRejected,
      isActive: currentIndex === 2,
    },
    {
      status: "forwarded" as const,
      label: "Forwarded to Employer",
      description: "Your profile has been sent to the company",
      isCompleted: currentIndex >= 3 && !isRejected,
      isActive: currentIndex === 3,
    },
    {
      status: "interview_scheduled" as const,
      label: "Interview",
      date: interviewDate,
      description: interviewDate ? `Scheduled for ${interviewDate}` : "Waiting for employer response",
      isCompleted: currentIndex >= 4 && !isRejected,
      isActive: currentIndex === 4,
    },
    {
      status: "selected" as const,
      label: "Selected",
      description: "Congratulations! You have been selected",
      isCompleted: currentIndex >= 5 && !isRejected,
      isActive: currentIndex === 5,
      isRejected: isRejected,
    },
  ]
}

export default function CandidateApplicationsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Applications</h1>
        <p className="text-muted-foreground">
          Track the status of your job applications
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">{MOCK_APPLICATIONS.length}</p>
            <p className="text-xs text-muted-foreground">Total Applications</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-accent">1</p>
            <p className="text-xs text-muted-foreground">Forwarded</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-warning">1</p>
            <p className="text-xs text-muted-foreground">In Screening</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-success">1</p>
            <p className="text-xs text-muted-foreground">Interview</p>
          </CardContent>
        </Card>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {MOCK_APPLICATIONS.map((application) => (
          <Card key={application.id} className="overflow-hidden">
            <CardHeader className="pb-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {getStatusBadge(application.status)}
                    {application.feeAmount && (
                      <FeeBadge
                        type={application.feeAmount.includes("%") ? "percentage" : "flat"}
                        amount={application.feeAmount}
                      />
                    )}
                  </div>
                  <CardTitle className="text-lg">{application.jobTitle}</CardTitle>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Building2 className="h-4 w-4" />
                    {application.company}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    Applied {application.appliedDate}
                  </div>
                  {application.interviewDate && (
                    <div className="flex items-center gap-1.5 text-xs text-primary font-medium">
                      <Clock className="h-3.5 w-3.5" />
                      Interview: {application.interviewDate}
                    </div>
                  )}
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Admin Note */}
              {application.adminNote && (
                <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center gap-1.5 text-xs text-primary mb-1">
                    <MessageSquare className="h-3 w-3" />
                    NextEdge Admin Note
                  </div>
                  <p className="text-sm text-foreground">{application.adminNote}</p>
                </div>
              )}

              {/* Timeline */}
              <div className="border rounded-lg p-4">
                <h4 className="text-sm font-semibold mb-4">Application Progress</h4>
                <ApplicationTimeline
                  steps={getTimelineSteps(
                    application.status,
                    application.appliedDate,
                    application.interviewDate
                  )}
                  variant="horizontal"
                />
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/candidate/jobs/${application.jobId}`}>
                    <ExternalLink className="h-4 w-4 mr-1" />
                    View Job
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/candidate/agreements">
                    <FileText className="h-4 w-4 mr-1" />
                    View Agreement
                  </Link>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/contact">
                    Need Help?
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {MOCK_APPLICATIONS.length === 0 && (
        <Card className="p-12 text-center">
          <div className="space-y-3">
            <FileText className="h-12 w-12 mx-auto text-muted-foreground" />
            <h3 className="font-semibold">No applications yet</h3>
            <p className="text-sm text-muted-foreground">
              Start applying to jobs to track your progress here
            </p>
            <Button asChild>
              <Link href="/candidate/jobs">Browse Jobs</Link>
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
