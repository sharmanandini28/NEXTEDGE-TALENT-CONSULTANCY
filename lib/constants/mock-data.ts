import type { FeeType } from "@/components/fee-badge"
import type { StatusType } from "@/components/status-badge"

export interface MockJob {
  id: string
  title: string
  company: string
  salary: string
  location: string
  experience: string
  jobType: string
  workMode: string
  postedDate: string
  skills: string[]
  feeType: FeeType
  feeAmount?: string
  status: StatusType
  matchScore?: number
  matchReasons?: string[]
  description?: string
  requirements?: string[]
  hiringProcess?: string[]
  employerId?: string
  createdAt?: string
  approvalStatus?: "pending" | "approved" | "rejected" | "changes_requested"
}

export interface MockApplication {
  id: string
  jobId: string
  jobTitle: string
  company: string
  appliedDate: string
  status: "applied" | "under_review" | "admin_screening" | "forwarded" | "interview_scheduled" | "selected" | "joined" | "rejected"
  agreementAccepted: boolean
  feeAmount?: string
  interviewDate?: string
  adminNote?: string
}

export interface MockCandidate {
  id: string
  name: string
  email: string
  phone: string
  location: string
  experience: string
  education: string
  skills: string[]
  appliedJob: string
  appliedDate: string
  adminNote?: string
  status: "new" | "shortlisted" | "interview" | "rejected" | "selected"
  resumeUrl?: string
}

export interface MockEmployerJob {
  id: string
  title: string
  status: "pending" | "approved" | "rejected" | "closed"
  createdAt: string
  applicationsCount: number
  forwardedCount: number
}

export interface MockPayment {
  id: string
  date: string
  amount: string
  type: "membership" | "service_fee"
  description: string
  status: "completed" | "pending" | "failed"
  invoiceUrl?: string
}

export interface MockAgreement {
  id: string
  jobId: string
  jobTitle: string
  company: string
  acceptedDate: string
  feeType: FeeType
  feeAmount?: string
  status: "active" | "completed" | "expired"
}

// Sample Jobs Data
export const MOCK_JOBS: MockJob[] = [
  {
    id: "job-001",
    title: "Sales Executive",
    company: "Reliance Retail",
    salary: "₹25,000 - ₹35,000/month",
    location: "Delhi NCR",
    experience: "1-3 Years",
    jobType: "Full-time",
    workMode: "On-site",
    postedDate: "2 days ago",
    skills: ["Sales", "Communication", "Negotiation", "CRM"],
    feeType: "percentage",
    feeAmount: "8.33%",
    status: "verified",
    matchScore: 92,
    matchReasons: ["Location match", "Experience match", "Skills: Sales, Communication"],
    description: "We are looking for a dynamic Sales Executive to join our retail team. You will be responsible for achieving sales targets, building customer relationships, and promoting our products.",
    requirements: ["Bachelor's degree", "Excellent communication skills", "Prior sales experience preferred"],
    hiringProcess: ["Resume screening", "Telephonic interview", "In-person interview", "HR discussion"],
    approvalStatus: "approved",
  },
  {
    id: "job-002",
    title: "Customer Support Representative",
    company: "HDFC Bank",
    salary: "₹22,000 - ₹30,000/month",
    location: "Mumbai",
    experience: "0-2 Years",
    jobType: "Full-time",
    workMode: "Hybrid",
    postedDate: "1 day ago",
    skills: ["Customer Service", "Communication", "Problem Solving", "MS Office"],
    feeType: "flat",
    feeAmount: "₹15,000",
    status: "verified",
    matchScore: 85,
    matchReasons: ["Skills: Communication, MS Office"],
    approvalStatus: "approved",
  },
  {
    id: "job-003",
    title: "HR Recruiter",
    company: "Infosys BPM",
    salary: "₹30,000 - ₹45,000/month",
    location: "Bangalore",
    experience: "2-4 Years",
    jobType: "Full-time",
    workMode: "Remote",
    postedDate: "3 days ago",
    skills: ["Recruitment", "Sourcing", "Communication", "HR Tools"],
    feeType: "free",
    status: "verified",
    matchScore: 78,
    approvalStatus: "approved",
  },
  {
    id: "job-004",
    title: "Telecaller - Insurance",
    company: "Bajaj Allianz",
    salary: "₹18,000 - ₹25,000/month",
    location: "Delhi NCR",
    experience: "Fresher",
    jobType: "Full-time",
    workMode: "On-site",
    postedDate: "5 hours ago",
    skills: ["Telecalling", "Hindi Speaking", "English Speaking", "Sales Pitch"],
    feeType: "slab",
    feeAmount: "₹5,000 - ₹15,000",
    status: "new",
    matchScore: 88,
    matchReasons: ["Location match", "Fresher friendly"],
    approvalStatus: "approved",
  },
  {
    id: "job-005",
    title: "Accounts Executive",
    company: "Tata Consultancy",
    salary: "₹28,000 - ₹38,000/month",
    location: "Pune",
    experience: "1-3 Years",
    jobType: "Full-time",
    workMode: "Hybrid",
    postedDate: "1 week ago",
    skills: ["Tally", "Accounting", "MS Excel", "GST"],
    feeType: "percentage",
    feeAmount: "10%",
    status: "verified",
    matchScore: 65,
    approvalStatus: "approved",
  },
  {
    id: "job-006",
    title: "Data Entry Operator",
    company: "Amazon India",
    salary: "₹15,000 - ₹20,000/month",
    location: "Work From Home",
    experience: "Fresher",
    jobType: "Part-time",
    workMode: "Remote",
    postedDate: "4 days ago",
    skills: ["Data Entry", "MS Excel", "Typing", "Attention to Detail"],
    feeType: "free",
    status: "verified",
    matchScore: 90,
    matchReasons: ["Work from home", "Fresher friendly", "Skills: MS Excel"],
    approvalStatus: "approved",
  },
]

