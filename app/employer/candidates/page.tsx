"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ForwardedCandidateCard } from "@/components/forwarded-candidate-card"
import {
  Search,
  Users,
  CheckCircle2,
  Clock,
  Calendar,
  Filter,
  Briefcase,
} from "lucide-react"
import { MOCK_FORWARDED_CANDIDATES, MOCK_EMPLOYER_JOBS } from "@/lib/constants/mock-data"

export default function EmployerCandidatesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [jobFilter, setJobFilter] = useState("all")

  const filteredCandidates = MOCK_FORWARDED_CANDIDATES.filter((candidate) => {
    if (searchQuery && !candidate.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }
    if (statusFilter !== "all" && candidate.status !== statusFilter) {
      return false
    }
    return true
  })

  const newCount = MOCK_FORWARDED_CANDIDATES.filter((c) => c.status === "new").length
  const shortlistedCount = MOCK_FORWARDED_CANDIDATES.filter((c) => c.status === "shortlisted").length
  const interviewCount = MOCK_FORWARDED_CANDIDATES.filter((c) => c.status === "interview").length
  const selectedCount = MOCK_FORWARDED_CANDIDATES.filter((c) => c.status === "selected").length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Forwarded Candidates</h1>
        <p className="text-muted-foreground">
          Pre-screened candidates forwarded by NextEdge admin team
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-accent/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Users className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">{newCount}</p>
                <p className="text-xs text-muted-foreground">New</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <CheckCircle2 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{shortlistedCount}</p>
                <p className="text-xs text-muted-foreground">Shortlisted</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-warning/10 rounded-lg">
                <Calendar className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">{interviewCount}</p>
                <p className="text-xs text-muted-foreground">Interview</p>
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
                <p className="text-2xl font-bold">{selectedCount}</p>
                <p className="text-xs text-muted-foreground">Selected</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search candidates..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={jobFilter} onValueChange={setJobFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <Briefcase className="h-4 w-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Filter by job" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Jobs</SelectItem>
                {MOCK_EMPLOYER_JOBS.filter((j) => j.status === "approved").map((job) => (
                  <SelectItem key={job.id} value={job.id}>
                    {job.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <Filter className="h-4 w-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="shortlisted">Shortlisted</SelectItem>
                <SelectItem value="interview">Interview</SelectItem>
                <SelectItem value="selected">Selected</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Candidates Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCandidates.map((candidate) => (
          <ForwardedCandidateCard
            key={candidate.id}
            id={candidate.id}
            name={candidate.name}
            email={candidate.email}
            phone={candidate.phone}
            location={candidate.location}
            experience={candidate.experience}
            education={candidate.education}
            skills={candidate.skills}
            appliedJob={candidate.appliedJob}
            appliedDate={candidate.appliedDate}
            adminNote={candidate.adminNote}
            status={candidate.status}
          />
        ))}
      </div>

      {filteredCandidates.length === 0 && (
        <Card className="p-12 text-center">
          <div className="space-y-3">
            <Users className="h-12 w-12 mx-auto text-muted-foreground" />
            <h3 className="font-semibold">No candidates found</h3>
            <p className="text-sm text-muted-foreground">
              {searchQuery || statusFilter !== "all"
                ? "Try adjusting your search or filters"
                : "Candidates will appear here once they are forwarded by our admin team"}
            </p>
            {(searchQuery || statusFilter !== "all") && (
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("")
                  setStatusFilter("all")
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* Info Card */}
      <Card className="border-muted">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <Clock className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium">About Forwarded Candidates</p>
              <p className="text-sm text-muted-foreground">
                All candidates shown here have been pre-screened by the NextEdge admin team. 
                They have accepted the job-specific agreement including fee disclosure. 
                You can directly shortlist, schedule interviews, or mark them as selected.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
