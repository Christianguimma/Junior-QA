/**
 * SessionScreenshotPlayer
 *
 * Fetches snapshots for a session and renders a frame-by-frame scrubber with
 * thumbnail strip and optional step-correlated metadata. Used by session detail
 * and pipeline live views.
 */
'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageIcon, XCircle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/ui/empty-state';
import { fetchJson } from '@/lib/api';
import type { DashboardSession } from '@/lib/types';
import { cn } from '@/lib/utils';

interface SnapshotInfo {
  file: string;
  step: number | null;
  url: string;
  label?: string;
}

interface SessionScreenshotPlayerProps {
  sessionId: string;
  steps?: DashboardSession['steps'];
  className?: string;
}

export function SessionScreenshotPlayer({ sessionId, steps, className }: SessionScreenshotPlayerProps) {
  const [snapshots, setSnapshots] = useState<SnapshotInfo[]>([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    fetchJson<{ snapshots: SnapshotInfo[] }>(`/api/sessions/${sessionId}/snapshots`)
      .then((d) => setSnapshots(d.snapshots ?? []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [sessionId]);

  if (loading) {
    return (
      <div className={cn('space-y-2', className)}>
        <Skeleton className="h-64 w-full rounded-lg" />
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => <Skeleton key={i} className="h-11 w-16 rounded" />)}
        </div>
      </div>
    );
  }

  if (!snapshots.length) {
    return (
      <EmptyState
        compact
        icon={<ImageIcon className="h-4 w-4" />}
        title="No screenshots recorded"
        description="Enable Visual intelligence in Advanced settings to capture screenshots."
      />
    );
  }

  const snap = snapshots[current];
  const step = steps?.[current];

  return (
    <div className={cn('space-y-2', className)}>
      {/* Main viewer */}
      <div className="relative overflow-hidden rounded-lg border border-border bg-black">
        {!imgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={snap.url}
            src={snap.url}
            alt={snap.label ?? `Screenshot ${current + 1}`}
            className="w-full object-contain"
            style={{ maxHeight: '65vh' }}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
            <XCircle className="mr-2 h-4 w-4" /> Image unavailable
          </div>
        )}
        <div className="absolute left-2 top-2 flex items-center gap-1.5 rounded bg-black/70 px-2 py-1 text-[11px] text-white backdrop-blur-sm">
          <ImageIcon className="h-3 w-3" />
          {current + 1} / {snapshots.length}
        </div>
        {snap.label && (
          <div className="absolute bottom-2 left-2 right-2 truncate rounded bg-black/70 px-2 py-1 text-[11px] text-white/80 backdrop-blur-sm">
            {snap.label}
          </div>
        )}
      </div>

      {/* Step annotation */}
      {step && (
        <div className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-[13px]">
          <span className="font-medium">{step.actionKind}</span>
          {step.rationale && <span className="text-muted-foreground">— {step.rationale}</span>}
        </div>
      )}

      {/* Scrubber controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => { setCurrent((c) => Math.max(0, c - 1)); setImgError(false); }}
          disabled={current === 0}
          className="flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-[13px] disabled:opacity-40 hover:bg-accent"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> Prev
        </button>
        <input
          type="range"
          min={0}
          max={snapshots.length - 1}
          value={current}
          onChange={(e) => { setCurrent(Number(e.target.value)); setImgError(false); }}
          className="flex-1 accent-primary"
        />
        <button
          onClick={() => { setCurrent((c) => Math.min(snapshots.length - 1, c + 1)); setImgError(false); }}
          disabled={current === snapshots.length - 1}
          className="flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-[13px] disabled:opacity-40 hover:bg-accent"
        >
          Next <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Thumbnail strip */}
      <div className="flex gap-1 overflow-x-auto pb-1">
        {snapshots.map((s, i) => (
          <button
            key={s.url}
            onClick={() => { setCurrent(i); setImgError(false); }}
            className={cn(
              'relative shrink-0 overflow-hidden rounded border-2 transition-all',
              i === current ? 'border-primary' : 'border-transparent opacity-50 hover:opacity-100',
            )}
            style={{ width: 68, height: 43 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.url} alt={`thumb-${i}`} className="h-full w-full object-cover" />
            <span className="absolute bottom-0 right-0 bg-black/70 px-0.5 text-[9px] text-white">{i + 1}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
