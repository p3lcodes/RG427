import React from 'react';
import { MapPin, Clock, Users } from 'lucide-react';
import { Event } from '@/types';
import { cn } from '@/lib/utils';

interface EventCardProps {
  event: Event;
  compact?: boolean;
}

const eventTypeConfig: Record<string, { bg: string; text: string; dot: string }> = {
  rally: { 
    bg: 'bg-primary/10', 
    text: 'text-primary',
    dot: 'bg-primary'
  },
  meeting: { 
    bg: 'bg-secondary/10', 
    text: 'text-secondary-foreground',
    dot: 'bg-secondary'
  },
  travel: { 
    bg: 'bg-muted', 
    text: 'text-muted-foreground',
    dot: 'bg-muted-foreground'
  },
  other: { 
    bg: 'bg-muted', 
    text: 'text-muted-foreground',
    dot: 'bg-muted-foreground'
  },
};

export function EventCard({ event, compact = false }: EventCardProps) {
  const config = eventTypeConfig[event.type] || eventTypeConfig.other;

  return (
    <div className={cn(
      "glass-card rounded-2xl p-4 hover-lift transition-all duration-300 group",
      compact && "p-3"
    )}>
      <div className="flex items-start gap-3">
        {/* Type indicator */}
        <div className="flex flex-col items-center gap-1">
          <div className={cn("w-2.5 h-2.5 rounded-full", config.dot)} />
          <div className="w-px h-full bg-border flex-1 min-h-[20px]" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={cn(
              "px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide",
              config.bg, config.text
            )}>
              {event.type}
            </span>
          </div>
          
          <h3 className={cn(
            "font-semibold text-foreground group-hover:text-primary transition-colors",
            compact ? "text-sm" : "text-base"
          )}>
            {event.title}
          </h3>
          
          <div className="mt-2 space-y-1.5">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-3.5 w-3.5 shrink-0" />
              <span className="font-medium">{event.time}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{event.location}</span>
            </div>
            {event.ward && !compact && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-3.5 w-3.5 shrink-0" />
                <span>{event.ward}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}