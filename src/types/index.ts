// ── User & Auth ──────────────────────────────────────────────────────────────
export type UserRole = 'admin' | 'recruiter' | 'candidate';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  createdAt: string;
  isActive: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
}

// ── Candidate ────────────────────────────────────────────────────────────────
export interface Candidate {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  profilePhoto?: string;
  headline: string;
  summary: string;
  skills: string[];
  experience: number; // years
  currentCTC: number; // LPA
  expectedCTC: number; // LPA
  noticePeriod: string;
  resumeUrl: string;
  resumeName: string;
  education: Education[];
  workHistory: WorkHistory[];
  certifications: Certification[];
  languages: string[];
  linkedIn?: string;
  github?: string;
  portfolio?: string;
  atsScore?: number;
  profileScore: number;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
  parsedData?: ParsedResume;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  field: string;
  from: string;
  to: string;
  grade: string;
  current: boolean;
}

export interface WorkHistory {
  id: string;
  title: string;
  company: string;
  location: string;
  from: string;
  to: string;
  current: boolean;
  description: string;
  skills: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  url?: string;
}

export interface ParsedResume {
  skills: string[];
  experience: number;
  education: string[];
  summary: string;
  rawText: string;
}

// ── Job ──────────────────────────────────────────────────────────────────────
export type JobStatus = 'draft' | 'active' | 'paused' | 'closed' | 'filled';
export type JobType = 'full_time' | 'part_time' | 'contract' | 'internship' | 'remote';

export interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  recruiterId: string;
  recruiterName: string;
  department: string;
  location: string;
  type: JobType;
  isRemote: boolean;
  description: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  skillsRequired: string[];
  experienceMin: number;
  experienceMax: number;
  salaryMin: number;
  salaryMax: number;
  openings: number;
  filledCount: number;
  targetHires: number;
  status: JobStatus;
  deadline: string;
  createdAt: string;
  updatedAt: string;
  applicantsCount: number;
  shortlistedCount: number;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
}

// ── Application / ATS ────────────────────────────────────────────────────────
export type ApplicationStatus =
  | 'applied'
  | 'screening'
  | 'shortlisted'
  | 'interview_scheduled'
  | 'interviewed'
  | 'technical_round'
  | 'offer_extended'
  | 'selected'
  | 'rejected'
  | 'withdrawn'
  | 'on_hold';

export interface Application {
  id: string;
  candidateId: string;
  candidateName: string;
  candidateEmail: string;
  candidatePhone: string;
  jobId: string;
  jobTitle: string;
  companyId: string;
  companyName: string;
  recruiterId: string;
  recruiterName: string;
  status: ApplicationStatus;
  atsScore: number;
  matchScore: number;
  appliedAt: string;
  updatedAt: string;
  coverLetter?: string;
  resumeUrl: string;
  notes: Note[];
  interviews: Interview[];
  feedback?: string;
  offerAmount?: number;
  rejectionReason?: string;
  source: 'portal' | 'referral' | 'bulk_upload' | 'linkedin' | 'auto_apply';
  timeline: TimelineEvent[];
  tags: string[];
  expectedCTC: number;
  currentCTC: number;
  noticePeriod: string;
  experience: number;
}

export interface Note {
  id: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: string;
  isPrivate: boolean;
}

export interface Interview {
  id: string;
  type: 'phone' | 'video' | 'in_person' | 'technical' | 'hr' | 'final';
  scheduledAt: string;
  duration: number; // minutes
  interviewerId: string;
  interviewerName: string;
  location?: string;
  meetingLink?: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  feedback?: string;
  rating?: number; // 1-5
  notes?: string;
}

export interface TimelineEvent {
  id: string;
  action: string;
  description: string;
  performedBy: string;
  performedAt: string;
  metadata?: Record<string, string>;
}

// ── Company ──────────────────────────────────────────────────────────────────
export interface Company {
  id: string;
  name: string;
  logo?: string;
  industry: string;
  size: string;
  location: string;
  website: string;
  description: string;
  isActive: boolean;
  createdAt: string;
  totalJobs: number;
  totalHires: number;
  billingPlan: 'starter' | 'professional' | 'enterprise';
}

