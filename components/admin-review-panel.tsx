"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileText,
  Building2,
  IndianRupee,
  User,
  Send,
} from "lucide-react"
import { useState } from "react"

interface ChecklistItem {
  id: string
  label: string
  checked: boolean
}

interface AdminReviewPanelProps {
  type: "job" | "application"
  title: string
  subtitle?: string
  metadata?: { label: string; value: string }[]
  checklist: ChecklistItem[]
  onApprove?: (notes: string) => void
  onReject?: (notes: string) => void
  onRequestChanges?: (notes: string) => void
}

export function AdminReviewPanel({
  type,
  title,
  subtitle,
  metadata = [],
  checklist: initialChecklist,
  onApprove,
  onReject,
  onRequestChanges,
}: AdminReviewPanelProps) {
  const [checklist, setChecklist] = useState(initialChecklist)
  const [notes, setNotes] = useState("")

  const allChecked = checklist.every((item) => item.checked)
  const someChecked = checklist.some((item) => item.checked)

  const toggleChecklistItem = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    )
  }

  return (
    <Card className="border-2 border-primary/20">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div>
            <Badge variant="outline" className="mb-2">
              {type === "job" ? "Job Review" : "Application Review"}
            </Badge>
            <CardTitle className="text-lg">{title}</CardTitle>
            {subtitle && (
              <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
            )}
          </div>
          <div
            className={`p-2 rounded-lg ${
              allChecked ? "bg-success/10" : "bg-warning/10"
            }`}
          >
            {allChecked ? (
              <CheckCircle2 className="h-5 w-5 text-success" />
            ) : (
              <AlertTriangle className="h-5 w-5 text-warning" />
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Metadata */}
        {metadata.length > 0 && (
          <div className="grid grid-cols-2 gap-3">
            {metadata.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 text-sm"
              >
                {item.label.toLowerCase().includes("company") ? (
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                ) : item.label.toLowerCase().includes("salary") ||
                  item.label.toLowerCase().includes("fee") ? (
                  <IndianRupee className="h-4 w-4 text-muted-foreground" />
                ) : item.label.toLowerCase().includes("candidate") ? (
                  <User className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <FileText className="h-4 w-4 text-muted-foreground" />
                )}
                <span className="text-muted-foreground">{item.label}:</span>
                <span className="font-medium">{item.value}</span>
              </div>
            ))}
          </div>
        )}

        <Separator />

        {/* Checklist */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold">Review Checklist</Label>
          <div className="space-y-2">
            {checklist.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <Checkbox
                  id={item.id}
                  checked={item.checked}
                  onCheckedChange={() => toggleChecklistItem(item.id)}
                />
                <label
                  htmlFor={item.id}
                  className={`text-sm cursor-pointer flex-1 ${
                    item.checked
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </label>
                {item.checked && (
                  <CheckCircle2 className="h-4 w-4 text-success" />
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            {checklist.filter((i) => i.checked).length} of {checklist.length}{" "}
            items verified
          </p>
        </div>

        <Separator />

        {/* Notes */}
        <div className="space-y-2">
          <Label htmlFor="notes" className="text-sm font-semibold">
            Admin Notes
          </Label>
          <Textarea
            id="notes"
            placeholder="Add notes about this review..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
          />
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2">
          <Button
            className="flex-1"
            onClick={() => onApprove?.(notes)}
            disabled={!allChecked}
          >
            {type === "application" ? (
              <>
                <Send className="h-4 w-4 mr-2" />
                Approve & Forward
              </>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Approve Job
              </>
            )}
          </Button>
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => onRequestChanges?.(notes)}
          >
            <AlertTriangle className="h-4 w-4 mr-2" />
            Request Changes
          </Button>
          <Button
            variant="destructive"
            onClick={() => onReject?.(notes)}
          >
            <XCircle className="h-4 w-4 mr-2" />
            Reject
          </Button>
        </div>

        {!allChecked && (
          <p className="text-xs text-warning text-center">
            Complete all checklist items before approving
          </p>
        )}
      </CardContent>
    </Card>
  )
}
