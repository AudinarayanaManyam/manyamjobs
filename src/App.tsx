import { useApp } from './context/AppContext';
import AppLayout from './components/layout';
import LoginPage from './pages/shared/LoginPage';
import AdminDashboard from './pages/admin/Dashboard';
import { CandidatesPage, RecruitersPage, JobsPage as AdminJobsPage, CompaniesPage, BulkUploadPage, AnalyticsPage } from './pages/admin';
import { QuotationsPage, InvoicesPage } from './pages/admin/billing';
import { RecruiterDashboard, RecruiterApplicationsPage, PipelinePage, InterviewsPage, CandidateSearchPage, RecruiterAnalyticsPage } from './pages/recruiter/RecruiterPages';
import { CandidateDashboard, BrowseJobsPage, MyApplicationsPage, CandidateProfilePage, ResumeManagerPage, JobAlertsPage } from './pages/candidate/CandidatePages';
import { ApplicationDetailPage, NotificationsPage, SettingsPage } from './pages/shared/SharedPages';

function PageContent() {
  const { page } = useApp();
  switch(page) {
    case 'admin-dashboard': return <AdminDashboard/>;
    case 'admin-candidates': return <CandidatesPage/>;
    case 'admin-recruiters': return <RecruitersPage/>;
    case 'admin-companies': return <CompaniesPage/>;
    case 'admin-jobs': return <AdminJobsPage/>;
    case 'admin-bulk-upload': return <BulkUploadPage/>;
    case 'admin-analytics': return <AnalyticsPage/>;
    case 'admin-quotations': return <QuotationsPage/>;
    case 'admin-invoices': return <InvoicesPage/>;
    case 'admin-settings': return <SettingsPage/>;
    case 'recruiter-dashboard': return <RecruiterDashboard/>;
    case 'recruiter-applications': return <RecruiterApplicationsPage/>;
    case 'recruiter-pipeline': return <PipelinePage/>;
    case 'recruiter-interviews': return <InterviewsPage/>;
    case 'recruiter-candidates': return <CandidateSearchPage/>;
    case 'recruiter-analytics': return <RecruiterAnalyticsPage/>;
    case 'recruiter-profile': return <SettingsPage/>;
    case 'recruiter-jobs': return <AdminJobsPage/>;
    case 'candidate-dashboard': return <CandidateDashboard/>;
    case 'candidate-jobs': return <BrowseJobsPage/>;
    case 'candidate-applications': return <MyApplicationsPage/>;
    case 'candidate-profile': return <CandidateProfilePage/>;
    case 'candidate-resume': return <ResumeManagerPage/>;
    case 'candidate-alerts': return <JobAlertsPage/>;
    case 'application-detail': return <ApplicationDetailPage/>;
    case 'notifications': return <NotificationsPage/>;
    default: return <div className="text-center py-20"><div className="text-6xl mb-4">404</div><p className="text-gray-500">Page not found</p></div>;
  }
}

function PageRouter() {
  const { currentUser } = useApp();
  if (!currentUser) return <LoginPage/>;
  return <AppLayout><PageContent/></AppLayout>;
}

export default function App() { return <PageRouter/>; }
