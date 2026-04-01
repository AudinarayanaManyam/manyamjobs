import { lazy, Suspense } from 'react';
import { useApp } from './context/AppContext';
import AppLayout from './components/layout';
import LoginPage from './pages/shared/LoginPage';
import RegisterPage from './pages/shared/RegisterPage';
import CandidateLayout from './components/layout/CandidateLayout';

const AdminDashboard = lazy(() => import('./pages/admin/Dashboard').then(m => ({ default: m.default })));
const CandidatesPage = lazy(() => import('./pages/admin/CandidatesPage').then(m => ({ default: m.CandidatesPage })));
const RecruitersPage = lazy(() => import('./pages/admin/RecruitersPage').then(m => ({ default: m.RecruitersPage })));
const AdminJobsPage = lazy(() => import('./pages/admin/JobsPage').then(m => ({ default: m.JobsPage })));
const CompaniesPage = lazy(() => import('./pages/admin/CompaniesPage').then(m => ({ default: m.CompaniesPage })));
const BulkUploadPage = lazy(() => import('./pages/admin/BulkUploadPage').then(m => ({ default: m.BulkUploadPage })));
const AnalyticsPage = lazy(() => import('./pages/admin/AnalyticsPage').then(m => ({ default: m.AnalyticsPage })));
const QuotationsPage = lazy(() => import('./pages/admin/QuotationsPage').then(m => ({ default: m.QuotationsPage })));
const InvoicesPage = lazy(() => import('./pages/admin/InvoicesPage').then(m => ({ default: m.InvoicesPage })));
const SettingsPage = lazy(() => import('./pages/shared/SettingsPage').then(m => ({ default: m.SettingsPage })));
const RecruiterDashboard = lazy(() => import('./pages/recruiter/RecruiterDashboard').then(m => ({ default: m.RecruiterDashboard })));
const RecruiterApplicationsPage = lazy(() => import('./pages/recruiter/RecruiterApplicationsPage').then(m => ({ default: m.RecruiterApplicationsPage })));
const PipelinePage = lazy(() => import('./pages/recruiter/PipelinePage').then(m => ({ default: m.PipelinePage })));
const InterviewsPage = lazy(() => import('./pages/recruiter/InterviewsPage').then(m => ({ default: m.InterviewsPage })));
const CandidateSearchPage = lazy(() => import('./pages/recruiter/CandidateSearchPage').then(m => ({ default: m.CandidateSearchPage })));
const RecruiterAnalyticsPage = lazy(() => import('./pages/recruiter/RecruiterAnalyticsPage').then(m => ({ default: m.RecruiterAnalyticsPage })));
const CandidateDashboard = lazy(() => import('./pages/candidate/CandidateDashboard').then(m => ({ default: m.default })));
const BrowseJobsPage = lazy(() => import('./pages/candidate/BrowseJobsPage').then(m => ({ default: m.BrowseJobsPage })));
const MyApplicationsPage = lazy(() => import('./pages/candidate/MyApplicationsPage').then(m => ({ default: m.MyApplicationsPage })));
const CandidateProfilePage = lazy(() => import('./pages/candidate/CandidateProfilePage').then(m => ({ default: m.CandidateProfilePage })));
const ResumeManagerPage = lazy(() => import('./pages/candidate/ResumeManagerPage').then(m => ({ default: m.ResumeManagerPage })));
const JobAlertsPage = lazy(() => import('./pages/candidate/JobAlertsPage').then(m => ({ default: m.JobAlertsPage })));
const ApplicationDetailPage = lazy(() => import('./pages/shared/ApplicationDetailPage').then(m => ({ default: m.ApplicationDetailPage })));
const NotificationsPage = lazy(() => import('./pages/shared/NotificationsPage').then(m => ({ default: m.NotificationsPage })));

const PageFallback = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"/>
      <p className="text-sm text-gray-500">Loading...</p>
    </div>
  </div>
);

const CANDIDATE_PAGES = [
  'candidate-dashboard', 'candidate-jobs', 'candidate-applications', 
  'candidate-profile', 'candidate-resume', 'candidate-alerts'
];

