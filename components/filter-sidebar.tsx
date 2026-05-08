"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { X } from "lucide-react"

const locations = [
  "Bangalore",
  "Mumbai",
  "Delhi NCR",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Remote",
]

const experienceLevels = [
  "Fresher",
  "0-2 years",
  "2-5 years",
  "5-10 years",
  "10+ years",
]

const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"]

const workModes = ["On-site", "Remote", "Hybrid"]

const feeTypes = [
  { id: "free", label: "Free (No Service Charge)" },
  { id: "fixed", label: "Fixed Amount" },
  { id: "percentage", label: "Percentage of CTC" },
  { id: "partner", label: "Partner Fee" },
]

export function FilterSidebar() {
  const [salaryRange, setSalaryRange] = useState([0, 50])
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])

  const handleFilterToggle = (filter: string) => {
    setSelectedFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    )
  }

  const clearFilters = () => {
    setSelectedFilters([])
    setSalaryRange([0, 50])
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Filters</h3>
        {selectedFilters.length > 0 && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear all
          </Button>
        )}
      </div>

      {/* Active Filters */}
      {selectedFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 pb-4 border-b border-border">
          {selectedFilters.map((filter) => (
            <span
              key={filter}
              className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
            >
              {filter}
              <button
                onClick={() => handleFilterToggle(filter)}
                className="ml-1 hover:text-primary/80"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      <Accordion
        type="multiple"
        defaultValue={["location", "experience", "salary", "jobType", "workMode", "feeType"]}
        className="w-full"
      >
        {/* Location */}
        <AccordionItem value="location">
          <AccordionTrigger className="text-sm font-medium">
            Location
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {locations.map((location) => (
                <div key={location} className="flex items-center space-x-2">
                  <Checkbox
                    id={location}
                    checked={selectedFilters.includes(location)}
                    onCheckedChange={() => handleFilterToggle(location)}
                  />
                  <Label
                    htmlFor={location}
                    className="text-sm font-normal text-muted-foreground cursor-pointer"
                  >
                    {location}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Experience */}
        <AccordionItem value="experience">
          <AccordionTrigger className="text-sm font-medium">
            Experience
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {experienceLevels.map((level) => (
                <div key={level} className="flex items-center space-x-2">
                  <Checkbox
                    id={level}
                    checked={selectedFilters.includes(level)}
                    onCheckedChange={() => handleFilterToggle(level)}
                  />
                  <Label
                    htmlFor={level}
                    className="text-sm font-normal text-muted-foreground cursor-pointer"
                  >
                    {level}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Salary Range */}
        <AccordionItem value="salary">
          <AccordionTrigger className="text-sm font-medium">
            Salary Range (LPA)
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 pt-2">
              <Slider
                value={salaryRange}
                onValueChange={setSalaryRange}
                max={50}
                min={0}
                step={1}
                className="w-full"
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>₹{salaryRange[0]} LPA</span>
                <span>₹{salaryRange[1]} LPA</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Job Type */}
        <AccordionItem value="jobType">
          <AccordionTrigger className="text-sm font-medium">
            Job Type
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {jobTypes.map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox
                    id={type}
                    checked={selectedFilters.includes(type)}
                    onCheckedChange={() => handleFilterToggle(type)}
                  />
                  <Label
                    htmlFor={type}
                    className="text-sm font-normal text-muted-foreground cursor-pointer"
                  >
                    {type}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Work Mode */}
        <AccordionItem value="workMode">
          <AccordionTrigger className="text-sm font-medium">
            Work Mode
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {workModes.map((mode) => (
                <div key={mode} className="flex items-center space-x-2">
                  <Checkbox
                    id={mode}
                    checked={selectedFilters.includes(mode)}
                    onCheckedChange={() => handleFilterToggle(mode)}
                  />
                  <Label
                    htmlFor={mode}
                    className="text-sm font-normal text-muted-foreground cursor-pointer"
                  >
                    {mode}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Fee Type */}
        <AccordionItem value="feeType">
          <AccordionTrigger className="text-sm font-medium">
            Fee Type
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {feeTypes.map((fee) => (
                <div key={fee.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={fee.id}
                    checked={selectedFilters.includes(fee.label)}
                    onCheckedChange={() => handleFilterToggle(fee.label)}
                  />
                  <Label
                    htmlFor={fee.id}
                    className="text-sm font-normal text-muted-foreground cursor-pointer"
                  >
                    {fee.label}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Verified Only */}
        <AccordionItem value="verified">
          <AccordionTrigger className="text-sm font-medium">
            Verification
          </AccordionTrigger>
          <AccordionContent>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="verified-only"
                checked={selectedFilters.includes("Verified Only")}
                onCheckedChange={() => handleFilterToggle("Verified Only")}
              />
              <Label
                htmlFor="verified-only"
                className="text-sm font-normal text-muted-foreground cursor-pointer"
              >
                Show verified jobs only
              </Label>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Button className="w-full mt-4">Apply Filters</Button>
    </div>
  )
}
