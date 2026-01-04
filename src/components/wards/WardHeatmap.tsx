import React from 'react';
import { Ward } from '@/types';
import { cn } from '@/lib/utils';

interface WardHeatmapProps {
  wards: Ward[];
  onWardClick?: (ward: Ward) => void;
}

const engagementColors = {
  high: 'bg-status-high hover:bg-status-high/90',
  medium: 'bg-status-medium hover:bg-status-medium/90',
  low: 'bg-status-low hover:bg-status-low/90',
};

const engagementText = {
  high: 'text-white',
  medium: 'text-foreground',
  low: 'text-white',
};

export function WardHeatmap({ wards, onWardClick }: WardHeatmapProps) {
  return (
    <div className="bg-card rounded-lg border border-border p-4 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Ward Engagement Map</h3>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-status-high" />
            <span className="text-muted-foreground">High</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-status-medium" />
            <span className="text-muted-foreground">Medium</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-status-low" />
            <span className="text-muted-foreground">Low</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {wards.map((ward) => (
          <button
            key={ward.id}
            onClick={() => onWardClick?.(ward)}
            className={cn(
              "p-3 rounded-lg transition-all cursor-pointer",
              engagementColors[ward.engagement],
              engagementText[ward.engagement]
            )}
          >
            <p className="font-medium text-sm truncate">{ward.name}</p>
            <p className="text-xs opacity-80 mt-0.5">{ward.eventsHeld} events</p>
          </button>
        ))}
      </div>
    </div>
  );
}
