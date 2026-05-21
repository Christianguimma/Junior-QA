/**
 * MetaRow — a label + value pair for session/bug-report metadata grids.
 */
import { cn } from '@/lib/utils';

interface MetaRowProps {
  label: string;
  value: React.ReactNode;
  className?: string;
}

export function MetaRow({ label, value, className }: MetaRowProps) {
  return (
    <div className={cn('flex flex-col gap-0.5', className)}>
      <dt className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
        {label}
      </dt>
      <dd className="text-[13px] text-foreground">{value}</dd>
    </div>
  );
}

/** A grid wrapper for multiple MetaRow items. */
export function MetaGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <dl className={cn('grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4', className)}>
      {children}
    </dl>
  );
}
