import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, CheckSquare, MapPin, FileText, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface QuickAction {
  name: string;
  icon: React.ElementType;
  href: string;
  description: string;
}

const actions: QuickAction[] = [
  { name: 'Add Event', icon: Calendar, href: '/calendar', description: 'Schedule rally or meeting' },
  { name: 'New Task', icon: CheckSquare, href: '/tasks', description: 'Assign work to team' },
  { name: 'Ward Info', icon: MapPin, href: '/wards', description: 'View engagement data' },
  { name: 'Quick Note', icon: FileText, href: '/notes', description: 'Capture observation' },
];

export function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {actions.map((action) => (
        <button
          key={action.name}
          onClick={() => navigate(action.href)}
          className="bg-card rounded-lg border border-border p-4 shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all text-left group"
        >
          <div className="w-10 h-10 rounded-lg bg-accent group-hover:bg-primary/10 flex items-center justify-center mb-3 transition-colors">
            <action.icon className="h-5 w-5 text-primary" />
          </div>
          <h3 className="font-medium text-sm text-foreground">{action.name}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{action.description}</p>
        </button>
      ))}
    </div>
  );
}
