import React from 'react';
import { Calendar, Flag, User } from 'lucide-react';
import { Task } from '@/types';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';

interface TaskCardProps {
  task: Task;
  onStatusChange?: (taskId: string, status: Task['status']) => void;
}

const priorityStyles: Record<string, string> = {
  high: 'text-destructive',
  medium: 'text-secondary',
  low: 'text-muted-foreground',
};

const statusStyles: Record<string, string> = {
  pending: 'bg-muted text-muted-foreground',
  in_progress: 'bg-secondary/20 text-secondary-foreground',
  done: 'bg-status-high/10 text-status-high',
};

export function TaskCard({ task, onStatusChange }: TaskCardProps) {
  const handleCheck = () => {
    if (onStatusChange) {
      const newStatus = task.status === 'done' ? 'pending' : 'done';
      onStatusChange(task.id, newStatus);
    }
  };

  return (
    <div className={cn(
      "bg-card rounded-lg border border-border p-4 shadow-card hover:shadow-card-hover transition-shadow",
      task.status === 'done' && "opacity-60"
    )}>
      <div className="flex items-start gap-3">
        <Checkbox 
          checked={task.status === 'done'}
          onCheckedChange={handleCheck}
          className="mt-0.5"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={cn(
              "font-medium text-foreground truncate flex-1",
              task.status === 'done' && "line-through"
            )}>
              {task.title}
            </h3>
            <Flag className={cn("h-4 w-4 shrink-0", priorityStyles[task.priority])} />
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
            {task.description}
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              <span>{new Date(task.deadline).toLocaleDateString()}</span>
            </div>
            {task.ward && (
              <span className="truncate">{task.ward}</span>
            )}
          </div>
          <div className="mt-2">
            <span className={cn(
              "px-2 py-0.5 rounded text-xs font-medium capitalize",
              statusStyles[task.status]
            )}>
              {task.status.replace('_', ' ')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
