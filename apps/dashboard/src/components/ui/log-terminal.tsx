/**
 * LogTerminal — a scrollable, syntax-highlighted terminal-style log viewer.
 * Designed for session logs, pipeline step logs, and any line-oriented output.
 */
'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

export type LogLevel = 'info' | 'success' | 'warning' | 'error' | 'muted';

function classifyLine(line: string): LogLevel {
  const l = line.toLowerCase();
  if (/\[error\]|✗|failed|exception|traceback/i.test(l)) return 'error';
  if (/\[warn\]|⚠|warning/i.test(l))                      return 'warning';
  if (/✓|passed|success|done|complete/i.test(l))           return 'success';
  if (/\[stderr\]|^error:/i.test(l))                       return 'error';
  if (/^#|^\s*$/.test(l))                                  return 'muted';
  return 'info';
}

const LEVEL_CLASS: Record<LogLevel, string> = {
  info:    'text-zinc-300',
  success: 'text-emerald-400',
  warning: 'text-amber-400',
  error:   'text-red-400',
  muted:   'text-zinc-600',
};

interface LogTerminalProps {
  lines: string[];
  className?: string;
  /** Auto-scroll to bottom on new content. Default: true */
  autoScroll?: boolean;
  maxHeight?: string;
  emptyMessage?: string;
}

export function LogTerminal({
  lines,
  className,
  autoScroll = true,
  maxHeight = '320px',
  emptyMessage = 'No output yet.',
}: LogTerminalProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoScroll) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [lines, autoScroll]);

  return (
    <div
      className={cn(
        'overflow-y-auto rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2.5 font-mono text-[11px] leading-relaxed',
        className,
      )}
      style={{ maxHeight }}
    >
      {lines.length === 0 ? (
        <p className="text-zinc-600">{emptyMessage}</p>
      ) : (
        lines.map((line, i) => (
          <div key={i} className={cn('whitespace-pre-wrap break-all', LEVEL_CLASS[classifyLine(line)])}>
            {line}
          </div>
        ))
      )}
      <div ref={bottomRef} />
    </div>
  );
}
