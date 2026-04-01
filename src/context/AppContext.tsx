import React, { createContext, useContext, useState, useCallback, useEffect, useRef, useMemo } from 'react';
import type { User, UserRole, Page, Application, Job, Candidate, Notification, ApplicationStatus } from '../types';
import { USERS, APPLICATIONS, JOBS, CANDIDATES, NOTIFICATIONS } from '../data/mockData';

interface RegisterData {
  phone: string;
  location: string;
  headline: string;
  experience: string;
  currentCTC: string;
  expectedCTC: string;
  noticePeriod: string;
}

interface AppCtx {
  currentUser: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => { success: boolean; role?: UserRole };
  register: (name: string, email: string, password: string, data: RegisterData) => { success: boolean; error?: string };
  logout: () => void;
  page: Page;
  setPage: (p: Page) => void;
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
  applications: Application[];
  setApplications: React.Dispatch<React.SetStateAction<Application[]>>;
  createApplication: (data: CreateAppData) => Application;
  updateApplicationStatus: (id: string, status: ApplicationStatus, note?: string) => void;
  jobs: Job[];
  setJobs: React.Dispatch<React.SetStateAction<Job[]>>;
  candidates: Candidate[];
  setCandidates: React.Dispatch<React.SetStateAction<Candidate[]>>;
  notifications: Notification[];
  unreadCount: number;
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
  isMobile: boolean;
  toast: { message: string; type: 'success'|'error'|'info'|'warning' } | null;
  showToast: (message: string, type?: 'success'|'error'|'info'|'warning') => void;
}

type CreateAppData = {
  jobId: string; candidateId: string; candidateName: string; candidateEmail: string; 
  candidatePhone: string; jobTitle: string; companyId: string; companyName: string; 
  recruiterId: string; recruiterName: string; experience: number; currentCTC: number; 
  expectedCTC: number; noticePeriod: string; coverLetter?: string; resumeUrl?: string;
};

