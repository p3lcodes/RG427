import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { 
  LayoutDashboard, 
  Calendar, 
  CheckSquare, 
  MapPin, 
  FileText, 
  Car, 
  Settings,
  LogOut,
  X,
  User,
  Image
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import campaignLogo from '@/assets/campaign-logo.png';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['candidate', 'secretary', 'field_officer', 'volunteer', 'admin'] },
  { name: 'Calendar', href: '/calendar', icon: Calendar, roles: ['candidate', 'secretary', 'field_officer', 'admin'] },
  { name: 'Tasks', href: '/tasks', icon: CheckSquare, roles: ['candidate', 'secretary', 'field_officer', 'volunteer', 'admin'] },
  { name: 'Ward Engagement', href: '/wards', icon: MapPin, roles: ['candidate', 'secretary', 'field_officer', 'admin'] },
  { name: 'Notes', href: '/notes', icon: FileText, roles: ['candidate', 'secretary', 'field_officer'] },
  { name: 'Travel', href: '/travel', icon: Car, roles: ['candidate', 'secretary', 'admin'] },
  { name: 'Media Library', href: '/media', icon: Image, roles: ['candidate', 'secretary', 'field_officer'] },
  { name: 'About', href: '/about', icon: User, roles: ['candidate', 'secretary', 'field_officer', 'volunteer', 'admin'] },
  { name: 'Settings', href: '/settings', icon: Settings, roles: ['candidate', 'secretary', 'field_officer', 'volunteer', 'admin'] },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { user, logout } = useAuth();
  const location = useLocation();

  const filteredNav = navigation.filter(item => 
    user && item.roles.includes(user.role)
  );

  const getRoleName = (role: string) => {
    const names: Record<string, string> = {
      candidate: 'Candidate',
      secretary: 'Secretary',
      field_officer: 'Field Officer',
      volunteer: 'Volunteer',
      admin: 'Administrator',
    };
    return names[role] || role;
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 transform transition-transform duration-300 ease-out",
        "lg:translate-x-0 lg:left-4 lg:top-4 lg:bottom-4 lg:rounded-2xl",
        "bg-sidebar lg:floating-shadow-lg",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full lg:rounded-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-sidebar-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sidebar-accent/50 flex items-center justify-center overflow-hidden">
                <img 
                  src={campaignLogo} 
                  alt="Campaign Logo" 
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div>
                <h1 className="text-sidebar-foreground font-bold text-sm">Dido Raso</h1>
                <p className="text-sidebar-foreground/50 text-xs">Campaign Operations</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="lg:hidden text-sidebar-foreground hover:bg-sidebar-accent press-effect"
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto no-scrollbar">
            {filteredNav.map((item, index) => {
              const isActive = location.pathname === item.href;
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 press-effect",
                    isActive 
                      ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg" 
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  )}
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <item.icon className={cn(
                    "h-5 w-5 transition-transform duration-200",
                    isActive && "scale-110"
                  )} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-sidebar-border">
            <div className="flex items-center gap-3 mb-3 p-2 rounded-xl bg-sidebar-accent/30">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sidebar-primary to-sidebar-primary/70 flex items-center justify-center">
                <span className="text-sidebar-primary-foreground font-bold text-sm">
                  {user?.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sidebar-foreground text-sm font-semibold truncate">{user?.name}</p>
                <p className="text-sidebar-foreground/50 text-xs">{user && getRoleName(user.role)}</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              className="w-full justify-start text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent press-effect rounded-xl"
              onClick={logout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sign out
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}