function AdminPageContent() {
  const { page } = useApp();
  switch(page) {
    case 'admin-dashboard': return <Suspense fallback={<PageFallback/>}><AdminDashboard/></Suspense>;
    case 'admin-candidates': return <Suspense fallback={<PageFallback/>}><CandidatesPage/></Suspense>;
    case 'admin-recruiters': return <Suspense fallback={<PageFallback/>}><RecruitersPage/></Suspense>;
    case 'admin-companies': return <Suspense fallback={<PageFallback/>}><CompaniesPage/></Suspense>;
    case 'admin-jobs': return <Suspense fallback={<PageFallback/>}><AdminJobsPage/></Suspense>;
    case 'admin-bulk-upload': return <Suspense fallback={<PageFallback/>}><BulkUploadPage/></Suspense>;
    case 'admin-analytics': return <Suspense fallback={<PageFallback/>}><AnalyticsPage/></Suspense>;
    case 'admin-quotations': return <Suspense fallback={<PageFallback/>}><QuotationsPage/></Suspense>;
    case 'admin-invoices': return <Suspense fallback={<PageFallback/>}><InvoicesPage/></Suspense>;
    case 'admin-settings': return <Suspense fallback={<PageFallback/>}><SettingsPage/></Suspense>;
    case 'recruiter-dashboard': return <Suspense fallback={<PageFallback/>}><RecruiterDashboard/></Suspense>;
    case 'recruiter-applications': return <Suspense fallback={<PageFallback/>}><RecruiterApplicationsPage/></Suspense>;
    case 'recruiter-pipeline': return <Suspense fallback={<PageFallback/>}><PipelinePage/></Suspense>;
    case 'recruiter-interviews': return <Suspense fallback={<PageFallback/>}><InterviewsPage/></Suspense>;
    case 'recruiter-candidates': return <Suspense fallback={<PageFallback/>}><CandidateSearchPage/></Suspense>;
    case 'recruiter-analytics': return <Suspense fallback={<PageFallback/>}><RecruiterAnalyticsPage/></Suspense>;
    case 'recruiter-profile': return <Suspense fallback={<PageFallback/>}><SettingsPage/></Suspense>;
    case 'recruiter-jobs': return <Suspense fallback={<PageFallback/>}><AdminJobsPage/></Suspense>;
    case 'application-detail': return <Suspense fallback={<PageFallback/>}><ApplicationDetailPage/></Suspense>;
    case 'notifications': return <Suspense fallback={<PageFallback/>}><NotificationsPage/></Suspense>;
    default: return <div className="text-center py-20"><div className="text-6xl mb-4">404</div><p className="text-gray-500">Page not found</p></div>;
  }
}

function CandidatePageContent() {
  const { page } = useApp();
  switch(page) {
    case 'candidate-dashboard': return <Suspense fallback={<PageFallback/>}><CandidateDashboard/></Suspense>;
    case 'candidate-jobs': return <Suspense fallback={<PageFallback/>}><BrowseJobsPage/></Suspense>;
    case 'candidate-applications': return <Suspense fallback={<PageFallback/>}><MyApplicationsPage/></Suspense>;
    case 'candidate-profile': return <Suspense fallback={<PageFallback/>}><CandidateProfilePage/></Suspense>;
    case 'candidate-resume': return <Suspense fallback={<PageFallback/>}><ResumeManagerPage/></Suspense>;
    case 'candidate-alerts': return <Suspense fallback={<PageFallback/>}><JobAlertsPage/></Suspense>;
    default: return <div className="text-center py-20"><div className="text-6xl mb-4">404</div><p className="text-gray-500">Page not found</p></div>;
  }
}

function PageRouter() {
  const { currentUser, page } = useApp();
  if (page === 'register') return <RegisterPage/>;
  if (!currentUser) return <LoginPage/>;
  
  if (CANDIDATE_PAGES.includes(page)) {
    return <CandidateLayout><CandidatePageContent/></CandidateLayout>;
  }
  
  return <AppLayout><AdminPageContent/></AppLayout>;
}

export default function App() { return <PageRouter/>; }
