import React from 'react';
import { MapPin, Clock, Users } from 'lucide-react';
import { Event } from '@/types';
import { cn } from '@/lib/utils';

interface EventCardProps {
  event: Event;
  compact?: boolean;
}

const eventTypeStyles: Record<string, string> = {
  rally: 'bg-primary text-primary-foreground',
  meeting: 'bg-accent text-accent-foreground',
  travel: 'bg-muted text-muted-foreground',
  other: 'bg-muted text-muted-foreground',
};

export function EventCard({ event, compact = false }: EventCardProps) {
  return (
    <div className={cn(
      "bg-card rounded-lg border border-border p-4 shadow-card hover:shadow-card-hover transition-shadow",
      compact && "p-3"
    )}>
      <div className="flex items-start gap-3">
        <div className={cn(
          "px-2 py-1 rounded text-xs font-medium capitalize shrink-0",
          eventTypeStyles[event.type]
        )}>
          {event.type}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={cn(
            "font-medium text-foreground truncate",
            compact ? "text-sm" : "text-base"
          )}>
            {event.title}
          </h3>
          <div className="mt-2 space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4 shrink-0" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0" />
              <span className="truncate">{event.location}</span>
            </div>
            {event.ward && !compact && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4 shrink-0" />
                <span>{event.ward}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
