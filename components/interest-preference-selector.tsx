"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Check, X } from "lucide-react"

interface InterestPreferenceSelectorProps {
  onSave?: (preferences: Preferences) => void
  initialPreferences?: Partial<Preferences>
  showSaveButton?: boolean
}

interface Preferences {
  categories: string[]
  skills: string[]
  locations: string[]
  experienceLevel: string
  workMode: string[]
  jobType: string[]
  salaryRange: [number, number]
}

const JOB_CATEGORIES = [
  "Sales",
  "BPO / Customer Support",
  "HR / Recruitment",
  "Finance / Accounting",
  "IT / Software",
  "Marketing",
  "Operations",
  "Admin / Back Office",
  "Retail",
  "Healthcare",
  "Education",
  "Manufacturing",
]

const SKILLS = [
  "Communication",
  "MS Excel",
  "MS Office",
  "Data Entry",
  "Customer Service",
  "Telecalling",
  "Sales Pitch",
  "Team Management",
  "Problem Solving",
  "English Speaking",
  "Hindi Speaking",
  "Negotiation",
  "Lead Generation",
  "CRM Software",
  "Accounting",
  "Tally",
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
  "Jaipur",
  "Lucknow",
  "Chandigarh",
  "Work From Home",
]

const EXPERIENCE_LEVELS = [
  "Fresher",
  "0-1 Years",
  "1-3 Years",
  "3-5 Years",
  "5-10 Years",
  "10+ Years",
]

const WORK_MODES = ["On-site", "Remote", "Hybrid"]

const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"]