// Pending Jobs for Admin Review
export const MOCK_PENDING_JOBS: MockJob[] = [
  {
    id: "pending-001",
    title: "Marketing Manager",
    company: "StartupXYZ",
    salary: "₹50,000 - ₹70,000/month",
    location: "Bangalore",
    experience: "5-7 Years",
    jobType: "Full-time",
    workMode: "Hybrid",
    postedDate: "Today",
    skills: ["Marketing", "Digital Marketing", "Team Management"],
    feeType: "percentage",
    feeAmount: "12%",
    status: "pending",
    employerId: "emp-002",
    createdAt: "May 8, 2026",
    approvalStatus: "pending",
  },
  {
    id: "pending-002",
    title: "Backend Developer",
    company: "CodeCraft Tech",
    salary: "₹80,000 - ₹1,20,000/month",
    location: "Remote",
    experience: "3-5 Years",
    jobType: "Full-time",
    workMode: "Remote",
    postedDate: "Yesterday",
    skills: ["Node.js", "Python", "PostgreSQL", "AWS"],
    feeType: "flat",
    feeAmount: "₹50,000",
    status: "pending",
    employerId: "emp-003",
    createdAt: "May 7, 2026",
    approvalStatus: "pending",
  },
  {
    id: "pending-003",
    title: "Content Writer",
    company: "MediaHub",
    salary: "₹20,000 - ₹30,000/month",
    location: "Delhi NCR",
    experience: "1-2 Years",
    jobType: "Contract",
    workMode: "Remote",
    postedDate: "2 days ago",
    skills: ["Content Writing", "SEO", "Research", "English"],
    feeType: "free",
    status: "pending",
    employerId: "emp-004",
    createdAt: "May 6, 2026",
    approvalStatus: "pending",
  },
]

// Sample Applications Data
export const MOCK_APPLICATIONS: MockApplication[] = [
  {
    id: "app-001",
    jobId: "job-001",
    jobTitle: "Sales Executive",
    company: "Reliance Retail",
    appliedDate: "May 1, 2026",
    status: "forwarded",
    agreementAccepted: true,
    feeAmount: "8.33% of annual CTC",
    adminNote: "Strong profile, forwarded to employer",
  },
  {
    id: "app-002",
    jobId: "job-004",
    jobTitle: "Telecaller - Insurance",
    company: "Bajaj Allianz",
    appliedDate: "May 5, 2026",
    status: "admin_screening",
    agreementAccepted: true,
    feeAmount: "₹8,000 (slab based)",
  },
  {
    id: "app-003",
    jobId: "job-006",
    jobTitle: "Data Entry Operator",
    company: "Amazon India",
    appliedDate: "Apr 28, 2026",
    status: "interview_scheduled",
    agreementAccepted: true,
    interviewDate: "May 12, 2026",
  },
]

// Sample Forwarded Candidates for Employers
export const MOCK_FORWARDED_CANDIDATES: MockCandidate[] = [
  {
    id: "cand-001",
    name: "Rahul Sharma",
    email: "rahul.sharma@email.com",
    phone: "+91 98765 43210",
    location: "Delhi NCR",
    experience: "2 Years",
    education: "BBA, Delhi University",
    skills: ["Sales", "Communication", "MS Excel", "CRM"],
    appliedJob: "Sales Executive",
    appliedDate: "May 1, 2026",
    adminNote: "Excellent communication skills. Previous sales experience at retail chain. Highly recommended.",
    status: "new",
  },
  {
    id: "cand-002",
    name: "Anjali Verma",
    email: "anjali.v@email.com",
    phone: "+91 87654 32109",
    location: "Noida",
    experience: "1.5 Years",
    education: "B.Com, Noida College",
    skills: ["Customer Service", "Telecalling", "English Speaking"],
    appliedJob: "Sales Executive",
    appliedDate: "May 3, 2026",
    status: "shortlisted",
  },
  {
    id: "cand-003",
    name: "Vikram Singh",
    email: "vikram.s@email.com",
    phone: "+91 76543 21098",
    location: "Gurgaon",
    experience: "3 Years",
    education: "MBA, IMT Ghaziabad",
    skills: ["Sales Management", "Team Leading", "Negotiation", "CRM"],
    appliedJob: "Sales Executive",
    appliedDate: "Apr 29, 2026",
    adminNote: "Senior profile with management experience. Could be considered for senior role.",
    status: "interview",
  },
]

