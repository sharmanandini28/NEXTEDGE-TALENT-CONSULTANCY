"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ForwardedCandidateCard } from "@/components/forwarded-candidate-card"
import {
  Briefcase,
  Plus,
  Users,
  Clock,
  CheckCircle2,
  ArrowRight,
  Building2,
  Shield,
  AlertCircle,
} from "lucide-react"
import { MOCK_EMPLOYER_JOBS, MOCK_FORWARDED_CANDIDATES } from "@/lib/constants/mock-data"

export default function EmployerDashboardPage() {
  const pendingJobs = MOCK_EMPLOYER_JOBS.filter((j) => j.status === "pending").length
  const approvedJobs = MOCK_EMPLOYER_JOBS.filter((j) => j.status === "approved").length
  const totalForwarded = MOCK_EMPLOYER_JOBS.reduce((sum, j) => sum + j.forwardedCount, 0)
  const newCandidates = MOCK_FORWARDED_CANDIDATES.filter((c) => c.status === "new").length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Employer Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, TechInnovate Solutions
          </p>
        </div>
        <Button asChild>
          <Link href="/employer/jobs/new">
            <Plus className="h-4 w-4 mr-2" />
            Post New Job
          </Link>
        </Button>
      </div>

      {/* Verification Banner */}
      <Card className="border-success/30 bg-success/5">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-success/10 rounded-lg">
              <Shield className="h-5 w-5 text-success" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-success">Verified Employer</p>
              <p className="text-sm text-muted-foreground">
                Your company is verified. All job postings will be reviewed by our admin team before going live.
              </p>
            </div>
            <Badge className="bg-success/20 text-success border-success/30">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              Verified
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{MOCK_EMPLOYER_JOBS.length}</p>
                <p className="text-xs text-muted-foreground">Total Jobs</p>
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
                <p className="text-2xl font-bold">{pendingJobs}</p>
                <p className="text-xs text-muted-foreground">Pending Review</p>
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
                <p className="text-2xl font-bold">{approvedJobs}</p>
                <p className="text-xs text-muted-foreground">Approved</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Users className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalForwarded}</p>
                <p className="text-xs text-muted-foreground">Candidates</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Jobs Table */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">My Jobs</CardTitle>
                <CardDescription>Recent job postings and their status</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/employer/jobs">
                  View All
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job Title</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Candidates</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_EMPLOYER_JOBS.slice(0, 4).map((job) => (
                  <TableRow key={job.id}>
                    <TableCell className="font-medium">{job.title}</TableCell>
                    <TableCell>
                      <Badge
                        className={
                          job.status === "approved"
                            ? "bg-success/20 text-success border-success/30"
                            : job.status === "pending"
                            ? "bg-warning/20 text-warning border-warning/30"
                            : "bg-muted text-muted-foreground"
                        }
                      >
                        {job.status === "approved" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                        {job.status === "pending" && <Clock className="h-3 w-3 mr-1" />}
                        {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{job.createdAt}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{job.forwardedCount}</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* New Candidates Alert */}
        <Card className={newCandidates > 0 ? "border-accent/30" : ""}>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">New Candidates</CardTitle>
              {newCandidates > 0 && (
                <Badge className="bg-accent/20 text-accent border-accent/30">
                  {newCandidates} new
                </Badge>
              )}
            </div>
            <CardDescription>Candidates forwarded by NextEdge admin</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {MOCK_FORWARDED_CANDIDATES.filter((c) => c.status === "new")
              .slice(0, 2)
              .map((candidate) => (
                <div
                  key={candidate.id}
                  className="p-3 border rounded-lg space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-sm">{candidate.name}</p>
                    <Badge variant="secondary" className="text-xs">
                      New
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Applied for: {candidate.appliedJob}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {candidate.skills.slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="outline" className="text-[10px] px-1.5">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            <Button variant="outline" className="w-full" asChild>
              <Link href="/employer/candidates">
                View All Candidates
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* How It Works Info */}
      <Card className="border-info/30 bg-info/5">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <AlertCircle className="h-5 w-5 text-info flex-shrink-0 mt-0.5" />
            <div className="space-y-2">
              <p className="text-sm font-medium">How NextEdge Works for Employers</p>
              <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                <li>Submit your job posting with salary and requirements</li>
                <li>Our admin team reviews and approves the listing</li>
                <li>Pre-screened candidates apply and accept fee agreements</li>
                <li>We forward qualified candidates to you for interviews</li>
                <li>You hire the best fit - service fee applies only on joining</li>
              </ol>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
