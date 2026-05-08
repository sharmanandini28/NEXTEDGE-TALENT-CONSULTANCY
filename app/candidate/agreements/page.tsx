"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FeeBadge } from "@/components/fee-badge"
import {
  Building2,
  Calendar,
  FileText,
  ExternalLink,
  CheckCircle2,
  Clock,
  AlertCircle,
  Download,
} from "lucide-react"
import Link from "next/link"
import { MOCK_AGREEMENTS } from "@/lib/constants/mock-data"

export default function CandidateAgreementsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Agreements</h1>
        <p className="text-muted-foreground">
          View job-specific agreements you&apos;ve accepted before applying
        </p>
      </div>

      {/* Info Banner */}
      <Card className="border-info/30 bg-info/5">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <AlertCircle className="h-5 w-5 text-info flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium">About Job Agreements</p>
              <p className="text-sm text-muted-foreground">
                Before applying to any job, you accept a job-specific agreement that clearly 
                discloses the service fee (if any) applicable for that role. This ensures 
                complete transparency in our consultancy services.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Agreements List */}
      <div className="space-y-4">
        {MOCK_AGREEMENTS.map((agreement) => (
          <Card key={agreement.id}>
            <CardHeader className="pb-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge
                      className={
                        agreement.status === "active"
                          ? "bg-success/20 text-success border-success/30"
                          : agreement.status === "completed"
                          ? "bg-primary/20 text-primary border-primary/30"
                          : "bg-muted text-muted-foreground"
                      }
                    >
                      {agreement.status === "active" && <Clock className="h-3 w-3 mr-1" />}
                      {agreement.status === "completed" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                      {agreement.status.charAt(0).toUpperCase() + agreement.status.slice(1)}
                    </Badge>
                    <FeeBadge type={agreement.feeType} amount={agreement.feeAmount} />
                  </div>
                  <CardTitle className="text-lg">{agreement.jobTitle}</CardTitle>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Building2 className="h-4 w-4" />
                    {agreement.company}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  Accepted: {agreement.acceptedDate}
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Fee Details */}
              <div className="p-4 bg-secondary/50 rounded-lg space-y-3">
                <h4 className="text-sm font-semibold">Fee Disclosure</h4>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Fee Type</p>
                    <p className="font-medium capitalize">{agreement.feeType}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Fee Amount</p>
                    <p className="font-medium">{agreement.feeAmount || "No fee"}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  {agreement.feeType === "percentage"
                    ? "This fee is a percentage of your annual CTC, payable only upon successful joining."
                    : agreement.feeType === "flat"
                    ? "This is a one-time flat fee, payable only upon successful joining."
                    : agreement.feeType === "slab"
                    ? "This fee is based on salary slabs, payable only upon successful joining."
                    : "No consultancy fee is applicable for this position."}
                </p>
              </div>

              {/* Agreement Summary */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold">Agreement Summary</h4>
                <ul className="text-sm text-muted-foreground space-y-1.5">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                    I understand and accept the fee structure for this position
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                    I authorize NextEdge to forward my profile to the employer
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                    I agree to the Terms of Service and Privacy Policy
                  </li>
                </ul>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-2 pt-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-1" />
                  Download Agreement
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/candidate/jobs/${agreement.jobId}`}>
                    <ExternalLink className="h-4 w-4 mr-1" />
                    View Job
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {MOCK_AGREEMENTS.length === 0 && (
        <Card className="p-12 text-center">
          <div className="space-y-3">
            <FileText className="h-12 w-12 mx-auto text-muted-foreground" />
            <h3 className="font-semibold">No agreements yet</h3>
            <p className="text-sm text-muted-foreground">
              Agreements will appear here after you apply to jobs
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
