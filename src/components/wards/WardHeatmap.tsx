import React from 'react';
import { Ward } from '@/types';
import { cn } from '@/lib/utils';

interface WardHeatmapProps {
  wards: Ward[];
  onWardClick?: (ward: Ward) => void;
}

const engagementConfig = {
  high: { 
    bg: 'bg-status-high hover:bg-status-high/90',
    text: 'text-white',
    ring: 'ring-status-high/30'
  },
  medium: { 
    bg: 'bg-status-medium hover:bg-status-medium/90',
    text: 'text-foreground',
    ring: 'ring-status-medium/30'
  },
  low: { 
    bg: 'bg-status-low hover:bg-status-low/90',
    text: 'text-white',
    ring: 'ring-status-low/30'
  },
};

export function WardHeatmap({ wards, onWardClick }: WardHeatmapProps) {
  return (
    <div className="glass-card rounded-2xl p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-foreground">Ward Engagement Map</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Tap a ward for details</p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-status-high" />
            <span className="text-muted-foreground">High</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-status-medium" />
            <span className="text-muted-foreground">Medium</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-status-low" />
            <span className="text-muted-foreground">Low</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
        {wards.map((ward, index) => {
          const config = engagementConfig[ward.engagement];
          return (
            <button
              key={ward.id}
              onClick={() => onWardClick?.(ward)}
              className={cn(
                "p-3 rounded-xl transition-all duration-200 press-effect",
                "hover:ring-2 hover:scale-[1.02]",
                config.bg, config.text, config.ring
              )}
              style={{ animationDelay: `${index * 30}ms` }}
            >
              <p className="font-semibold text-sm truncate">{ward.name}</p>
              <p className="text-xs opacity-80 mt-0.5">{ward.eventsHeld} events</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}