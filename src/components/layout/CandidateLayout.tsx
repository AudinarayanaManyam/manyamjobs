import { useState } from 'react';
import { Bell, LogOut, User, Menu, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Avatar } from '../ui';
import type { Page } from '../../types';

export default function CandidateLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout, setPage, unreadCount } = useApp();
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!currentUser) return <>{children}</>;

  const candidatePages: { id: Page; label: string }[] = [
    { id: 'candidate-dashboard', label: 'My Naukri' },
    { id: 'candidate-jobs', label: 'Jobs For You' },
    { id: 'candidate-applications', label: 'Applied Jobs' },
    { id: 'candidate-profile', label: 'Profile' },
    { id: 'candidate-resume', label: 'Resume' },
    { id: 'candidate-alerts', label: 'Job Alerts' },
  ];

  return (
    <div className="min-h-screen bg-[#f2f2f2]">
      {/* Page Content */}
      <main className="min-h-screen">
        {children}
      </main>
    </div>
  );
}
