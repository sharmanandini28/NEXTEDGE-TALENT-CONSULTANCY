"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Briefcase,
  Users,
  FileText,
  CreditCard,
  TrendingUp,
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Building2,
  Shield,
  Activity,
} from "lucide-react"
import { ADMIN_STATS, MOCK_AUDIT_LOGS, MOCK_PENDING_JOBS, MOCK_PENDING_APPLICATIONS } from "@/lib/constants/mock-data"

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            NextEdge Operations Control Center
          </p>
        </div>
        <Badge className="bg-primary/20 text-primary border-primary/30 w-fit">
          <Shield className="h-3 w-3 mr-1" />
          Super Admin
        </Badge>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-warning/30">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-warning/10 rounded-lg">
                  <Briefcase className="h-5 w-5 text-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{ADMIN_STATS.pendingJobs}</p>
                  <p className="text-xs text-muted-foreground">Pending Jobs</p>
                </div>
              </div>
              <AlertTriangle className="h-5 w-5 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-accent/30">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <FileText className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{ADMIN_STATS.pendingApplications}</p>
                  <p className="text-xs text-muted-foreground">Pending Apps</p>
                </div>
              </div>
              <Clock className="h-5 w-5 text-accent" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-success/10 rounded-lg">
                <Users className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">{ADMIN_STATS.activeMemberships.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Active Members</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <CreditCard className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{ADMIN_STATS.paymentsPending}</p>
                <p className="text-xs text-muted-foreground">Payments Due</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Button asChild variant="outline" className="h-auto p-4 flex flex-col items-start gap-2">
          <Link href="/admin/jobs/pending">
            <div className="flex items-center gap-2 w-full">
              <Briefcase className="h-5 w-5 text-warning" />
              <span className="font-medium">Review Jobs</span>
              <Badge variant="secondary" className="ml-auto">
                {ADMIN_STATS.pendingJobs}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground text-left">
              Approve or reject pending job postings
            </p>
          </Link>
        </Button>
        <Button asChild variant="outline" className="h-auto p-4 flex flex-col items-start gap-2">
          <Link href="/admin/applications">
            <div className="flex items-center gap-2 w-full">
              <FileText className="h-5 w-5 text-accent" />
              <span className="font-medium">Screen Applications</span>
              <Badge variant="secondary" className="ml-auto">
                {ADMIN_STATS.pendingApplications}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground text-left">
              Review and forward candidate applications
            </p>
          </Link>
        </Button>
        <Button asChild variant="outline" className="h-auto p-4 flex flex-col items-start gap-2">
          <Link href="/admin/candidates">
            <div className="flex items-center gap-2 w-full">
              <Users className="h-5 w-5 text-primary" />
              <span className="font-medium">Manage Candidates</span>
            </div>
            <p className="text-xs text-muted-foreground text-left">
              View all registered candidates
            </p>
          </Link>
        </Button>
        <Button asChild variant="outline" className="h-auto p-4 flex flex-col items-start gap-2">
          <Link href="/admin/employers">
            <div className="flex items-center gap-2 w-full">
              <Building2 className="h-5 w-5 text-success" />
              <span className="font-medium">Manage Employers</span>
            </div>
            <p className="text-xs text-muted-foreground text-left">
              View and verify employer accounts
            </p>
          </Link>
        </Button>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Pipeline Overview */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Application Pipeline</CardTitle>
                <CardDescription>Current status of candidate applications</CardDescription>
              </div>
              <Activity className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              {[
                { label: "Submitted", count: 156, percent: 100, color: "bg-muted" },
                { label: "Under Screening", count: 12, percent: 8, color: "bg-warning" },
                { label: "Forwarded", count: 89, percent: 57, color: "bg-accent" },
                { label: "Interview Scheduled", count: 34, percent: 22, color: "bg-primary" },
                { label: "Selected", count: 28, percent: 18, color: "bg-success" },
              ].map((stage) => (
                <div key={stage.label} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{stage.label}</span>
                    <span className="text-muted-foreground">{stage.count}</span>
                  </div>
                  <Progress value={stage.percent} className="h-2" />
                </div>
              ))}
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{ADMIN_STATS.totalCandidates.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Total Candidates</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-success">{ADMIN_STATS.totalEmployers}</p>
                <p className="text-xs text-muted-foreground">Employers</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-accent">{ADMIN_STATS.totalPlacements}</p>
                <p className="text-xs text-muted-foreground">Placements</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Recent Activity</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/admin/audit">
                  View All
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_AUDIT_LOGS.slice(0, 5).map((log) => (
                <div key={log.id} className="flex items-start gap-3">
                  <div
                    className={`p-1.5 rounded-full mt-0.5 ${
                      log.action.includes("Approved")
                        ? "bg-success/10"
                        : log.action.includes("Rejected")
                        ? "bg-destructive/10"
                        : log.action.includes("Forwarded")
                        ? "bg-accent/10"
                        : "bg-primary/10"
                    }`}
                  >
                    {log.action.includes("Approved") ? (
                      <CheckCircle2 className="h-3 w-3 text-success" />
                    ) : log.action.includes("Rejected") ? (
                      <AlertTriangle className="h-3 w-3 text-destructive" />
                    ) : (
                      <Activity className="h-3 w-3 text-primary" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{log.action}</p>
                    <p className="text-xs text-muted-foreground truncate">{log.details}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">{log.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Items Tables */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Pending Jobs */}
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Jobs Awaiting Review</CardTitle>
                <CardDescription>{MOCK_PENDING_JOBS.length} jobs need approval</CardDescription>
              </div>
              <Button size="sm" asChild>
                <Link href="/admin/jobs/pending">
                  Review All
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
                  <TableHead>Company</TableHead>
                  <TableHead>Submitted</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_PENDING_JOBS.slice(0, 3).map((job) => (
                  <TableRow key={job.id}>
                    <TableCell className="font-medium">{job.title}</TableCell>
                    <TableCell className="text-muted-foreground">{job.company}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{job.createdAt}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Pending Applications */}
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Applications to Screen</CardTitle>
                <CardDescription>{MOCK_PENDING_APPLICATIONS.length} applications pending</CardDescription>
              </div>
              <Button size="sm" asChild>
                <Link href="/admin/applications">
                  Screen All
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Candidate</TableHead>
                  <TableHead>Job</TableHead>
                  <TableHead>Applied</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_PENDING_APPLICATIONS.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell className="font-medium">{app.candidateName}</TableCell>
                    <TableCell className="text-muted-foreground">{app.jobTitle}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{app.appliedDate}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
