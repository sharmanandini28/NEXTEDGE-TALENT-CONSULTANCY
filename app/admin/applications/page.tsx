"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AdminReviewPanel } from "@/components/admin-review-panel"
import { FeeBadge } from "@/components/fee-badge"
import {
  ArrowLeft,
  User,
  Briefcase,
  MapPin,
  FileText,
  Send,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Clock,
  GraduationCap,
} from "lucide-react"
import { MOCK_PENDING_APPLICATIONS } from "@/lib/constants/mock-data"

export default function AdminApplicationsPage() {
  const [selectedApplication, setSelectedApplication] = useState<string | null>(null)
  const [processedApplications, setProcessedApplications] = useState<string[]>([])

  const pendingApplications = MOCK_PENDING_APPLICATIONS.filter(
    (app) => !processedApplications.includes(app.id)
  )

  const selectedApp = MOCK_PENDING_APPLICATIONS.find((app) => app.id === selectedApplication)

  const applicationChecklist = [
    { id: "profile_complete", label: "Candidate profile is complete", checked: true },
    { id: "resume_reviewed", label: "Resume has been reviewed", checked: false },
    { id: "skills_match", label: "Skills match job requirements", checked: false },
    { id: "experience_match", label: "Experience level is appropriate", checked: false },
    { id: "agreement_accepted", label: "Fee agreement has been accepted", checked: true },
    { id: "no_red_flags", label: "No red flags in application", checked: false },
  ]

  const handleForward = (appId: string, notes: string) => {
    setProcessedApplications([...processedApplications, appId])
    setSelectedApplication(null)
  }

  const handleReject = (appId: string, notes: string) => {
    setProcessedApplications([...processedApplications, appId])
    setSelectedApplication(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/admin/dashboard">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-foreground">Application Screening</h1>
          <p className="text-muted-foreground">
            Review candidate applications and forward to employers
          </p>
        </div>
        <Badge variant="secondary" className="text-lg px-4 py-1">
          {pendingApplications.length} pending
        </Badge>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-accent">{pendingApplications.length}</p>
            <p className="text-xs text-muted-foreground">To Screen</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-success">{processedApplications.length}</p>
            <p className="text-xs text-muted-foreground">Processed Today</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">89</p>
            <p className="text-xs text-muted-foreground">Forwarded (Total)</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-muted-foreground">72%</p>
            <p className="text-xs text-muted-foreground">Approval Rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Applications List */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Applications Queue</CardTitle>
            <CardDescription>Click to review and screen</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {pendingApplications.map((app) => (
              <div
                key={app.id}
                className={`p-3 border rounded-lg cursor-pointer transition-all hover:border-primary/50 ${
                  selectedApplication === app.id ? "border-primary bg-primary/5" : ""
                }`}
                onClick={() => setSelectedApplication(app.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary text-sm">
                        {app.candidateName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{app.candidateName}</p>
                      <p className="text-xs text-muted-foreground truncate max-w-32">
                        {app.jobTitle}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>
            ))}

            {pendingApplications.length === 0 && (
              <div className="text-center py-8">
                <CheckCircle2 className="h-10 w-10 mx-auto text-success mb-3" />
                <p className="text-sm text-muted-foreground">All applications processed!</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Review Panel */}
        <div className="lg:col-span-2">
          {selectedApp ? (
            <Card>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Badge className="bg-accent/20 text-accent border-accent/30 mb-2">
                      <Clock className="h-3 w-3 mr-1" />
                      Pending Screening
                    </Badge>
                    <CardTitle className="text-lg">Application Review</CardTitle>
                  </div>
                  <FeeBadge type={selectedApp.feeType} amount={selectedApp.feeAmount} />
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Candidate Info */}
                <div className="p-4 bg-secondary/50 rounded-lg">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-14 w-14">
                      <AvatarFallback className="bg-primary/10 text-primary text-lg">
                        {selectedApp.candidateName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{selectedApp.candidateName}</h3>
                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {selectedApp.candidateLocation}
                        </span>
                        <span className="flex items-center gap-1">
                          <GraduationCap className="h-4 w-4" />
                          {selectedApp.candidateExperience}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-3">
                        {selectedApp.candidateSkills.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Applied Job */}
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Briefcase className="h-4 w-4" />
                    Applied for
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{selectedApp.jobTitle}</p>
                      <p className="text-sm text-muted-foreground">{selectedApp.company}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Applied</p>
                      <p className="text-sm font-medium">{selectedApp.appliedDate}</p>
                    </div>
                  </div>
                </div>

                {/* Resume Preview */}
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <span className="font-medium">Resume</span>
                    </div>
                    <Button variant="outline" size="sm">
                      View Full Resume
                    </Button>
                  </div>
                </div>

                {/* Agreement Status */}
                <div className="flex items-center gap-2 p-3 bg-success/10 border border-success/30 rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-success" />
                  <div>
                    <p className="text-sm font-medium">Fee Agreement Accepted</p>
                    <p className="text-xs text-muted-foreground">
                      Candidate has accepted {selectedApp.feeType} fee: {selectedApp.feeAmount}
                    </p>
                  </div>
                </div>

                {/* Review Panel */}
                <AdminReviewPanel
                  type="application"
                  title={selectedApp.candidateName}
                  subtitle={`Applying for ${selectedApp.jobTitle}`}
                  metadata={[
                    { label: "Candidate", value: selectedApp.candidateName },
                    { label: "Location", value: selectedApp.candidateLocation },
                    { label: "Experience", value: selectedApp.candidateExperience },
                    { label: "Fee", value: selectedApp.feeAmount || "N/A" },
                  ]}
                  checklist={applicationChecklist}
                  onApprove={(notes) => handleForward(selectedApp.id, notes)}
                  onReject={(notes) => handleReject(selectedApp.id, notes)}
                  onRequestChanges={(notes) => handleReject(selectedApp.id, notes)}
                />
              </CardContent>
            </Card>
          ) : (
            <Card className="h-full flex items-center justify-center p-12">
              <div className="text-center space-y-3">
                <User className="h-12 w-12 mx-auto text-muted-foreground" />
                <h3 className="font-semibold">Select an Application</h3>
                <p className="text-sm text-muted-foreground">
                  Click on an application from the queue to start screening
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