const Ctx = createContext<AppCtx | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [page, setPageState] = useState<Page>('login');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [applications, setApplications] = useState<Application[]>(APPLICATIONS);
  const [jobs, setJobs] = useState<Job[]>(JOBS);
  const [candidates, setCandidates] = useState<Candidate[]>(CANDIDATES);
  const [notifications, setNotifications] = useState<Notification[]>(NOTIFICATIONS);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: 'success'|'error'|'info'|'warning' } | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const sidebarRef = useRef(sidebarOpen);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  
  useEffect(() => {
    sidebarRef.current = sidebarOpen;
  }, [sidebarOpen]);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile && sidebarRef.current) {
        setSidebarOpen(false);
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const setPage = useCallback((p: Page) => {
    setPageState(p);
    window.scrollTo(0, 0);
  }, []);

  const login = useCallback((email: string, password: string): { success: boolean; role?: UserRole } => {
    const user = USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) return { success: false };
    if (password.length < 1) return { success: false };
    setCurrentUser(user);
    if (user.role === 'admin') setPageState('admin-dashboard');
    else if (user.role === 'recruiter') setPageState('recruiter-dashboard');
    else setPageState('candidate-dashboard');
    return { success: true, role: user.role };
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    setPageState('login');
  }, []);

  const register = useCallback((name: string, email: string, password: string, data: RegisterData): { success: boolean; error?: string } => {
    const existing = USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) return { success: false, error: 'Email already registered' };
    
    const newUser: User = {
      id: `user${Date.now()}`,
      name,
      email,
      role: 'candidate',
      phone: data.phone,
      createdAt: new Date().toISOString(),
      isActive: true,
    };
    
    const newCandidate: Candidate = {
      id: `cand${Date.now()}`,
      userId: newUser.id,
      name,
      email,
      phone: data.phone,
      location: data.location,
      headline: data.headline,
      summary: '',
      skills: [],
      experience: data.experience === 'fresher' ? 0 : parseFloat(data.experience) || 0,
      currentCTC: parseFloat(data.currentCTC) || 0,
      expectedCTC: parseFloat(data.expectedCTC) || 0,
      noticePeriod: data.noticePeriod,
      resumeUrl: '',
      resumeName: '',
      education: [],
      workHistory: [],
      certifications: [],
      languages: [],
      profileScore: 10,
      isAvailable: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    USERS.push(newUser);
    setCandidates(prev => [newCandidate, ...prev]);
    
    setCurrentUser(newUser);
    setPageState('candidate-dashboard');
    return { success: true };
  }, []);

  const updateApplicationStatus = useCallback((id: string, status: ApplicationStatus, note?: string) => {
    const timestamp = new Date().toISOString();
    const userId = currentUser?.id || '';
    const userName = currentUser?.name || 'System';
    
    setApplications(prev => prev.map(app => {
      if (app.id !== id) return app;
      const newEvent = {
        id: `t${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        action: status.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        description: note || `Status changed to ${status}`,
        performedBy: userName,
        performedAt: timestamp,
      };
      const newNote = note ? {
        id: `n${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        authorId: userId,
        authorName: userName,
        content: note,
        createdAt: timestamp,
        isPrivate: false
      } : null;
      return {
        ...app,
        status,
        updatedAt: timestamp,
        timeline: [...app.timeline, newEvent],
        notes: newNote ? [...app.notes, newNote] : app.notes,
      };
    }));
  }, [currentUser]);

  const createApplication = useCallback((data: CreateAppData) => {
    const timestamp = new Date().toISOString();
    const newApp: Application = {
      id: `app${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      jobId: data.jobId,
      candidateId: data.candidateId,
      candidateName: data.candidateName,
      candidateEmail: data.candidateEmail,
      candidatePhone: data.candidatePhone,
      jobTitle: data.jobTitle,
      companyId: data.companyId,
      companyName: data.companyName,
      recruiterId: data.recruiterId,
      recruiterName: data.recruiterName,
      status: 'applied',
      atsScore: Math.floor(Math.random() * 30) + 65,
      matchScore: Math.floor(Math.random() * 30) + 60,
      appliedAt: timestamp,
      updatedAt: timestamp,
      coverLetter: data.coverLetter,
      resumeUrl: data.resumeUrl || '#',
      notes: [],
      interviews: [],
      source: 'portal',
      timeline: [{
        id: `t${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        action: 'Applied',
        description: 'Application submitted via portal',
        performedBy: data.candidateName,
        performedAt: timestamp,
      }],
      tags: [],
      expectedCTC: data.expectedCTC,
      currentCTC: data.currentCTC,
      noticePeriod: data.noticePeriod,
      experience: data.experience,
    };
    setApplications(prev => [newApp, ...prev]);
    setJobs(prev => prev.map(j => j.id === data.jobId ? { ...j, applicantsCount: j.applicantsCount + 1 } : j));
    return newApp;
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  }, []);

  const showToast = useCallback((message: string, type: 'success'|'error'|'info'|'warning' = 'success') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ message, type });
    toastTimerRef.current = setTimeout(() => setToast(null), 3500);
  }, []);

  const unreadCount = useMemo(() => {
    let count = 0;
    for (let i = 0; i < notifications.length; i++) {
      if (!notifications[i].isRead) count++;
    }
    return count;
  }, [notifications]);

  const value = useMemo(() => ({
    currentUser, isAuthenticated: !!currentUser, login, register, logout,
    page, setPage, selectedId, setSelectedId,
    applications, setApplications, createApplication, updateApplicationStatus,
    jobs, setJobs, candidates, setCandidates,
    notifications, unreadCount, markNotificationRead, markAllRead,
    sidebarOpen, setSidebarOpen, isMobile,
    toast, showToast,
  }), [
    currentUser, login, register, logout, page, selectedId,
    applications, createApplication, updateApplicationStatus,
    jobs, candidates, notifications, unreadCount,
    markNotificationRead, markAllRead, sidebarOpen, isMobile,
    toast, showToast
  ]);

  return (
    <Ctx.Provider value={value}>
      {children}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-[200] flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-2xl text-white text-sm font-semibold animate-in max-w-sm ${
          toast.type === 'success' ? 'bg-emerald-600' :
          toast.type === 'error' ? 'bg-red-600' :
          toast.type === 'warning' ? 'bg-amber-500' : 'bg-brand-600'
        }`}>
          <span>{toast.type === 'success' ? '✅' : toast.type === 'error' ? '❌' : toast.type === 'warning' ? '⚠️' : 'ℹ️'}</span>
          {toast.message}
        </div>
      )}
    </Ctx.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
