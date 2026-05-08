"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { MemberJobCard } from "@/components/member-job-card"
import {
  Search,
  SlidersHorizontal,
  MapPin,
  Briefcase,
  IndianRupee,
  X,
  Sparkles,
} from "lucide-react"
import { MOCK_JOBS } from "@/lib/constants/mock-data"

const LOCATIONS = ["Delhi NCR", "Mumbai", "Bangalore", "Hyderabad", "Pune", "Work From Home"]
const EXPERIENCE_LEVELS = ["Fresher", "0-2 Years", "1-3 Years", "3-5 Years", "5+ Years"]
const WORK_MODES = ["On-site", "Remote", "Hybrid"]
const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"]

export default function CandidateJobsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLocations, setSelectedLocations] = useState<string[]>(["Delhi NCR", "Work From Home"])
  const [selectedExperience, setSelectedExperience] = useState<string[]>(["1-3 Years"])
  const [selectedWorkModes, setSelectedWorkModes] = useState<string[]>([])
  const [selectedJobTypes, setSelectedJobTypes] = useState<string[]>(["Full-time"])
  const [salaryRange, setSalaryRange] = useState<[number, number]>([15000, 50000])
  const [membershipActive] = useState(true)

  const toggleFilter = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    item: string
  ) => {
    if (list.includes(item)) {
      setList(list.filter((i) => i !== item))
    } else {
      setList([...list, item])
    }
  }

  const clearFilters = () => {
    setSelectedLocations([])
    setSelectedExperience([])
    setSelectedWorkModes([])
    setSelectedJobTypes([])
    setSalaryRange([10000, 100000])
    setSearchQuery("")
  }

  // Filter jobs based on criteria
  const filteredJobs = MOCK_JOBS.filter((job) => {
    if (searchQuery && !job.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }
    return true
  }).sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0))

  const activeFiltersCount =
    selectedLocations.length +
    selectedExperience.length +
    selectedWorkModes.length +
    selectedJobTypes.length

  const formatSalary = (value: number) => {
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(1)}L`
    }
    return `₹${(value / 1000).toFixed(0)}K`
  }

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Salary Range */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-semibold">Salary Range</Label>
          <span className="text-xs text-primary font-medium">
            {formatSalary(salaryRange[0])} - {formatSalary(salaryRange[1])}
          </span>
        </div>
        <Slider
          value={salaryRange}
          onValueChange={(value) => setSalaryRange(value as [number, number])}
          min={10000}
          max={200000}
          step={5000}
        />
      </div>

      {/* Locations */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Location</Label>
        <div className="space-y-2">
          {LOCATIONS.map((loc) => (
            <div key={loc} className="flex items-center space-x-2">
              <Checkbox
                id={`loc-${loc}`}
                checked={selectedLocations.includes(loc)}
                onCheckedChange={() => toggleFilter(selectedLocations, setSelectedLocations, loc)}
              />
              <label
                htmlFor={`loc-${loc}`}
                className="text-sm cursor-pointer"
              >
                {loc}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Experience</Label>
        <div className="space-y-2">
          {EXPERIENCE_LEVELS.map((exp) => (
            <div key={exp} className="flex items-center space-x-2">
              <Checkbox
                id={`exp-${exp}`}
                checked={selectedExperience.includes(exp)}
                onCheckedChange={() => toggleFilter(selectedExperience, setSelectedExperience, exp)}
              />
              <label
                htmlFor={`exp-${exp}`}
                className="text-sm cursor-pointer"
              >
                {exp}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Work Mode */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Work Mode</Label>
        <div className="space-y-2">
          {WORK_MODES.map((mode) => (
            <div key={mode} className="flex items-center space-x-2">
              <Checkbox
                id={`mode-${mode}`}
                checked={selectedWorkModes.includes(mode)}
                onCheckedChange={() => toggleFilter(selectedWorkModes, setSelectedWorkModes, mode)}
              />
              <label
                htmlFor={`mode-${mode}`}
                className="text-sm cursor-pointer"
              >
                {mode}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Job Type */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Job Type</Label>
        <div className="space-y-2">
          {JOB_TYPES.map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox
                id={`type-${type}`}
                checked={selectedJobTypes.includes(type)}
                onCheckedChange={() => toggleFilter(selectedJobTypes, setSelectedJobTypes, type)}
              />
              <label
                htmlFor={`type-${type}`}
                className="text-sm cursor-pointer"
              >
                {type}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      {activeFiltersCount > 0 && (
        <Button variant="outline" className="w-full" onClick={clearFilters}>
          Clear All Filters
        </Button>
      )}
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Jobs</h1>
        <p className="text-muted-foreground">
          Jobs personalized based on your preferences
        </p>
      </div>

      {/* Preference Chips */}
      <div className="flex flex-wrap gap-2">
        <Badge variant="secondary" className="px-3 py-1">
          <Briefcase className="h-3 w-3 mr-1" />
          Sales
        </Badge>
        <Badge variant="secondary" className="px-3 py-1">
          <Briefcase className="h-3 w-3 mr-1" />
          BPO / Customer Support
        </Badge>
        <Badge variant="secondary" className="px-3 py-1">
          <MapPin className="h-3 w-3 mr-1" />
          Delhi NCR
        </Badge>
        <Badge variant="secondary" className="px-3 py-1">
          <MapPin className="h-3 w-3 mr-1" />
          Work From Home
        </Badge>
        <Badge variant="secondary" className="px-3 py-1">
          <IndianRupee className="h-3 w-3 mr-1" />
          ₹25K - ₹50K
        </Badge>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search jobs by title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        
        {/* Mobile Filter Button */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="lg:hidden">
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
              {activeFiltersCount > 0 && (
                <Badge className="ml-2 h-5 w-5 p-0 flex items-center justify-center">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Active Filters Tags */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {selectedLocations.map((loc) => (
            <Badge key={loc} variant="outline" className="gap-1">
              {loc}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => toggleFilter(selectedLocations, setSelectedLocations, loc)}
              />
            </Badge>
          ))}
          {selectedExperience.map((exp) => (
            <Badge key={exp} variant="outline" className="gap-1">
              {exp}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => toggleFilter(selectedExperience, setSelectedExperience, exp)}
              />
            </Badge>
          ))}
          {selectedWorkModes.map((mode) => (
            <Badge key={mode} variant="outline" className="gap-1">
              {mode}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => toggleFilter(selectedWorkModes, setSelectedWorkModes, mode)}
              />
            </Badge>
          ))}
          {selectedJobTypes.map((type) => (
            <Badge key={type} variant="outline" className="gap-1">
              {type}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => toggleFilter(selectedJobTypes, setSelectedJobTypes, type)}
              />
            </Badge>
          ))}
          <Button
            variant="ghost"
            size="sm"
            className="h-6 px-2 text-xs"
            onClick={clearFilters}
          >
            Clear all
          </Button>
        </div>
      )}

      {/* Main Content */}
      <div className="flex gap-6">
        {/* Desktop Sidebar */}
        <Card className="hidden lg:block w-72 flex-shrink-0 h-fit sticky top-6">
          <CardHeader className="pb-4">
            <CardTitle className="text-base flex items-center justify-between">
              Filters
              {activeFiltersCount > 0 && (
                <Badge variant="secondary">{activeFiltersCount}</Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <FilterContent />
          </CardContent>
        </Card>

        {/* Jobs Grid */}
        <div className="flex-1 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {filteredJobs.length} jobs
            </p>
            {membershipActive && (
              <Badge className="bg-success/20 text-success border-success/30">
                <Sparkles className="h-3 w-3 mr-1" />
                Member Access
              </Badge>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2">
            {filteredJobs.map((job) => (
              <MemberJobCard
                key={job.id}
                id={job.id}
                title={job.title}
                company={job.company}
                salary={job.salary}
                location={job.location}
                experience={job.experience}
                jobType={job.jobType}
                workMode={job.workMode}
                postedDate={job.postedDate}
                skills={job.skills}
                feeType={job.feeType}
                feeAmount={job.feeAmount}
                status={job.status}
                matchScore={job.matchScore}
                matchReasons={job.matchReasons}
                isLocked={!membershipActive}
              />
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <Card className="p-12 text-center">
              <div className="space-y-3">
                <Briefcase className="h-12 w-12 mx-auto text-muted-foreground" />
                <h3 className="font-semibold">No jobs found</h3>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your filters or search query
                </p>
                <Button variant="outline" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
