/**
 * VideoPlayer — embedded video with graceful loading and error states.
 * Used by session detail and bug report pages.
 */
'use client';

import { useState } from 'react';
import { PlayCircle, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VideoPlayerProps {
  src: string;
  label?: string;
  className?: string;
}

export function VideoPlayer({ src, label, className }: VideoPlayerProps) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (error) {
    return (
      <div className={cn('flex items-center gap-2 rounded-md border border-border bg-muted/20 px-3 py-2.5 text-[12px] text-muted-foreground', className)}>
        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
        <span>Video not available — it may still be processing.</span>
      </div>
    );
  }

  return (
    <div className={cn('overflow-hidden rounded-lg border border-border bg-black', className)}>
      {!loaded && (
        <div className="flex aspect-video items-center justify-center">
          <PlayCircle className="h-8 w-8 animate-pulse text-muted-foreground/40" />
        </div>
      )}
      <video
        src={src}
        controls
        playsInline
        preload="metadata"
        onLoadedData={() => setLoaded(true)}
        onError={() => setError(true)}
        className={cn('w-full', !loaded && 'hidden')}
        aria-label={label ?? 'Session recording'}
      />
    </div>
  );
}
