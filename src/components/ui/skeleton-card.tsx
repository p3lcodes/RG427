import { cn } from '@/lib/utils';

interface SkeletonCardProps {
  className?: string;
  variant?: 'stat' | 'event' | 'task' | 'default';
}

export function SkeletonCard({ className, variant = 'default' }: SkeletonCardProps) {
  if (variant === 'stat') {
    return (
      <div className={cn("glass-card rounded-2xl p-4", className)}>
        <div className="flex items-start justify-between">
          <div className="flex-1 space-y-3">
            <div className="h-3 w-20 rounded-full skeleton-pulse" />
            <div className="h-7 w-16 rounded-lg skeleton-pulse" />
            <div className="h-3 w-24 rounded-full skeleton-pulse" />
          </div>
          <div className="w-10 h-10 rounded-xl skeleton-pulse" />
        </div>
      </div>
    );
  }

  if (variant === 'event') {
    return (
      <div className={cn("glass-card rounded-2xl p-4", className)}>
        <div className="flex items-start gap-3">
          <div className="w-16 h-6 rounded-lg skeleton-pulse" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-3/4 rounded-full skeleton-pulse" />
            <div className="h-3 w-1/2 rounded-full skeleton-pulse" />
            <div className="h-3 w-2/3 rounded-full skeleton-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'task') {
    return (
      <div className={cn("glass-card rounded-2xl p-4", className)}>
        <div className="flex items-start gap-3">
          <div className="w-5 h-5 rounded skeleton-pulse" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-3/4 rounded-full skeleton-pulse" />
            <div className="h-3 w-full rounded-full skeleton-pulse" />
            <div className="h-3 w-1/3 rounded-full skeleton-pulse" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("glass-card rounded-2xl p-4", className)}>
      <div className="space-y-3">
        <div className="h-4 w-3/4 rounded-full skeleton-pulse" />
        <div className="h-3 w-full rounded-full skeleton-pulse" />
        <div className="h-3 w-1/2 rounded-full skeleton-pulse" />
      </div>
    </div>
  );
}

export function SkeletonList({ count = 3, variant = 'default' }: { count?: number; variant?: SkeletonCardProps['variant'] }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} variant={variant} />
      ))}
    </div>
  );
}