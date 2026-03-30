// import { useState } from 'react';
// import { LayoutDashboard, Users, Briefcase, FileText, BarChart2, Settings, ChevronLeft, ChevronRight, Bell, LogOut, User, Search, Menu, X, Upload, Building2, ClipboardList, CalendarCheck, PieChart, Receipt, FileCheck } from 'lucide-react';
// import { useApp } from '../../context/AppContext';
// import { Avatar } from '../ui';
// import type { Page } from '../../types';

// // ── Sidebar Item ──────────────────────────────────────────────────────────────
// function SideItem({ icon, label, active, onClick, badge, collapsed }: {
//   icon: React.ReactNode; label: string; active: boolean; onClick: () => void;
//   badge?: number; collapsed?: boolean;
// }) {
//   return (
//     <button onClick={onClick} title={collapsed ? label : undefined}
//       className={`${active ? 'sidebar-item-active' : 'sidebar-item'} ${collapsed ? 'justify-center px-2' : ''} w-full`}>
//       <span className="flex-shrink-0">{icon}</span>
//       {!collapsed && <span className="flex-1 text-left">{label}</span>}
//       {!collapsed && badge ? <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full font-bold">{badge}</span> : null}
//     </button>
//   );
// }

// // ── Admin Sidebar ─────────────────────────────────────────────────────────────
// function AdminSidebar({ collapsed }: { collapsed: boolean }) {
//   const { page, setPage, unreadCount } = useApp();
//   const go = (p: Page) => setPage(p);
//   const section = (label: string) => !collapsed ? <p className="sidebar-section">{label}</p> : <div className="border-t border-gray-100 my-2 mx-2"/>;
//   return (
//     <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
//       <SideItem icon={<LayoutDashboard size={18}/>} label="Dashboard" active={page==='admin-dashboard'} onClick={()=>go('admin-dashboard')} collapsed={collapsed}/>
//       {section('Recruitment')}
//       <SideItem icon={<Users size={18}/>} label="Candidates" active={page==='admin-candidates'} onClick={()=>go('admin-candidates')} collapsed={collapsed}/>
//       <SideItem icon={<User size={18}/>} label="Recruiters" active={page==='admin-recruiters'} onClick={()=>go('admin-recruiters')} collapsed={collapsed}/>
//       <SideItem icon={<Building2 size={18}/>} label="Companies" active={page==='admin-companies'} onClick={()=>go('admin-companies')} collapsed={collapsed}/>
//       <SideItem icon={<Briefcase size={18}/>} label="Job Postings" active={page==='admin-jobs'} onClick={()=>go('admin-jobs')} collapsed={collapsed}/>
//       <SideItem icon={<Upload size={18}/>} label="Bulk Upload" active={page==='admin-bulk-upload'} onClick={()=>go('admin-bulk-upload')} collapsed={collapsed}/>
//       {section('Analytics')}
//       <SideItem icon={<BarChart2 size={18}/>} label="Analytics" active={page==='admin-analytics'} onClick={()=>go('admin-analytics')} collapsed={collapsed}/>
//       {section('Billing')}
//       <SideItem icon={<FileCheck size={18}/>} label="Quotations" active={page==='admin-quotations'} onClick={()=>go('admin-quotations')} collapsed={collapsed}/>
//       <SideItem icon={<Receipt size={18}/>} label="Invoices" active={page==='admin-invoices'} onClick={()=>go('admin-invoices')} collapsed={collapsed}/>
//       {section('System')}
//       <SideItem icon={<Bell size={18}/>} label="Notifications" active={page==='notifications'} onClick={()=>go('notifications')} badge={unreadCount||undefined} collapsed={collapsed}/>
//       <SideItem icon={<Settings size={18}/>} label="Settings" active={page==='admin-settings'} onClick={()=>go('admin-settings')} collapsed={collapsed}/>
//     </nav>
//   );
// }

