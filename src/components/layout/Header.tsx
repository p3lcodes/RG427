// Removed duplicate import
import campaignLogo from '../../../album/logo.jpg';
import React from 'react';
import { useLocation } from 'react-router-dom';
import { Breadcrumb } from './Breadcrumb';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { Menu } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
// Removed duplicate import

interface HeaderProps {
  onMenuClick: () => void;
}

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/calendar': 'Calendar & Events',
  '/tasks': 'Task Manager',
  '/wards': 'Ward Engagement',
  '/notes': 'Quick Notes',
  '/travel': 'Travel & Logistics',
  '/settings': 'Settings',
  '/about': 'About Candidate',
  '/media': 'Media Library',
};

export function Header({ onMenuClick }: HeaderProps) {
  const location = useLocation();
  const { user, logout, login } = useAuth();
  const title = pageTitles[location.pathname] || 'Dashboard';
  const demoUsers = [
    { name: 'Dido Raso', role: 'candidate', email: 'candidate@campaign.org' },
    { name: 'Sarah Wanjiku', role: 'secretary', email: 'secretary@campaign.org' },
    { name: 'James Ochieng', role: 'field_officer', email: 'field@campaign.org' },
    { name: 'Mary Njeri', role: 'volunteer', email: 'volunteer@campaign.org' },
    { name: 'Admin User', role: 'admin', email: 'admin@campaign.org' },
  ];
  const [switching, setSwitching] = React.useState(false);
  const handleSwitchUser = async (email: string, role: string) => {
    setSwitching(true);
    await login(email, '', role);
    setSwitching(false);
  };
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };
  // Header removed as per request: no top bar, logo, or page title. Only keep breadcrumb for non-dashboard pages.
  return (
    <>
      {location.pathname !== '/dashboard' && (
        <div className="px-4 md:px-6 lg:px-8 pb-3">
          <Breadcrumb />
        </div>
      )}
    </>
  );
}