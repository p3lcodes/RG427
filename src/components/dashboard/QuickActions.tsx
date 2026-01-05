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

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {actions.map((action, index) => (
        <button
          key={action.name}
          onClick={() => navigate(action.href)}
          className={cn(
            "glass-card rounded-2xl p-4 text-left group press-effect",
            "hover:shadow-lg transition-all duration-300"
          )}
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className={cn(
            "w-11 h-11 rounded-xl bg-gradient-to-br flex items-center justify-center mb-3",
            "group-hover:scale-110 transition-transform duration-300",
            action.gradient
          )}>
            <action.icon className="h-5 w-5 text-foreground" />
          </div>
          <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
            {action.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{action.description}</p>
        </button>
      ))}
    </div>
  );
}