// // ── Recruiter Sidebar ─────────────────────────────────────────────────────────
// function RecruiterSidebar({ collapsed }: { collapsed: boolean }) {
//   const { page, setPage, applications } = useApp();
//   const go = (p: Page) => setPage(p);
//   const newApps = applications.filter(a => a.status === 'applied').length;
//   const section = (label: string) => !collapsed ? <p className="sidebar-section">{label}</p> : <div className="border-t border-gray-100 my-2 mx-2"/>;
//   return (
//     <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
//       <SideItem icon={<LayoutDashboard size={18}/>} label="Dashboard" active={page==='recruiter-dashboard'} onClick={()=>go('recruiter-dashboard')} collapsed={collapsed}/>
//       {section('Jobs')}
//       <SideItem icon={<Briefcase size={18}/>} label="My Jobs" active={page==='recruiter-jobs'} onClick={()=>go('recruiter-jobs')} collapsed={collapsed}/>
//       <SideItem icon={<ClipboardList size={18}/>} label="Applications" active={page==='recruiter-applications'} onClick={()=>go('recruiter-applications')} badge={newApps||undefined} collapsed={collapsed}/>
//       <SideItem icon={<PieChart size={18}/>} label="Pipeline" active={page==='recruiter-pipeline'} onClick={()=>go('recruiter-pipeline')} collapsed={collapsed}/>
//       {section('Candidates')}
//       <SideItem icon={<Users size={18}/>} label="Candidate Search" active={page==='recruiter-candidates'} onClick={()=>go('recruiter-candidates')} collapsed={collapsed}/>
//       <SideItem icon={<CalendarCheck size={18}/>} label="Interviews" active={page==='recruiter-interviews'} onClick={()=>go('recruiter-interviews')} collapsed={collapsed}/>
//       {section('Insights')}
//       <SideItem icon={<BarChart2 size={18}/>} label="Analytics" active={page==='recruiter-analytics'} onClick={()=>go('recruiter-analytics')} collapsed={collapsed}/>
//       <SideItem icon={<Settings size={18}/>} label="My Profile" active={page==='recruiter-profile'} onClick={()=>go('recruiter-profile')} collapsed={collapsed}/>
//     </nav>
//   );
// }

// // ── Candidate Sidebar ─────────────────────────────────────────────────────────
// function CandidateSidebar({ collapsed }: { collapsed: boolean }) {
//   const { page, setPage, applications } = useApp();
//   const go = (p: Page) => setPage(p);
//   const section = (label: string) => !collapsed ? <p className="sidebar-section">{label}</p> : <div className="border-t border-gray-100 my-2 mx-2"/>;
//   return (
//     <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
//       <SideItem icon={<LayoutDashboard size={18}/>} label="Dashboard" active={page==='candidate-dashboard'} onClick={()=>go('candidate-dashboard')} collapsed={collapsed}/>
//       {section('Career')}
//       <SideItem icon={<Briefcase size={18}/>} label="Browse Jobs" active={page==='candidate-jobs'} onClick={()=>go('candidate-jobs')} collapsed={collapsed}/>
//       <SideItem icon={<ClipboardList size={18}/>} label="My Applications" active={page==='candidate-applications'} onClick={()=>go('candidate-applications')} badge={applications.filter(a=>a.status!=='rejected'&&a.status!=='withdrawn').length||undefined} collapsed={collapsed}/>
//       {section('Profile')}
//       <SideItem icon={<User size={18}/>} label="My Profile" active={page==='candidate-profile'} onClick={()=>go('candidate-profile')} collapsed={collapsed}/>
//       <SideItem icon={<FileText size={18}/>} label="My Resume" active={page==='candidate-resume'} onClick={()=>go('candidate-resume')} collapsed={collapsed}/>
//       <SideItem icon={<Bell size={18}/>} label="Job Alerts" active={page==='candidate-alerts'} onClick={()=>go('candidate-alerts')} collapsed={collapsed}/>
//     </nav>
//   );
// }

// // ── Main Layout ───────────────────────────────────────────────────────────────
// export default function AppLayout({ children }: { children: React.ReactNode }) {
//   const { currentUser, logout, setPage, unreadCount, sidebarOpen, setSidebarOpen } = useApp();
//   const [profileOpen, setProfileOpen] = useState(false);
//   const collapsed = !sidebarOpen;

//   if (!currentUser) return <>{children}</>;

//   const role = currentUser.role;
//   const sidebarWidth = collapsed ? 'w-16' : 'w-60';

//   const roleConfig = {
//     admin: { label: 'Admin Panel', color: 'bg-brand-600', badge: 'ADMIN' },
//     recruiter: { label: 'Recruiter Portal', color: 'bg-emerald-600', badge: 'RECRUITER' },
//     candidate: { label: 'Career Portal', color: 'bg-blue-600', badge: 'CANDIDATE' },
//   }[role];

//   return (
//     <div className="flex h-screen overflow-hidden bg-gray-50">
//       {/* Mobile backdrop */}
//       {sidebarOpen && (
//         <div 
//           className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}
      
