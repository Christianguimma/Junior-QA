import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-medium leading-none',
  {
    variants: {
      variant: {
        default:       'bg-primary/15 text-primary',
        secondary:     'bg-secondary text-secondary-foreground',
        outline:       'border border-border text-muted-foreground',
        critical:      'bg-red-500/10 text-red-400',
        high:          'bg-orange-500/10 text-orange-400',
        medium:        'bg-yellow-500/10 text-yellow-400',
        low:           'bg-blue-500/10 text-blue-400',
        success:       'bg-emerald-500/10 text-emerald-400',
        warning:       'bg-yellow-500/10 text-yellow-400',
        info:          'bg-sky-500/10 text-sky-400',
        muted:         'bg-muted text-muted-foreground',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

export function Badge({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

const SEVERITY_VARIANT: Record<string, VariantProps<typeof badgeVariants>['variant']> = {
  critical: 'critical',
  high:     'high',
  medium:   'medium',
  low:      'low',
};

export function SeverityBadge({ severity, className }: { severity: string; className?: string }) {
  const variant = SEVERITY_VARIANT[severity.toLowerCase()] ?? 'muted';
  return (
    <Badge variant={variant} className={cn('capitalize', className)}>
      {severity}
    </Badge>
  );
}

const STATUS_VARIANT: Record<string, VariantProps<typeof badgeVariants>['variant']> = {
  completed:      'success',
  running:        'info',
  failed:         'critical',
  stopped:        'muted',
  new:            'info',
  confirmed:      'critical',
  'false-positive': 'muted',
  ignored:        'muted',
  'needs-review': 'warning',
  'needs-triage': 'warning',
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  const variant = STATUS_VARIANT[status.toLowerCase()] ?? 'outline';
  return (
    <Badge variant={variant} className={cn('capitalize', className)}>
      {status.replace('-', ' ')}
    </Badge>
  );
}
