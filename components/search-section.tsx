"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, MapPin, Briefcase } from "lucide-react"

const popularSearches = [
  "Sales",
  "BPO",
  "HR",
  "Finance",
  "IT",
  "Fresher Jobs",
]

export function SearchSection() {
  return (
    <section className="relative -mt-8 pb-12 md:pb-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl">
          {/* Search Card */}
          <div className="rounded-2xl border border-border bg-card p-4 shadow-xl shadow-primary/5 md:p-6">
            <div className="grid gap-4 md:grid-cols-4 md:gap-3">
              {/* Job Title */}
              <div className="relative md:col-span-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Job title or skill"
                  className="h-12 pl-10 border-border bg-muted/50 focus-visible:ring-1 focus-visible:ring-primary"
                />
              </div>

              {/* Location */}
              <div className="relative md:col-span-1">
                <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Location"
                  className="h-12 pl-10 border-border bg-muted/50 focus-visible:ring-1 focus-visible:ring-primary"
                />
              </div>

              {/* Experience */}
              <div className="md:col-span-1">
                <Select>
                  <SelectTrigger className="h-12 border-border bg-muted/50 focus:ring-1 focus:ring-primary">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-muted-foreground" />
                      <SelectValue placeholder="Experience" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fresher">Fresher</SelectItem>
                    <SelectItem value="1-2">1-2 Years</SelectItem>
                    <SelectItem value="3-5">3-5 Years</SelectItem>
                    <SelectItem value="5-10">5-10 Years</SelectItem>
                    <SelectItem value="10+">10+ Years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Search Button */}
              <Button size="lg" className="h-12 md:col-span-1">
                <Search className="mr-2 h-4 w-4" />
                Search Jobs
              </Button>
            </div>

            {/* Popular Searches */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Popular searches:
              </span>
              {popularSearches.map((search) => (
                <Badge
                  key={search}
                  variant="secondary"
                  className="cursor-pointer bg-muted hover:bg-muted/80 transition-colors"
                >
                  {search}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