//       {/* Sidebar */}
//       <aside className={`
//         ${sidebarWidth} flex flex-col bg-white border-r border-gray-200 flex-shrink-0 transition-all duration-200 overflow-hidden
//         fixed md:relative inset-y-0 left-0 z-50 h-full
//         ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
//       `}>
//         {/* Mobile header with close button */}
//         <div className="flex items-center justify-between border-b border-gray-100 flex-shrink-0 px-4 py-4 md:hidden">
//           <div className="flex items-center gap-3">
//             <div className={`w-9 h-9 ${roleConfig.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm`}>
//               <span className="text-white font-display font-bold text-base">A</span>
//             </div>
//             <div className="min-w-0">
//               <p className="font-display font-bold text-[13px] text-gray-900 truncate">HireFlow ATS</p>
//               <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${roleConfig.color} text-white`}>{roleConfig.badge}</span>
//             </div>
//           </div>
//           <button onClick={() => setSidebarOpen(false)} className="btn-icon"><X size={18}/></button>
//         </div>

//         {/* Desktop Logo */}
//         <div className={`hidden md:flex items-center border-b border-gray-100 flex-shrink-0 ${collapsed ? 'justify-center px-3 py-4' : 'gap-3 px-4 py-4'}`}>
//           <div className={`w-9 h-9 ${roleConfig.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm`}>
//             <span className="text-white font-display font-bold text-base">A</span>
//           </div>
//           {!collapsed && (
//             <div className="min-w-0">
//               <p className="font-display font-bold text-[13px] text-gray-900 truncate">HireFlow ATS</p>
//               <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${roleConfig.color} text-white`}>{roleConfig.badge}</span>
//             </div>
//           )}
//         </div>

//         {/* Nav */}
//         {role === 'admin' && <AdminSidebar collapsed={collapsed}/>}
//         {role === 'recruiter' && <RecruiterSidebar collapsed={collapsed}/>}
//         {role === 'candidate' && <CandidateSidebar collapsed={collapsed}/>}

//         {/* Collapse toggle - hidden on mobile */}
//         <div className="border-t border-gray-100 p-3 hidden md:block">
//           <button onClick={() => setSidebarOpen(!sidebarOpen)} className={`btn-ghost w-full ${collapsed ? 'justify-center px-2' : ''}`}>
//             {collapsed ? <ChevronRight size={16}/> : <><ChevronLeft size={16}/><span className="text-xs">Collapse</span></>}
//           </button>
//         </div>
//       </aside>

//       {/* Main */}
//       <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
//         {/* Topbar */}
//         <header className="bg-white border-b border-gray-200 px-6 h-14 flex items-center justify-between flex-shrink-0 z-30">
//           <div className="flex items-center gap-3">
//             <button onClick={() => setSidebarOpen(!sidebarOpen)} className="btn-icon md:hidden"><Menu size={18}/></button>
//             {/* Global search */}
//             <div className="hidden md:flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 w-64 hover:border-brand-400 transition-colors cursor-pointer">
//               <Search size={14} className="text-gray-400"/>
//               <span className="text-sm text-gray-400">Search candidates, jobs...</span>
//               {/* <kbd className="ml-auto text-xs bg-gray-200 text-gray-500 px-1.5 py-0.5 rounded">⌘K</kbd> */}
//             </div>
//           </div>
//           <div className="flex items-center gap-2">
//             {/* Notifications */}
//             <button onClick={() => setPage('notifications')} className="btn-icon relative">
//               <Bell size={18}/>
//               {unreadCount > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">{unreadCount > 9 ? '9+' : unreadCount}</span>}
//             </button>
//             {/* Profile */}
//             <div className="relative">
//               <button onClick={() => setProfileOpen(!profileOpen)} className="flex items-center gap-2 hover:bg-gray-50 rounded-lg px-2 py-1.5 transition-colors">
//                 <Avatar name={currentUser.name} size="sm"/>
//                 <div className="hidden md:block text-left">
//                   <p className="text-sm font-semibold text-gray-800 leading-none">{currentUser.name.split(' ')[0]}</p>
//                   <p className="text-xs text-gray-400 capitalize">{currentUser.role}</p>
//                 </div>
//                 <ChevronRight size={14} className="text-gray-400 rotate-90"/>
//               </button>
//               {profileOpen && (
//                 <>
//                   <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)}/>
//                   <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-xl z-50 animate-in py-1.5">
//                     <div className="px-4 py-3 border-b border-gray-100">
//                       <p className="font-bold text-sm text-gray-900">{currentUser.name}</p>
//                       <p className="text-xs text-gray-400">{currentUser.email}</p>
//                     </div>
//                     <button onClick={() => { setPage(role === 'recruiter' ? 'recruiter-profile' : role === 'candidate' ? 'candidate-profile' : 'admin-settings'); setProfileOpen(false); }}
//                       className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
//                       <User size={15} className="text-gray-400"/>My Profile
//                     </button>
//                     <button onClick={() => { logout(); setProfileOpen(false); }}
//                       className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50">
//                       <LogOut size={15}/>Sign Out
//                     </button>
//                   </div>
//                 </>
//               )}
//             </div>
//           </div>
//         </header>

