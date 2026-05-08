"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ArrowLeft,
  Briefcase,
  MapPin,
  IndianRupee,
  Users,
  CheckCircle2,
  AlertCircle,
  X,
  Plus,
} from "lucide-react"

const SKILLS_OPTIONS = [
  "Communication",
  "MS Excel",
  "MS Office",
  "Sales",
  "Customer Service",
  "Telecalling",
  "Team Management",
  "Data Entry",
  "English Speaking",
  "Hindi Speaking",
  "Negotiation",
  "CRM Software",
]

const LOCATIONS = [
  "Delhi NCR",
  "Mumbai",
  "Bangalore",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Kolkata",
  "Ahmedabad",
  "Remote / Work From Home",
]

export default function NewJobPage() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [feeType, setFeeType] = useState("percentage")
  const [submitted, setSubmitted] = useState(false)

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill))
    } else {
      setSelectedSkills([...selectedSkills, skill])
    }
  }

  const handleSubmit = () => {
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="border-success/30">
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-8 w-8 text-success" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Job Submitted for Review</h2>
            <p className="text-muted-foreground mb-6">
              Your job posting has been submitted and is pending admin approval.
              You&apos;ll be notified once it&apos;s live.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild>
                <Link href="/employer/jobs">View My Jobs</Link>
              </Button>
              <Button variant="outline" onClick={() => setSubmitted(false)}>
                Post Another Job
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/employer/dashboard">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Post a New Job</h1>
          <p className="text-muted-foreground">
            Create a job listing for pre-screened candidates
          </p>
        </div>
      </div>

      {/* Notice */}
      <Card className="border-warning/30 bg-warning/5">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <AlertCircle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium">Admin Review Required</p>
              <p className="text-sm text-muted-foreground">
                All job postings are reviewed by our admin team before going live to ensure 
                quality and compliance. This typically takes 24-48 hours.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Job Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5" />
            Job Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Job Title *</Label>
              <Input id="title" placeholder="e.g., Sales Executive, Customer Support Representative" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Job Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe the role, responsibilities, and what you're looking for..."
                rows={5}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    {LOCATIONS.map((loc) => (
                      <SelectItem key={loc} value={loc}>
                        {loc}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Work Mode *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select work mode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="onsite">On-site</SelectItem>
                    <SelectItem value="remote">Remote</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Salary */}
          <div className="space-y-4">
            <CardTitle className="text-base flex items-center gap-2">
              <IndianRupee className="h-4 w-4" />
              Compensation
            </CardTitle>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Minimum Salary (Monthly)</Label>
                <Input placeholder="e.g., 25000" type="number" />
              </div>
              <div className="space-y-2">
                <Label>Maximum Salary (Monthly)</Label>
                <Input placeholder="e.g., 35000" type="number" />
              </div>
            </div>
          </div>

          {/* Requirements */}
          <div className="space-y-4">
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="h-4 w-4" />
              Requirements
            </CardTitle>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Experience Level</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select experience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fresher">Fresher</SelectItem>
                    <SelectItem value="0-1">0-1 Years</SelectItem>
                    <SelectItem value="1-3">1-3 Years</SelectItem>
                    <SelectItem value="3-5">3-5 Years</SelectItem>
                    <SelectItem value="5+">5+ Years</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Job Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select job type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full-time">Full-time</SelectItem>
                    <SelectItem value="part-time">Part-time</SelectItem>
                    <SelectItem value="contract">Contract</SelectItem>
                    <SelectItem value="internship">Internship</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Required Skills</Label>
              <div className="flex flex-wrap gap-2">
                {SKILLS_OPTIONS.map((skill) => (
                  <Badge
                    key={skill}
                    variant={selectedSkills.includes(skill) ? "default" : "outline"}
                    className="cursor-pointer transition-all"
                    onClick={() => toggleSkill(skill)}
                  >
                    {selectedSkills.includes(skill) ? (
                      <X className="h-3 w-3 mr-1" />
                    ) : (
                      <Plus className="h-3 w-3 mr-1" />
                    )}
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Service Fee */}
          <div className="space-y-4">
            <CardTitle className="text-base flex items-center gap-2">
              <IndianRupee className="h-4 w-4" />
              Service Fee Structure
            </CardTitle>
            <CardDescription>
              This is the consultancy fee charged to candidates upon successful placement
            </CardDescription>
            <RadioGroup value={feeType} onValueChange={setFeeType} className="space-y-3">
              <div className="flex items-start space-x-3 p-3 border rounded-lg">
                <RadioGroupItem value="free" id="free" className="mt-1" />
                <div>
                  <Label htmlFor="free" className="font-medium cursor-pointer">
                    No Fee
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    No consultancy fee will be charged to candidates
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 border rounded-lg">
                <RadioGroupItem value="percentage" id="percentage" className="mt-1" />
                <div className="flex-1">
                  <Label htmlFor="percentage" className="font-medium cursor-pointer">
                    Percentage of CTC
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    A percentage of annual CTC (typically 8.33% = 1 month salary)
                  </p>
                  {feeType === "percentage" && (
                    <Input
                      className="mt-2 w-32"
                      placeholder="e.g., 8.33"
                      type="number"
                      step="0.01"
                    />
                  )}
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 border rounded-lg">
                <RadioGroupItem value="flat" id="flat" className="mt-1" />
                <div className="flex-1">
                  <Label htmlFor="flat" className="font-medium cursor-pointer">
                    Flat Fee
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    A fixed one-time amount
                  </p>
                  {feeType === "flat" && (
                    <Input
                      className="mt-2 w-40"
                      placeholder="e.g., 15000"
                      type="number"
                    />
                  )}
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 border rounded-lg">
                <RadioGroupItem value="slab" id="slab" className="mt-1" />
                <div className="flex-1">
                  <Label htmlFor="slab" className="font-medium cursor-pointer">
                    Salary Slab Based
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Fee varies based on salary range (e.g., ₹5,000 - ₹15,000)
                  </p>
                  {feeType === "slab" && (
                    <div className="flex gap-2 mt-2">
                      <Input className="w-28" placeholder="Min" type="number" />
                      <span className="flex items-center">-</span>
                      <Input className="w-28" placeholder="Max" type="number" />
                    </div>
                  )}
                </div>
              </div>
            </RadioGroup>
          </div>

          {/* Hiring Process */}
          <div className="space-y-4">
            <Label>Hiring Process (Optional)</Label>
            <div className="space-y-2">
              {["Resume Screening", "Telephonic Interview", "In-person Interview", "HR Discussion", "Assessment Test"].map((step) => (
                <div key={step} className="flex items-center space-x-2">
                  <Checkbox id={`process-${step}`} />
                  <label htmlFor={`process-${step}`} className="text-sm cursor-pointer">
                    {step}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-between border-t pt-6">
          <Button variant="outline" asChild>
            <Link href="/employer/dashboard">Cancel</Link>
          </Button>
          <Button onClick={handleSubmit}>
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Submit for Review
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
