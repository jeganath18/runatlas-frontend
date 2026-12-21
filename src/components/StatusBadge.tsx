import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

type Status = 'queued' | 'building' | 'pushing' | 'deploying' | 'live' | 'failed' | 'cancelled' | 'stopped';

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

const statusConfig: Record<Status, { label: string; className: string; animate?: boolean }> = {
  queued: {
    label: 'Queued',
    className: 'bg-muted text-muted-foreground',
  },
  building: {
    label: 'Building',
    className: 'bg-warning/20 text-warning',
    animate: true,
  },
  pushing: {
    label: 'Pushing',
    className: 'bg-warning/20 text-warning',
    animate: true,
  },
  deploying: {
    label: 'Deploying',
    className: 'bg-primary/20 text-primary',
    animate: true,
  },
  live: {
    label: 'Live',
    className: 'bg-success/20 text-success',
  },
  stopped: {
    label: 'Stopped',
    className: 'bg-destructive/20 text-destructive',
  },
  failed: {
    label: 'Failed',
    className: 'bg-destructive/20 text-destructive',
  },
  cancelled: {
    label: 'Cancelled',
    className: 'bg-muted text-muted-foreground',
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
        config.className,
        className
      )}
    >
      {config.animate && <Loader2 className="h-3 w-3 animate-spin" />}
      {config.label}
    </span>
  );
}