//         {/* Page Content */}
//         <main className="flex-1 overflow-y-auto">
//           <div className="p-6 animate-in">
//             {children}
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }
import { useState } from 'react';
import {
  LayoutDashboard, Users, Briefcase, FileText, BarChart2, Settings,
  ChevronRight, Bell, LogOut, User, Search, Menu, X,
  Upload, Building2, ClipboardList, CalendarCheck, PieChart, Receipt,
  FileCheck, PanelLeftClose, PanelLeftOpen
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Avatar } from '../ui';
import type { Page } from '../../types';

// ── Sidebar Item ──────────────────────────────────────────────────────────────
function SideItem({ icon, label, active, onClick, badge, collapsed }: {
  icon: React.ReactNode; label: string; active: boolean; onClick: () => void;
  badge?: number; collapsed?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      title={collapsed ? label : undefined}
      className={`${active ? 'sidebar-item-active' : 'sidebar-item'} ${collapsed ? 'justify-center px-2' : ''} w-full`}
    >
      <span className="flex-shrink-0">{icon}</span>
      {!collapsed && <span className="flex-1 text-left">{label}</span>}
      {!collapsed && badge ? (
        <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full font-bold">
          {badge}
        </span>
      ) : null}
    </button>
  );
}

// ── Admin Sidebar ─────────────────────────────────────────────────────────────
function AdminSidebar({ collapsed }: { collapsed: boolean }) {
  const { page, setPage, unreadCount } = useApp();
  const go = (p: Page) => setPage(p);
  const section = (label: string) =>
    !collapsed
      ? <p className="sidebar-section">{label}</p>
      : <div className="border-t border-gray-100 my-2 mx-2" />;

  return (
    <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
      <SideItem icon={<LayoutDashboard size={18} />} label="Dashboard" active={page === 'admin-dashboard'} onClick={() => go('admin-dashboard')} collapsed={collapsed} />
      {section('Recruitment')}
      <SideItem icon={<Users size={18} />} label="Candidates" active={page === 'admin-candidates'} onClick={() => go('admin-candidates')} collapsed={collapsed} />
      <SideItem icon={<User size={18} />} label="Recruiters" active={page === 'admin-recruiters'} onClick={() => go('admin-recruiters')} collapsed={collapsed} />
      <SideItem icon={<Building2 size={18} />} label="Companies" active={page === 'admin-companies'} onClick={() => go('admin-companies')} collapsed={collapsed} />
      <SideItem icon={<Briefcase size={18} />} label="Job Postings" active={page === 'admin-jobs'} onClick={() => go('admin-jobs')} collapsed={collapsed} />
      <SideItem icon={<Upload size={18} />} label="Bulk Upload" active={page === 'admin-bulk-upload'} onClick={() => go('admin-bulk-upload')} collapsed={collapsed} />
      {section('Analytics')}
      <SideItem icon={<BarChart2 size={18} />} label="Analytics" active={page === 'admin-analytics'} onClick={() => go('admin-analytics')} collapsed={collapsed} />
      {section('Billing')}
      <SideItem icon={<FileCheck size={18} />} label="Quotations" active={page === 'admin-quotations'} onClick={() => go('admin-quotations')} collapsed={collapsed} />
      <SideItem icon={<Receipt size={18} />} label="Invoices" active={page === 'admin-invoices'} onClick={() => go('admin-invoices')} collapsed={collapsed} />
      {section('System')}
      <SideItem icon={<Bell size={18} />} label="Notifications" active={page === 'notifications'} onClick={() => go('notifications')} badge={unreadCount || undefined} collapsed={collapsed} />
      <SideItem icon={<Settings size={18} />} label="Settings" active={page === 'admin-settings'} onClick={() => go('admin-settings')} collapsed={collapsed} />
    </nav>
  );
}

