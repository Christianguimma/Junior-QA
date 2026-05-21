/**
 * SessionVideoPlayer — fetches video recordings for a session and renders them.
 * Supports multiple recordings (e.g. per worker/viewport).
 */
'use client';

import { useEffect, useState } from 'react';
import { Video } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/ui/empty-state';
import { VideoPlayer } from './video-player';
import { fetchJson } from '@/lib/api';
import { cn } from '@/lib/utils';

interface VideoInfo {
  file: string;
  url: string;
  label: string;
}

interface SessionVideoPlayerProps {
  sessionId: string;
  className?: string;
}

export function SessionVideoPlayer({ sessionId, className }: SessionVideoPlayerProps) {
  const [videos, setVideos] = useState<VideoInfo[]>([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJson<{ videos: VideoInfo[] }>(`/api/sessions/${sessionId}/video`)
      .then((d) => setVideos(d.videos ?? []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [sessionId]);

  if (loading) return <Skeleton className={cn('h-48 w-full rounded-lg', className)} />;

  if (!videos.length) {
    return (
      <EmptyState
        compact
        icon={<Video className="h-4 w-4" />}
        title="No session recording"
        description="Video recordings are captured during workflow-based runs."
      />
    );
  }

  return (
    <div className={cn('space-y-2', className)}>
      <VideoPlayer src={videos[current].url} label={videos[current].label} />
      {videos.length > 1 && (
        <div className="flex gap-2">
          {videos.map((v, i) => (
            <button
              key={v.url}
              onClick={() => setCurrent(i)}
              className={cn(
                'rounded-md border px-2.5 py-1.5 text-[13px] transition-colors',
                i === current ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:bg-accent',
              )}
            >
              {v.label || `Recording ${i + 1}`}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
