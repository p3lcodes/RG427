import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { Ward } from '@/types';
import { cn } from '@/lib/utils';

interface WardEngagementChartProps {
  wards: Ward[];
  className?: string;
}

const engagementColors = {
  high: 'hsl(152, 76%, 40%)',
  medium: 'hsl(38, 92%, 50%)',
  low: 'hsl(0, 84%, 60%)',
};

export function WardEngagementChart({ wards, className }: WardEngagementChartProps) {
  const chartData = wards
    .sort((a, b) => b.eventsHeld - a.eventsHeld)
    .slice(0, 6)
    .map(ward => ({
      name: ward.name.length > 10 ? ward.name.slice(0, 10) + '...' : ward.name,
      fullName: ward.name,
      events: ward.eventsHeld,
      attendance: ward.estimatedAttendance,
      engagement: ward.engagement,
    }));

  return (
    <div className={cn("glass-card rounded-2xl p-4", className)}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-foreground">Ward Engagement</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Events by ward (top 6)</p>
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
      
      <div className="h-[200px] -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
            />
            <Tooltip 
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="glass-card rounded-lg p-3 shadow-lg">
                      <p className="font-semibold text-sm text-foreground">{data.fullName}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {data.events} events • {data.attendance.toLocaleString()} attendees
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar 
              dataKey="events" 
              radius={[6, 6, 0, 0]}
              maxBarSize={40}
            >
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={engagementColors[entry.engagement as keyof typeof engagementColors]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}