// ── Recruiter Sidebar ─────────────────────────────────────────────────────────
function RecruiterSidebar({ collapsed }: { collapsed: boolean }) {
  const { page, setPage, applications } = useApp();
  const go = (p: Page) => setPage(p);
  const newApps = applications.filter(a => a.status === 'applied').length;
  const section = (label: string) =>
    !collapsed
      ? <p className="sidebar-section">{label}</p>
      : <div className="border-t border-gray-100 my-2 mx-2" />;

  return (
    <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
      <SideItem icon={<LayoutDashboard size={18} />} label="Dashboard" active={page === 'recruiter-dashboard'} onClick={() => go('recruiter-dashboard')} collapsed={collapsed} />
      {section('Jobs')}
      <SideItem icon={<Briefcase size={18} />} label="My Jobs" active={page === 'recruiter-jobs'} onClick={() => go('recruiter-jobs')} collapsed={collapsed} />
      <SideItem icon={<ClipboardList size={18} />} label="Applications" active={page === 'recruiter-applications'} onClick={() => go('recruiter-applications')} badge={newApps || undefined} collapsed={collapsed} />
      <SideItem icon={<PieChart size={18} />} label="Pipeline" active={page === 'recruiter-pipeline'} onClick={() => go('recruiter-pipeline')} collapsed={collapsed} />
      {section('Candidates')}
      <SideItem icon={<Users size={18} />} label="Candidate Search" active={page === 'recruiter-candidates'} onClick={() => go('recruiter-candidates')} collapsed={collapsed} />
      <SideItem icon={<CalendarCheck size={18} />} label="Interviews" active={page === 'recruiter-interviews'} onClick={() => go('recruiter-interviews')} collapsed={collapsed} />
      {section('Insights')}
      <SideItem icon={<BarChart2 size={18} />} label="Analytics" active={page === 'recruiter-analytics'} onClick={() => go('recruiter-analytics')} collapsed={collapsed} />
      <SideItem icon={<Settings size={18} />} label="My Profile" active={page === 'recruiter-profile'} onClick={() => go('recruiter-profile')} collapsed={collapsed} />
    </nav>
  );
}

// ── Candidate Sidebar ─────────────────────────────────────────────────────────
function CandidateSidebar({ collapsed }: { collapsed: boolean }) {
  const { page, setPage, applications } = useApp();
  const go = (p: Page) => setPage(p);
  const section = (label: string) =>
    !collapsed
      ? <p className="sidebar-section">{label}</p>
      : <div className="border-t border-gray-100 my-2 mx-2" />;
    
  return (
    <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
      <SideItem icon={<LayoutDashboard size={18} />} label="Dashboard" active={page === 'candidate-dashboard'} onClick={() => go('candidate-dashboard')} collapsed={collapsed} />
      {section('Career')}
      <SideItem icon={<Briefcase size={18} />} label="Browse Jobs" active={page === 'candidate-jobs'} onClick={() => go('candidate-jobs')} collapsed={collapsed} />
      <SideItem icon={<ClipboardList size={18} />} label="My Applications" active={page === 'candidate-applications'} onClick={() => go('candidate-applications')} badge={applications.filter(a => a.status !== 'rejected' && a.status !== 'withdrawn').length || undefined} collapsed={collapsed} />
      {section('Profile')}
      <SideItem icon={<User size={18} />} label="My Profile" active={page === 'candidate-profile'} onClick={() => go('candidate-profile')} collapsed={collapsed} />
      <SideItem icon={<FileText size={18} />} label="My Resume" active={page === 'candidate-resume'} onClick={() => go('candidate-resume')} collapsed={collapsed} />
      <SideItem icon={<Bell size={18} />} label="Job Alerts" active={page === 'candidate-alerts'} onClick={() => go('candidate-alerts')} collapsed={collapsed} />
    </nav>
  );
}

