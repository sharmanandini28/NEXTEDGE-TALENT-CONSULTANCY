"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Sparkles,
  CheckCircle2,
  Calendar,
  CreditCard,
  ArrowRight,
  Shield,
  Clock,
  Download,
  RefreshCw,
} from "lucide-react"
import { MOCK_PAYMENTS } from "@/lib/constants/mock-data"

export default function CandidateMembershipPage() {
  const [isActive] = useState(true)

  const membershipBenefits = [
    "View full job descriptions with complete details",
    "See verified company names and profiles",
    "Apply to unlimited jobs matching your profile",
    "Real-time application status tracking",
    "Priority support from NextEdge team",
    "Access to exclusive job opportunities",
    "Personalized job recommendations",
    "Fee transparency before applying",
  ]

  const membershipPayments = MOCK_PAYMENTS.filter((p) => p.type === "membership")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Membership</h1>
        <p className="text-muted-foreground">
          Manage your NextEdge membership subscription
        </p>
      </div>

      {/* Main Membership Card */}
      <Card className="border-2 border-primary/30 overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-primary via-primary/80 to-accent" />

        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-primary/10 rounded-xl">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl">Monthly Membership</CardTitle>
                <p className="text-3xl font-bold text-primary mt-1">
                  ₹99<span className="text-base font-normal text-muted-foreground">/month</span>
                </p>
              </div>
            </div>
            <Badge
              className={
                isActive
                  ? "bg-success/20 text-success border-success/30 px-4 py-1"
                  : "bg-warning/20 text-warning border-warning/30 px-4 py-1"
              }
            >
              {isActive ? (
                <>
                  <CheckCircle2 className="h-4 w-4 mr-1" />
                  Active
                </>
              ) : (
                <>
                  <Clock className="h-4 w-4 mr-1" />
                  Inactive
                </>
              )}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {isActive && (
            <>
              {/* Subscription Progress */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subscription period</span>
                  <span className="font-medium">22 days remaining</span>
                </div>
                <Progress value={(22 / 30) * 100} className="h-3" />
              </div>

              {/* Dates */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Started on</p>
                    <p className="font-medium">April 15, 2026</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Next renewal</p>
                    <p className="font-medium">May 15, 2026</p>
                  </div>
                </div>
              </div>
            </>
          )}

          <Separator />

          {/* Benefits */}
          <div className="space-y-4">
            <h3 className="font-semibold">Membership Benefits</h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {membershipBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>

        <CardFooter className="bg-muted/30 border-t">
          <div className="w-full flex flex-col sm:flex-row gap-3 justify-between items-center">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4" />
              <span>Cancel anytime. No questions asked.</span>
            </div>
            {isActive ? (
              <Button variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Renew Early
              </Button>
            ) : (
              <Button>
                Activate Now - ₹99/month
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </CardFooter>
      </Card>

      {/* Payment History */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Payment History</CardTitle>
          <CardDescription>
            Your membership payment transactions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Invoice</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {membershipPayments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="font-medium">{payment.date}</TableCell>
                  <TableCell>{payment.description}</TableCell>
                  <TableCell>{payment.amount}</TableCell>
                  <TableCell>
                    <Badge
                      variant={payment.status === "completed" ? "default" : "secondary"}
                      className={
                        payment.status === "completed"
                          ? "bg-success/20 text-success border-success/30"
                          : ""
                      }
                    >
                      {payment.status === "completed" ? "Paid" : payment.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* FAQ */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Frequently Asked Questions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium mb-1">What happens when my membership expires?</h4>
            <p className="text-sm text-muted-foreground">
              You will no longer be able to view full job details or apply to new positions. 
              Your existing applications will continue to be processed normally.
            </p>
          </div>
          <Separator />
          <div>
            <h4 className="font-medium mb-1">Can I get a refund?</h4>
            <p className="text-sm text-muted-foreground">
              Refunds are processed within 7 days of purchase if you haven&apos;t applied to any jobs. 
              Contact our support team for assistance.
            </p>
          </div>
          <Separator />
          <div>
            <h4 className="font-medium mb-1">How do I cancel my membership?</h4>
            <p className="text-sm text-muted-foreground">
              You can cancel anytime from this page. Your membership will remain active until 
              the end of your current billing period.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