// ── Recruiter ────────────────────────────────────────────────────────────────
export interface Recruiter {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  companyId: string;
  companyName: string;
  department: string;
  designation: string;
  jobsPosted: number;
  totalApplications: number;
  shortlistedCount: number;
  selectedCount: number;
  rejectedCount: number;
  performanceScore: number;
  hiringTarget: number;
  hiringAchieved: number;
  isActive: boolean;
  createdAt: string;
  avatar?: string;
}

// ── Billing ──────────────────────────────────────────────────────────────────
export type PaymentStatus = 'pending' | 'paid' | 'overdue' | 'cancelled' | 'partial';
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';

export interface Quotation {
  id: string;
  quotationNumber: string;
  companyId: string;
  companyName: string;
  items: BillingItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  validUntil: string;
  status: 'draft' | 'sent' | 'accepted' | 'rejected' | 'expired';
  notes: string;
  createdAt: string;
  createdBy: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  quotationId?: string;
  companyId: string;
  companyName: string;
  items: BillingItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  amountPaid: number;
  balanceDue: number;
  dueDate: string;
  status: InvoiceStatus;
  paymentStatus: PaymentStatus;
  notes: string;
  createdAt: string;
  paidAt?: string;
  paymentMethod?: string;
  createdBy: string;
}

export interface BillingItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
  category: string;
}

export interface BillingPlan {
  id: string;
  name: string;
  price: number;
  billingCycle: 'monthly' | 'yearly';
  features: string[];
  jobPostLimit: number;
  resumeSearchLimit: number;
  recruiterLimit: number;
}

// ── AI ───────────────────────────────────────────────────────────────────────
export interface AIJobMatch {
  jobId: string;
  jobTitle: string;
  companyName: string;
  matchScore: number;
  matchReasons: string[];
  missingSkills: string[];
  salaryMatch: boolean;
  locationMatch: boolean;
}

export interface AIInsight {
  id: string;
  type: 'recommendation' | 'warning' | 'opportunity' | 'trend';
  title: string;
  description: string;
  metric?: number;
  change?: number;
  actionable: boolean;
  priority: 'low' | 'medium' | 'high';
}

export interface BulkUploadResult {
  total: number;
  success: number;
  failed: number;
  duplicates: number;
  errors: { filename: string; reason: string }[];
}

// ── Analytics ────────────────────────────────────────────────────────────────
export interface HiringFunnelData {
  stage: string;
  count: number;
  percentage: number;
  color: string;
}

export interface RecruiterPerformance {
  recruiterId: string;
  recruiterName: string;
  shortlisted: number;
  interviewed: number;
  selected: number;
  rejected: number;
  timeToHire: number;
  performanceScore: number;
  trend: 'up' | 'down' | 'stable';
}

// ── Notifications ────────────────────────────────────────────────────────────
export interface Notification {
  id: string;
  userId: string;
  type: 'application' | 'interview' | 'offer' | 'system' | 'ai' | 'billing';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  link?: string;
  icon?: string;
}

// ── Page routing ─────────────────────────────────────────────────────────────
export type Page =
  // Auth
  | 'login' | 'register'
  // Admin
  | 'admin-dashboard' | 'admin-candidates' | 'admin-recruiters' | 'admin-companies'
  | 'admin-jobs' | 'admin-analytics' | 'admin-billing' | 'admin-settings'
  | 'admin-quotations' | 'admin-invoices' | 'admin-bulk-upload'
  // Recruiter
  | 'recruiter-dashboard' | 'recruiter-jobs' | 'recruiter-applications'
  | 'recruiter-pipeline' | 'recruiter-candidates' | 'recruiter-interviews'
  | 'recruiter-analytics' | 'recruiter-profile'
  // Candidate
  | 'candidate-dashboard' | 'candidate-profile' | 'candidate-jobs'
  | 'candidate-applications' | 'candidate-resume' | 'candidate-alerts'
  // Shared
  | 'job-detail' | 'candidate-detail' | 'application-detail' | 'notifications'
  | 'not-found';
