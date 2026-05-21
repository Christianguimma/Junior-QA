import { cn } from '@/lib/utils';

type Status = 'running' | 'completed' | 'failed' | 'stopped' | 'idle' | 'warning';

const COLORS: Record<Status, string> = {
  running:   'bg-blue-400 shadow-[0_0_0_3px_theme(colors.blue.500/0.2)]',
  completed: 'bg-emerald-400',
  failed:    'bg-red-400',
  stopped:   'bg-muted-foreground/40',
  idle:      'bg-muted-foreground/40',
  warning:   'bg-yellow-400',
};

export function StatusDot({
  status,
  pulse = false,
  className,
}: {
  status: Status;
  pulse?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-block h-1.5 w-1.5 rounded-full flex-shrink-0',
        COLORS[status] ?? COLORS.idle,
        pulse && status === 'running' && 'animate-pulse',
        className,
      )}
    />
  );
}
