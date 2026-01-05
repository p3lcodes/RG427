import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAnimatedCounter, formatAnimatedNumber } from '@/hooks/useAnimatedCounter';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
  delay?: number;
}

export function StatCard({ title, value, subtitle, icon: Icon, trend, className, delay = 0 }: StatCardProps) {
  // Parse numeric value for animation
  const numericValue = typeof value === 'number' 
    ? value 
    : parseInt(value.toString().replace(/[^0-9]/g, '')) || 0;
  
  const animatedValue = useAnimatedCounter(numericValue, { duration: 1200, delay: delay * 100 });
  
  // Format the display value
  const displayValue = typeof value === 'string' && value.includes('/') 
    ? value.replace(/^\d+/, formatAnimatedNumber(animatedValue))
    : formatAnimatedNumber(animatedValue);

  return (
    <div 
      className={cn(
        "glass-card rounded-2xl p-4 hover-lift transition-all duration-300 group",
        className
      )}
      style={{ animationDelay: `${delay * 100}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{title}</p>
          <p className="text-2xl font-bold text-foreground mt-1.5 animate-count-up font-display">
            {displayValue}
          </p>
          {subtitle && (
            <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
          )}
          {trend && (
            <div className={cn(
              "inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-full text-xs font-medium",
              trend.isPositive 
                ? "bg-status-high/10 text-status-high" 
                : "bg-status-low/10 text-status-low"
            )}>
              <span className={trend.isPositive ? "text-status-high" : "text-status-low"}>
                {trend.isPositive ? '↑' : '↓'}
              </span>
              {trend.value}%
            </div>
          )}
        </div>
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          <Icon className="h-5 w-5 text-primary" />
        </div>
      </div>
    </div>
  );
}