// ── Main Layout ───────────────────────────────────────────────────────────────
export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout, setPage, unreadCount, sidebarOpen, setSidebarOpen } = useApp();
  const [profileOpen, setProfileOpen] = useState(false);
  const collapsed = !sidebarOpen;

  if (!currentUser) return <>{children}</>;

  const role = currentUser.role;
  const sidebarWidth = collapsed ? 'w-16' : 'w-60';

  const roleConfig = {
    admin: { label: 'Admin Panel', color: 'bg-brand-600', badge: 'ADMIN' },
    recruiter: { label: 'Recruiter Portal', color: 'bg-emerald-600', badge: 'RECRUITER' },
    candidate: { label: 'Career Portal', color: 'bg-blue-600', badge: 'CANDIDATE' },
  }[role];

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        ${sidebarWidth} flex flex-col bg-white border-r border-gray-200 flex-shrink-0 transition-all duration-200 overflow-hidden
        fixed md:relative inset-y-0 left-0 z-50 h-full
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>

        {/* ── Mobile Header (with close X) ───────────────────────── */}
        <div className="flex items-center justify-between border-b border-gray-100 flex-shrink-0 px-4 py-4 md:hidden">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 ${roleConfig.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm`}>
              <span className="text-white font-display font-bold text-base">A</span>
            </div>
            <div className="min-w-0">
              <p className="font-display font-bold text-[13px] text-gray-900 truncate">HireFlow ATS</p>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${roleConfig.color} text-white`}>
                {roleConfig.badge}
              </span>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="btn-icon">
            <X size={18} />
          </button>
        </div>

        {/* ── Desktop Logo Header ────────────────────────────────── */}
        <div className={`
          hidden md:flex items-center border-b border-gray-100 flex-shrink-0
          ${collapsed ? 'justify-center px-3 py-[11px]' : 'px-3 py-[11px]'}
        `}>
          {/* Logo icon — always visible */}
          <div className={`
            w-9 h-9 ${roleConfig.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm
            ${!collapsed ? 'mr-2.5' : ''}
          `}>
            <span className="text-white font-display font-bold text-base">M</span>
          </div>

          {/* Brand name + badge — visible only when expanded */}
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="font-display font-bold text-[13px] text-gray-900 truncate leading-tight">
                Manyam
              </p>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${roleConfig.color} text-white leading-none inline-block mt-0.5`}>
                {roleConfig.badge}
              </span>
            </div>
          )}

          {/* ── Collapse Toggle Button (right of logo name) ─────── */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={`
              flex-shrink-0 flex items-center justify-center
              w-7 h-7 rounded-md
              text-gray-400 hover:text-gray-700 hover:bg-gray-100
              transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500
              ${collapsed ? 'mt-0' : 'ml-1'}
            `}
          >
            {collapsed
              ? <PanelLeftOpen size={15} strokeWidth={2} />
              : <PanelLeftClose size={15} strokeWidth={2} />
            }
          </button>
        </div>

        {/* Nav */}
        {role === 'admin' && <AdminSidebar collapsed={collapsed} />}
        {role === 'recruiter' && <RecruiterSidebar collapsed={collapsed} />}
        {role === 'candidate' && <CandidateSidebar collapsed={collapsed} />}

        {/* Bottom padding spacer — bottom collapse bar removed; toggle is in header now */}
        <div className="h-2 flex-shrink-0" />
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-gray-200 px-6 h-14 flex items-center justify-between flex-shrink-0 z-30">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="btn-icon md:hidden">
              <Menu size={18} />
            </button>
            {/* Global search */}
            <div className="hidden md:flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 w-64 hover:border-brand-400 transition-colors cursor-pointer">
              <Search size={14} className="text-gray-400" />
              <span className="text-sm text-gray-400">Search candidates, jobs...</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Notifications */}
            <button onClick={() => setPage('notifications')} className="btn-icon relative">
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {/* Profile dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 hover:bg-gray-50 rounded-lg px-2 py-1.5 transition-colors"
              >
                <Avatar name={currentUser.name} size="sm" />
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold text-gray-800 leading-none">{currentUser.name.split(' ')[0]}</p>
                  <p className="text-xs text-gray-400 capitalize">{currentUser.role}</p>
                </div>
                <ChevronRight size={14} className="text-gray-400 rotate-90" />
              </button>

              {profileOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-xl z-50 animate-in py-1.5">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="font-bold text-sm text-gray-900">{currentUser.name}</p>
                      <p className="text-xs text-gray-400">{currentUser.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setPage(role === 'recruiter' ? 'recruiter-profile' : role === 'candidate' ? 'candidate-profile' : 'admin-settings');
                        setProfileOpen(false);
                      }}
                      className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <User size={15} className="text-gray-400" /> My Profile
                    </button>
                    <button
                      onClick={() => { logout(); setProfileOpen(false); }}
                      className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={15} /> Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 animate-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
