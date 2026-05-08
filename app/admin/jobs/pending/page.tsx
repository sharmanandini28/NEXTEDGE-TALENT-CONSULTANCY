"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AdminReviewPanel } from "@/components/admin-review-panel"
import {
  ArrowLeft,
  Briefcase,
  Building2,
  MapPin,
  IndianRupee,
  Clock,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import { MOCK_PENDING_JOBS } from "@/lib/constants/mock-data"

export default function AdminPendingJobsPage() {
  const [expandedJob, setExpandedJob] = useState<string | null>(null)
  const [reviewedJobs, setReviewedJobs] = useState<string[]>([])

  const pendingJobs = MOCK_PENDING_JOBS.filter((job) => !reviewedJobs.includes(job.id))

  const handleApprove = (jobId: string, notes: string) => {
    setReviewedJobs([...reviewedJobs, jobId])
    setExpandedJob(null)
  }

  const handleReject = (jobId: string, notes: string) => {
    setReviewedJobs([...reviewedJobs, jobId])
    setExpandedJob(null)
  }

  const jobReviewChecklist = [
    { id: "employer_verified", label: "Employer is verified", checked: true },
    { id: "description_complete", label: "Job description is complete and clear", checked: false },
    { id: "salary_reasonable", label: "Salary range is reasonable for the role", checked: false },
    { id: "fee_valid", label: "Fee structure is valid and disclosed", checked: false },
    { id: "no_harmful", label: "No harmful or discriminatory content", checked: false },
    { id: "location_valid", label: "Location and work mode are specified", checked: false },
  ]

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
          <h1 className="text-2xl font-bold text-foreground">Pending Job Approvals</h1>
          <p className="text-muted-foreground">
            Review and approve job postings before they go live
          </p>
        </div>
        <Badge variant="secondary" className="text-lg px-4 py-1">
          {pendingJobs.length} pending
        </Badge>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-warning">{pendingJobs.length}</p>
            <p className="text-xs text-muted-foreground">Pending Review</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-success">{reviewedJobs.length}</p>
            <p className="text-xs text-muted-foreground">Reviewed Today</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-muted-foreground">24-48h</p>
            <p className="text-xs text-muted-foreground">Avg Review Time</p>
          </CardContent>
        </Card>
      </div>

      {/* Jobs List */}
      <div className="space-y-4">
        {pendingJobs.map((job) => (
          <Card key={job.id} className={expandedJob === job.id ? "border-primary/50" : ""}>
            <CardHeader className="pb-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-warning/20 text-warning border-warning/30">
                      <Clock className="h-3 w-3 mr-1" />
                      Pending Review
                    </Badge>
                  </div>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-muted-foreground" />
                    {job.title}
                  </CardTitle>
                  <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Building2 className="h-4 w-4" />
                      {job.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <IndianRupee className="h-4 w-4" />
                      {job.salary}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    Submitted: {job.createdAt}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
                  >
                    {expandedJob === job.id ? (
                      <>
                        <ChevronUp className="h-4 w-4 mr-1" />
                        Collapse
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4 mr-1" />
                        Review
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardHeader>

            {expandedJob === job.id && (
              <CardContent className="space-y-6 border-t pt-6">
                {/* Job Details */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Job Type</p>
                      <p>{job.jobType}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Work Mode</p>
                      <p>{job.workMode}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Experience</p>
                      <p>{job.experience}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Fee Type</p>
                      <p className="capitalize">{job.feeType}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Fee Amount</p>
                      <p>{job.feeAmount || "N/A"}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Skills Required</p>
                      <div className="flex flex-wrap gap-1">
                        {job.skills.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Review Panel */}
                <AdminReviewPanel
                  type="job"
                  title={job.title}
                  subtitle={`Posted by ${job.company}`}
                  metadata={[
                    { label: "Company", value: job.company },
                    { label: "Salary", value: job.salary },
                    { label: "Location", value: job.location },
                    { label: "Fee Type", value: job.feeType },
                  ]}
                  checklist={jobReviewChecklist}
                  onApprove={(notes) => handleApprove(job.id, notes)}
                  onReject={(notes) => handleReject(job.id, notes)}
                  onRequestChanges={(notes) => handleReject(job.id, notes)}
                />
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      {pendingJobs.length === 0 && (
        <Card className="p-12 text-center">
          <div className="space-y-3">
            <CheckCircle2 className="h-12 w-12 mx-auto text-success" />
            <h3 className="font-semibold">All caught up!</h3>
            <p className="text-sm text-muted-foreground">
              No pending job approvals at the moment
            </p>
            <Button variant="outline" asChild>
              <Link href="/admin/dashboard">Back to Dashboard</Link>
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