// Employer Jobs
export const MOCK_EMPLOYER_JOBS: MockEmployerJob[] = [
  {
    id: "job-001",
    title: "Sales Executive",
    status: "approved",
    createdAt: "Apr 20, 2026",
    applicationsCount: 24,
    forwardedCount: 3,
  },
  {
    id: "job-007",
    title: "Customer Success Manager",
    status: "pending",
    createdAt: "May 5, 2026",
    applicationsCount: 0,
    forwardedCount: 0,
  },
  {
    id: "job-008",
    title: "Business Development Associate",
    status: "approved",
    createdAt: "Apr 15, 2026",
    applicationsCount: 18,
    forwardedCount: 2,
  },
  {
    id: "job-009",
    title: "Team Lead - Sales",
    status: "closed",
    createdAt: "Mar 10, 2026",
    applicationsCount: 45,
    forwardedCount: 8,
  },
]

// Payments
export const MOCK_PAYMENTS: MockPayment[] = [
  {
    id: "pay-001",
    date: "Apr 15, 2026",
    amount: "₹99",
    type: "membership",
    description: "Monthly Membership - April 2026",
    status: "completed",
  },
  {
    id: "pay-002",
    date: "Mar 15, 2026",
    amount: "₹99",
    type: "membership",
    description: "Monthly Membership - March 2026",
    status: "completed",
  },
  {
    id: "pay-003",
    date: "Mar 20, 2026",
    amount: "₹15,000",
    type: "service_fee",
    description: "Service fee for Sales Executive role at XYZ Corp",
    status: "completed",
  },
]

// Agreements
export const MOCK_AGREEMENTS: MockAgreement[] = [
  {
    id: "agr-001",
    jobId: "job-001",
    jobTitle: "Sales Executive",
    company: "Reliance Retail",
    acceptedDate: "May 1, 2026",
    feeType: "percentage",
    feeAmount: "8.33%",
    status: "active",
  },
  {
    id: "agr-002",
    jobId: "job-004",
    jobTitle: "Telecaller - Insurance",
    company: "Bajaj Allianz",
    acceptedDate: "May 5, 2026",
    feeType: "slab",
    feeAmount: "₹8,000",
    status: "active",
  },
]

// Admin Dashboard Stats
export const ADMIN_STATS = {
  pendingJobs: 8,
  pendingApplications: 12,
  activeMemberships: 1542,
  paymentsPending: 23,
  totalCandidates: 5680,
  totalEmployers: 342,
  totalJobsApproved: 1230,
  totalPlacements: 456,
}

// Admin Audit Logs
export const MOCK_AUDIT_LOGS = [
  {
    id: "log-001",
    action: "Job Approved",
    details: "Sales Executive at Reliance Retail",
    admin: "Admin User",
    timestamp: "May 8, 2026 10:30 AM",
  },
  {
    id: "log-002",
    action: "Application Forwarded",
    details: "Rahul Sharma -> Sales Executive",
    admin: "Admin User",
    timestamp: "May 8, 2026 09:45 AM",
  },
  {
    id: "log-003",
    action: "Employer Verified",
    details: "TechInnovate Solutions",
    admin: "Admin User",
    timestamp: "May 7, 2026 04:20 PM",
  },
  {
    id: "log-004",
    action: "Job Rejected",
    details: "Invalid salary range - Marketing Role",
    admin: "Admin User",
    timestamp: "May 7, 2026 02:15 PM",
  },
  {
    id: "log-005",
    action: "Membership Activated",
    details: "Candidate: Anjali Verma",
    admin: "System",
    timestamp: "May 7, 2026 11:00 AM",
  },
]

// Pending Applications for Admin Screening
export const MOCK_PENDING_APPLICATIONS = [
  {
    id: "papp-001",
    candidateId: "cand-004",
    candidateName: "Priya Gupta",
    candidateEmail: "priya.g@email.com",
    candidateLocation: "Mumbai",
    candidateExperience: "Fresher",
    candidateSkills: ["Communication", "MS Office", "Hindi Speaking"],
    jobId: "job-002",
    jobTitle: "Customer Support Representative",
    company: "HDFC Bank",
    feeType: "flat" as FeeType,
    feeAmount: "₹15,000",
    appliedDate: "May 6, 2026",
    agreementStatus: "accepted",
    resumeUrl: "#",
  },
  {
    id: "papp-002",
    candidateId: "cand-005",
    candidateName: "Amit Kumar",
    candidateEmail: "amit.k@email.com",
    candidateLocation: "Delhi",
    candidateExperience: "1 Year",
    candidateSkills: ["Sales", "Telecalling", "Lead Generation"],
    jobId: "job-004",
    jobTitle: "Telecaller - Insurance",
    company: "Bajaj Allianz",
    feeType: "slab" as FeeType,
    feeAmount: "₹8,000",
    appliedDate: "May 7, 2026",
    agreementStatus: "accepted",
    resumeUrl: "#",
  },
]