export function InterestPreferenceSelector({
  onSave,
  initialPreferences,
  showSaveButton = true,
}: InterestPreferenceSelectorProps) {
  const [preferences, setPreferences] = useState<Preferences>({
    categories: initialPreferences?.categories || [],
    skills: initialPreferences?.skills || [],
    locations: initialPreferences?.locations || [],
    experienceLevel: initialPreferences?.experienceLevel || "",
    workMode: initialPreferences?.workMode || [],
    jobType: initialPreferences?.jobType || [],
    salaryRange: initialPreferences?.salaryRange || [15000, 50000],
  })

  const toggleArrayItem = (
    key: keyof Pick<Preferences, "categories" | "skills" | "locations" | "workMode" | "jobType">,
    item: string
  ) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: prev[key].includes(item)
        ? prev[key].filter((i) => i !== item)
        : [...prev[key], item],
    }))
  }

  const formatSalary = (value: number) => {
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(1)}L`
    }
    return `₹${(value / 1000).toFixed(0)}K`
  }

  return (
    <div className="space-y-8">
      {/* Job Categories */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Job Categories</Label>
        <p className="text-sm text-muted-foreground">
          Select categories you&apos;re interested in
        </p>
        <div className="flex flex-wrap gap-2">
          {JOB_CATEGORIES.map((category) => (
            <Badge
              key={category}
              variant={preferences.categories.includes(category) ? "default" : "outline"}
              className={`cursor-pointer transition-all px-3 py-1.5 text-sm ${
                preferences.categories.includes(category)
                  ? "bg-primary hover:bg-primary/90"
                  : "hover:bg-secondary"
              }`}
              onClick={() => toggleArrayItem("categories", category)}
            >
              {preferences.categories.includes(category) && (
                <Check className="h-3 w-3 mr-1" />
              )}
              {category}
            </Badge>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Skills</Label>
        <p className="text-sm text-muted-foreground">
          Select your key skills
        </p>
        <div className="flex flex-wrap gap-2">
          {SKILLS.map((skill) => (
            <Badge
              key={skill}
              variant={preferences.skills.includes(skill) ? "default" : "outline"}
              className={`cursor-pointer transition-all px-3 py-1.5 text-sm ${
                preferences.skills.includes(skill)
                  ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                  : "hover:bg-secondary"
              }`}
              onClick={() => toggleArrayItem("skills", skill)}
            >
              {preferences.skills.includes(skill) && (
                <Check className="h-3 w-3 mr-1" />
              )}
              {skill}
            </Badge>
          ))}
        </div>
      </div>

      {/* Preferred Locations */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Preferred Locations</Label>
        <p className="text-sm text-muted-foreground">
          Where would you like to work?
        </p>
        <div className="flex flex-wrap gap-2">
          {LOCATIONS.map((location) => (
            <Badge
              key={location}
              variant={preferences.locations.includes(location) ? "default" : "outline"}
              className={`cursor-pointer transition-all px-3 py-1.5 text-sm ${
                preferences.locations.includes(location)
                  ? "bg-primary hover:bg-primary/90"
                  : "hover:bg-secondary"
              }`}
              onClick={() => toggleArrayItem("locations", location)}
            >
              {preferences.locations.includes(location) && (
                <Check className="h-3 w-3 mr-1" />
              )}
              {location}
            </Badge>
          ))}
        </div>
      </div>

      {/* Experience Level */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Experience Level</Label>
        <div className="flex flex-wrap gap-2">
          {EXPERIENCE_LEVELS.map((level) => (
            <Badge
              key={level}
              variant={preferences.experienceLevel === level ? "default" : "outline"}
              className={`cursor-pointer transition-all px-3 py-1.5 text-sm ${
                preferences.experienceLevel === level
                  ? "bg-primary hover:bg-primary/90"
                  : "hover:bg-secondary"
              }`}
              onClick={() =>
                setPreferences((prev) => ({ ...prev, experienceLevel: level }))
              }
            >
              {preferences.experienceLevel === level && (
                <Check className="h-3 w-3 mr-1" />
              )}
              {level}
            </Badge>
          ))}
        </div>
      </div>

      {/* Work Mode */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Work Mode</Label>
        <div className="flex flex-wrap gap-2">
          {WORK_MODES.map((mode) => (
            <Badge
              key={mode}
              variant={preferences.workMode.includes(mode) ? "default" : "outline"}
              className={`cursor-pointer transition-all px-3 py-1.5 text-sm ${
                preferences.workMode.includes(mode)
                  ? "bg-primary hover:bg-primary/90"
                  : "hover:bg-secondary"
              }`}
              onClick={() => toggleArrayItem("workMode", mode)}
            >
              {preferences.workMode.includes(mode) && (
                <Check className="h-3 w-3 mr-1" />
              )}
              {mode}
            </Badge>
          ))}
        </div>
      </div>

      {/* Job Type */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Job Type</Label>
        <div className="flex flex-wrap gap-2">
          {JOB_TYPES.map((type) => (
            <Badge
              key={type}
              variant={preferences.jobType.includes(type) ? "default" : "outline"}
              className={`cursor-pointer transition-all px-3 py-1.5 text-sm ${
                preferences.jobType.includes(type)
                  ? "bg-primary hover:bg-primary/90"
                  : "hover:bg-secondary"
              }`}
              onClick={() => toggleArrayItem("jobType", type)}
            >
              {preferences.jobType.includes(type) && (
                <Check className="h-3 w-3 mr-1" />
              )}
              {type}
            </Badge>
          ))}
        </div>
      </div>

      {/* Salary Range */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label className="text-base font-semibold">Expected Salary Range</Label>
          <span className="text-sm font-medium text-primary">
            {formatSalary(preferences.salaryRange[0])} -{" "}
            {formatSalary(preferences.salaryRange[1])}
          </span>
        </div>
        <Slider
          value={preferences.salaryRange}
          onValueChange={(value) =>
            setPreferences((prev) => ({
              ...prev,
              salaryRange: value as [number, number],
            }))
          }
          min={10000}
          max={500000}
          step={5000}
          className="py-4"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>₹10K</span>
          <span>₹5L+</span>
        </div>
      </div>

      {/* Selected Summary */}
      {(preferences.categories.length > 0 ||
        preferences.skills.length > 0 ||
        preferences.locations.length > 0) && (
        <div className="p-4 bg-secondary/50 rounded-lg space-y-2">
          <p className="text-sm font-medium text-foreground">Your Selections:</p>
          <div className="flex flex-wrap gap-1.5">
            {preferences.categories.map((item) => (
              <Badge
                key={item}
                variant="secondary"
                className="text-xs cursor-pointer"
                onClick={() => toggleArrayItem("categories", item)}
              >
                {item}
                <X className="h-3 w-3 ml-1" />
              </Badge>
            ))}
            {preferences.skills.map((item) => (
              <Badge
                key={item}
                variant="secondary"
                className="text-xs cursor-pointer bg-accent/20 text-accent"
                onClick={() => toggleArrayItem("skills", item)}
              >
                {item}
                <X className="h-3 w-3 ml-1" />
              </Badge>
            ))}
            {preferences.locations.map((item) => (
              <Badge
                key={item}
                variant="secondary"
                className="text-xs cursor-pointer"
                onClick={() => toggleArrayItem("locations", item)}
              >
                {item}
                <X className="h-3 w-3 ml-1" />
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Save Button */}
      {showSaveButton && (
        <Button
          className="w-full"
          size="lg"
          onClick={() => onSave?.(preferences)}
        >
          Save Preferences
        </Button>
      )}
    </div>
  )
}
