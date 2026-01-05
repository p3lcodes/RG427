import React from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { Breadcrumb } from './Breadcrumb';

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
  const { user } = useAuth();
  const title = pageTitles[location.pathname] || 'Dashboard';

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="flex items-center justify-between h-16 px-4 md:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            className="lg:hidden press-effect"
            onClick={onMenuClick}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-lg font-bold text-foreground">{title}</h1>
            {location.pathname === '/dashboard' && user && (
              <p className="text-sm text-muted-foreground hidden sm:block">
                {getGreeting()}, {user.name.split(' ')[0]}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative press-effect group">
            <Bell className="h-5 w-5 group-hover:animate-bounce-soft" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-status-low rounded-full animate-pulse-soft" />
          </Button>
        </div>
      </div>
      
      {/* Breadcrumb for non-dashboard pages */}
      {location.pathname !== '/dashboard' && (
        <div className="px-4 md:px-6 lg:px-8 pb-3">
          <Breadcrumb />
        </div>
      )}
    </header>
  );
}