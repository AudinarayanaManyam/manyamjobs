import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import type { User, UserRole, Page, Application, Job, Candidate, Notification, ApplicationStatus } from '../types';
import { USERS, APPLICATIONS, JOBS, CANDIDATES, NOTIFICATIONS } from '../data/mockData';

interface AppCtx {
  // Auth
  currentUser: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => { success: boolean; role?: UserRole };
  logout: () => void;
  // Navigation
  page: Page;
  setPage: (p: Page) => void;
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
  // Data
  applications: Application[];
  setApplications: React.Dispatch<React.SetStateAction<Application[]>>;
  createApplication: (data: { jobId: string; candidateId: string; candidateName: string; candidateEmail: string; candidatePhone: string; jobTitle: string; companyId: string; companyName: string; recruiterId: string; recruiterName: string; experience: number; currentCTC: number; expectedCTC: number; noticePeriod: string; coverLetter?: string; resumeUrl?: string; }) => Application;
  updateApplicationStatus: (id: string, status: ApplicationStatus, note?: string) => void;
  jobs: Job[];
  setJobs: React.Dispatch<React.SetStateAction<Job[]>>;
  candidates: Candidate[];
  setCandidates: React.Dispatch<React.SetStateAction<Candidate[]>>;
  notifications: Notification[];
  unreadCount: number;
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;
  // UI
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
  isMobile: boolean;
  // Toast
  toast: { message: string; type: 'success'|'error'|'info'|'warning' } | null;
  showToast: (message: string, type?: 'success'|'error'|'info'|'warning') => void;
}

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
    // Validate password (in real app, use proper hashing)
    if (password.length < 1) return { success: false };
    setCurrentUser(user);
    // Navigate to correct dashboard
    if (user.role === 'admin') setPageState('admin-dashboard');
    else if (user.role === 'recruiter') setPageState('recruiter-dashboard');
    else setPageState('candidate-dashboard');
    return { success: true, role: user.role };
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    setPageState('login');
  }, []);

  const updateApplicationStatus = useCallback((id: string, status: ApplicationStatus, note?: string) => {
    setApplications(prev => prev.map(app => {
      if (app.id !== id) return app;
      const newEvent = {
        id: `t${Date.now()}`,
        action: status.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        description: note || `Status changed to ${status}`,
        performedBy: currentUser?.name || 'System',
        performedAt: new Date().toISOString(),
      };
      return {
        ...app,
        status,
        updatedAt: new Date().toISOString(),
        timeline: [...app.timeline, newEvent],
        notes: note ? [...app.notes, { id: `n${Date.now()}`, authorId: currentUser?.id || '', authorName: currentUser?.name || '', content: note, createdAt: new Date().toISOString(), isPrivate: false }] : app.notes,
      };
    }));
  }, [currentUser]);

const createApplication = useCallback((data: { jobId: string; candidateId: string; candidateName: string; candidateEmail: string; candidatePhone: string; jobTitle: string; companyId: string; companyName: string; recruiterId: string; recruiterName: string; experience: number; currentCTC: number; expectedCTC: number; noticePeriod: string; coverLetter?: string; resumeUrl?: string; }) => {
    const newApp: Application = {
      id: `app${Date.now()}`,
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
      appliedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      coverLetter: data.coverLetter,
      resumeUrl: data.resumeUrl || '#',
      notes: [],
      interviews: [],
      source: 'portal',
      timeline: [{
        id: `t${Date.now()}`,
        action: 'Applied',
        description: 'Application submitted via portal',
        performedBy: data.candidateName,
        performedAt: new Date().toISOString(),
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
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <Ctx.Provider value={{
      currentUser, isAuthenticated: !!currentUser, login, logout,
      page, setPage, selectedId, setSelectedId,
      applications, setApplications, createApplication, updateApplicationStatus,
      jobs, setJobs, candidates, setCandidates,
      notifications, unreadCount, markNotificationRead, markAllRead,
      sidebarOpen, setSidebarOpen, isMobile,
      toast, showToast,
    }}>
      {children}
      {/* Toast */}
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

// eslint-disable-next-line react-refresh/only-export-components
export const useApp = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
