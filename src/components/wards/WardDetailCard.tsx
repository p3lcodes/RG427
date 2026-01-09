import React from 'react';
import { Ward } from '@/types';
import { Calendar, Users, TrendingUp, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface WardDetailCardProps {
  ward: Ward;
  onClose: () => void;
}

const engagementBadge = {
  high: 'bg-status-high text-white',
  medium: 'bg-status-medium text-foreground',
  low: 'bg-status-low text-white',
};

export function WardDetailCard({ ward, onClose }: WardDetailCardProps) {
  return (
    <div className="bg-card rounded-lg border border-border p-5 shadow-card-hover animate-slide-up">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{ward.name}</h3>
          <p className="text-sm text-muted-foreground">{ward.county} County</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center p-3 bg-muted rounded-lg">
          <Calendar className="h-5 w-5 mx-auto text-primary mb-1" />
          <p className="text-lg font-semibold text-foreground">{ward.eventsHeld}</p>
          <p className="text-xs text-muted-foreground">Events</p>
        </div>
        <div className="text-center p-3 bg-muted rounded-lg">
          <Users className="h-5 w-5 mx-auto text-primary mb-1" />
          <p className="text-lg font-semibold text-foreground">{ward.estimatedAttendance.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">Attendance</p>
        </div>
        <div className="text-center p-3 bg-muted rounded-lg">
          <TrendingUp className="h-5 w-5 mx-auto text-primary mb-1" />
          <span className={cn(
            "inline-block px-2 py-0.5 rounded text-xs font-medium capitalize",
            engagementBadge[ward.engagement]
          )}>
            {ward.engagement}
          </span>
          <p className="text-xs text-muted-foreground mt-1">Engagement</p>
        </div>
      </div>

      {ward.lastVisit && (
        <p className="text-sm text-muted-foreground mb-2">
          Last visited: {new Date(ward.lastVisit).toLocaleDateString()}
        </p>
      )}

      {ward.notes && (
        <div className="bg-accent/50 rounded-lg p-3 mt-3">
          <p className="text-sm text-foreground">{ward.notes}</p>
        </div>
      )}
    </div>
  );
}
