"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { InterestPreferenceSelector } from "@/components/interest-preference-selector"
import { CheckCircle2, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function CandidatePreferencesPage() {
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/candidate/dashboard">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Job Preferences</h1>
          <p className="text-muted-foreground">
            Update your interests to get better job matches
          </p>
        </div>
      </div>

      {/* Success Message */}
      {saved && (
        <div className="flex items-center gap-2 p-4 bg-success/10 border border-success/30 rounded-lg text-success">
          <CheckCircle2 className="h-5 w-5" />
          <span className="font-medium">Preferences saved successfully!</span>
        </div>
      )}

      {/* Preferences Form */}
      <Card>
        <CardHeader>
          <CardTitle>Your Job Preferences</CardTitle>
          <CardDescription>
            Select your preferred job categories, skills, locations, and other criteria.
            Jobs matching your preferences will appear at the top of your feed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <InterestPreferenceSelector
            initialPreferences={{
              categories: ["Sales", "BPO / Customer Support"],
              skills: ["Communication", "MS Excel", "English Speaking"],
              locations: ["Delhi NCR", "Work From Home"],
              experienceLevel: "1-3 Years",
              workMode: ["Hybrid", "Remote"],
              jobType: ["Full-time"],
              salaryRange: [25000, 50000],
            }}
            onSave={handleSave}
            showSaveButton={true}
          />
        </CardContent>
      </Card>
    </div>
  )
}
