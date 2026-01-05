import React from 'react';
import { Calendar, Flag, CheckCircle2 } from 'lucide-react';
import { Task } from '@/types';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';

interface TaskCardProps {
  task: Task;
  onStatusChange?: (taskId: string, status: Task['status']) => void;
}

const priorityConfig: Record<string, { color: string; bg: string }> = {
  high: { color: 'text-status-low', bg: 'bg-status-low/10' },
  medium: { color: 'text-status-medium', bg: 'bg-status-medium/10' },
  low: { color: 'text-muted-foreground', bg: 'bg-muted' },
};

const statusConfig: Record<string, { bg: string; text: string }> = {
  pending: { bg: 'bg-muted', text: 'text-muted-foreground' },
  in_progress: { bg: 'bg-secondary/20', text: 'text-secondary-foreground' },
  done: { bg: 'bg-status-high/10', text: 'text-status-high' },
};

export function TaskCard({ task, onStatusChange }: TaskCardProps) {
  const handleCheck = () => {
    if (onStatusChange) {
      const newStatus = task.status === 'done' ? 'pending' : 'done';
      onStatusChange(task.id, newStatus);
    }
  };

  const priority = priorityConfig[task.priority] || priorityConfig.low;
  const status = statusConfig[task.status] || statusConfig.pending;

  return (
    <div className={cn(
      "glass-card rounded-2xl p-4 hover-lift transition-all duration-300 group",
      task.status === 'done' && "opacity-60"
    )}>
      <div className="flex items-start gap-3">
        <div className="pt-0.5">
          <Checkbox 
            checked={task.status === 'done'}
            onCheckedChange={handleCheck}
            className="h-5 w-5 rounded-full border-2 data-[state=checked]:bg-status-high data-[state=checked]:border-status-high"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={cn(
              "font-semibold text-foreground flex-1 truncate group-hover:text-primary transition-colors",
              task.status === 'done' && "line-through opacity-70"
            )}>
              {task.title}
            </h3>
            <div className={cn("p-1 rounded-lg", priority.bg)}>
              <Flag className={cn("h-3.5 w-3.5", priority.color)} />
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {task.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                <span>{new Date(task.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              </div>
              {task.ward && (
                <span className="truncate max-w-[100px]">{task.ward}</span>
              )}
            </div>
            
            <span className={cn(
              "px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide",
              status.bg, status.text
            )}>
              {task.status === 'in_progress' ? 'In Progress' : task.status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}