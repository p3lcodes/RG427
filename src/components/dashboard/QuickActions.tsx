import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, CheckSquare, MapPin, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuickAction {
  name: string;
  icon: React.ElementType;
  href: string;
  description: string;
  gradient: string;
}

const actions: QuickAction[] = [
  { 
    name: 'Add Event', 
    icon: Calendar, 
    href: '/calendar', 
    description: 'Schedule rally or meeting',
    gradient: 'from-blue-500/20 to-blue-600/10'
  },
  { 
    name: 'New Task', 
    icon: CheckSquare, 
    href: '/tasks', 
    description: 'Assign work to team',
    gradient: 'from-green-500/20 to-green-600/10'
  },
  { 
    name: 'Ward Info', 
    icon: MapPin, 
    href: '/wards', 
    description: 'View engagement data',
    gradient: 'from-amber-500/20 to-amber-600/10'
  },
  { 
    name: 'Quick Note', 
    icon: FileText, 
    href: '/notes', 
    description: 'Capture observation',
    gradient: 'from-purple-500/20 to-purple-600/10'
  },
];

export function QuickActions() {
  const navigate = useNavigate();
  // Dark mode switcher logic (same as App)
  const [darkMode, setDarkMode] = React.useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });
  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="relative">
      <button
        aria-label="Toggle dark mode"
        onClick={() => setDarkMode((v) => !v)}
        className="absolute right-0 -top-10 md:top-0 md:right-0 z-10 rounded-full shadow bg-card/80 dark:bg-card/80 border border-border p-2 hover:bg-accent/80 transition-colors duration-300"
        style={{ backdropFilter: 'blur(8px)' }}
      >
        {darkMode ? (
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        ) : (
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2"/><path d="M12 1v2m0 18v2m11-11h-2M3 12H1m16.95 6.95l-1.41-1.41M6.34 6.34L4.93 4.93m12.02 0l-1.41 1.41M6.34 17.66l-1.41 1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
        )}
      </button>
      <div className="grid grid-cols-4 gap-2 justify-items-center">
        {actions.map((action, index) => (
          <button
            key={action.name}
            onClick={() => navigate(action.href)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 p-0 bg-transparent border-none focus:outline-none group press-effect"
            )}
            style={{ animationDelay: `${index * 50}ms` }}
            tabIndex={0}
          >
            <div className={cn(
              "w-9 h-9 rounded-full flex items-center justify-center mb-0.5",
              "bg-gradient-to-br",
              action.gradient,
              "group-hover:scale-110 transition-transform duration-300"
            )}>
              <action.icon className="h-5 w-5 text-foreground" />
            </div>
            <span className="text-xs font-medium text-foreground group-hover:text-primary transition-colors leading-tight text-center">
              {action.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}