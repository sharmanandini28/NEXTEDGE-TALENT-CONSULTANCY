"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export type UserRole = "candidate" | "employer" | "admin" | null

export interface UserProfile {
  id: string
  name: string
  email: string
  phone?: string
  role: UserRole
  // Candidate specific
  membershipActive?: boolean
  membershipStartDate?: string
  membershipRenewalDate?: string
  daysRemaining?: number
  preferences?: {
    categories: string[]
    skills: string[]
    locations: string[]
    experienceLevel: string
    workMode: string[]
    jobType: string[]
    salaryRange: [number, number]
  }
  // Employer specific
  company?: string
  companyVerified?: boolean
  // Admin specific
  adminLevel?: "super" | "operations"
}

interface AuthContextType {
  user: UserProfile | null
  isAuthenticated: boolean
  login: (role: UserRole, profile?: Partial<UserProfile>) => void
  logout: () => void
  updateProfile: (updates: Partial<UserProfile>) => void
  toggleMembership: () => void
}

const defaultCandidateProfile: UserProfile = {
  id: "cand-001",
  name: "Rahul Sharma",
  email: "rahul.sharma@email.com",
  phone: "+91 98765 43210",
  role: "candidate",
  membershipActive: true,
  membershipStartDate: "Apr 15, 2026",
  membershipRenewalDate: "May 15, 2026",
  daysRemaining: 22,
  preferences: {
    categories: ["Sales", "BPO / Customer Support"],
    skills: ["Communication", "MS Excel", "English Speaking"],
    locations: ["Delhi NCR", "Work From Home"],
    experienceLevel: "1-3 Years",
    workMode: ["Hybrid", "Remote"],
    jobType: ["Full-time"],
    salaryRange: [25000, 50000],
  },
}

const defaultEmployerProfile: UserProfile = {
  id: "emp-001",
  name: "Priya Mehta",
  email: "priya@techinnovate.com",
  phone: "+91 99887 76655",
  role: "employer",
  company: "TechInnovate Solutions",
  companyVerified: true,
}

const defaultAdminProfile: UserProfile = {
  id: "admin-001",
  name: "Admin User",
  email: "admin@nextedge-talent.com",
  role: "admin",
  adminLevel: "super",
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null)

  const login = (role: UserRole, profile?: Partial<UserProfile>) => {
    if (!role) {
      setUser(null)
      return
    }

    const defaultProfile =
      role === "candidate"
        ? defaultCandidateProfile
        : role === "employer"
        ? defaultEmployerProfile
        : defaultAdminProfile

    setUser({ ...defaultProfile, ...profile, role })
  }

  const logout = () => {
    setUser(null)
  }

  const updateProfile = (updates: Partial<UserProfile>) => {
    if (user) {
      setUser({ ...user, ...updates })
    }
  }

  const toggleMembership = () => {
    if (user && user.role === "candidate") {
      setUser({
        ...user,
        membershipActive: !user.membershipActive,
        daysRemaining: user.membershipActive ? 0 : 30,
      })
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        updateProfile,
        toggleMembership,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
