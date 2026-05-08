"use client"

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
import {
  CreditCard,
  Download,
  Sparkles,
  Briefcase,
  IndianRupee,
  FileText,
} from "lucide-react"
import { MOCK_PAYMENTS } from "@/lib/constants/mock-data"

export default function CandidatePaymentsPage() {
  const membershipPayments = MOCK_PAYMENTS.filter((p) => p.type === "membership")
  const serviceFeePayments = MOCK_PAYMENTS.filter((p) => p.type === "service_fee")

  const totalMembershipPaid = membershipPayments
    .filter((p) => p.status === "completed")
    .reduce((sum, p) => sum + parseInt(p.amount.replace(/[₹,]/g, "")), 0)

  const totalServiceFeePaid = serviceFeePayments
    .filter((p) => p.status === "completed")
    .reduce((sum, p) => sum + parseInt(p.amount.replace(/[₹,]/g, "")), 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Payment History</h1>
        <p className="text-muted-foreground">
          View all your payments including membership and service fees
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <IndianRupee className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">₹{totalMembershipPaid + totalServiceFeePaid}</p>
                <p className="text-xs text-muted-foreground">Total Paid</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Sparkles className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">₹{totalMembershipPaid}</p>
                <p className="text-xs text-muted-foreground">Membership Fees</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-success/10 rounded-lg">
                <Briefcase className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">₹{totalServiceFeePaid}</p>
                <p className="text-xs text-muted-foreground">Service Fees</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Membership Payments */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Membership Payments</CardTitle>
          </div>
          <CardDescription>
            Monthly subscription payments for NextEdge membership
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
                  <TableCell className="font-medium">{payment.amount}</TableCell>
                  <TableCell>
                    <Badge
                      className={
                        payment.status === "completed"
                          ? "bg-success/20 text-success border-success/30"
                          : payment.status === "pending"
                          ? "bg-warning/20 text-warning border-warning/30"
                          : "bg-destructive/20 text-destructive border-destructive/30"
                      }
                    >
                      {payment.status === "completed"
                        ? "Paid"
                        : payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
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

      {/* Service Fee Payments */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-success" />
            <CardTitle className="text-lg">Service Fee Payments</CardTitle>
          </div>
          <CardDescription>
            One-time service charges paid upon successful job placement
          </CardDescription>
        </CardHeader>
        <CardContent>
          {serviceFeePayments.length > 0 ? (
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
                {serviceFeePayments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium">{payment.date}</TableCell>
                    <TableCell>{payment.description}</TableCell>
                    <TableCell className="font-medium">{payment.amount}</TableCell>
                    <TableCell>
                      <Badge
                        className={
                          payment.status === "completed"
                            ? "bg-success/20 text-success border-success/30"
                            : payment.status === "pending"
                            ? "bg-warning/20 text-warning border-warning/30"
                            : "bg-destructive/20 text-destructive border-destructive/30"
                        }
                      >
                        {payment.status === "completed"
                          ? "Paid"
                          : payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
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
          ) : (
            <div className="text-center py-8">
              <FileText className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
              <p className="text-sm text-muted-foreground">
                No service fee payments yet. These appear when you successfully join a company.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Payment Info */}
      <Card className="border-muted">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <CreditCard className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium">Payment Information</p>
              <p className="text-sm text-muted-foreground">
                All payments are processed securely. Service fees are only charged upon successful 
                job placement and joining confirmation. For any payment-related queries, please 
                contact our support team.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
