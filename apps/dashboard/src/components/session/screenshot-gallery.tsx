/**
 * ScreenshotGallery — a grid of thumbnails with a lightbox viewer.
 * Used by session detail and bug report pages.
 */
'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Screenshot {
  url: string;
  label?: string;
}

interface ScreenshotGalleryProps {
  screenshots: Screenshot[];
  className?: string;
}

export function ScreenshotGallery({ screenshots, className }: ScreenshotGalleryProps) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  function prev() {
    setLightbox((i) => (i === null ? 0 : Math.max(0, i - 1)));
  }
  function next() {
    setLightbox((i) => (i === null ? 0 : Math.min(screenshots.length - 1, i + 1)));
  }

  if (!screenshots.length) return null;

  return (
    <>
      <div className={cn('grid gap-2', screenshots.length === 1 ? 'grid-cols-1' : 'grid-cols-2 sm:grid-cols-3', className)}>
        {screenshots.map((s, i) => (
          <button
            key={s.url}
            onClick={() => setLightbox(i)}
            className="group relative aspect-video overflow-hidden rounded-md border border-border bg-zinc-900 transition-all hover:border-primary/40"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.url}
              alt={s.label ?? `Screenshot ${i + 1}`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/40 group-hover:opacity-100">
              <Expand className="h-5 w-5 text-white" />
            </div>
            {s.label && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 px-2 py-1 text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                {s.label}
              </div>
            )}
          </button>
        ))}
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>

          {lightbox > 0 && (
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
          {lightbox < screenshots.length - 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}

          <div className="flex max-h-[85vh] max-w-4xl flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={screenshots[lightbox].url}
              alt={screenshots[lightbox].label ?? `Screenshot ${lightbox + 1}`}
              className="max-h-[80vh] rounded-lg object-contain shadow-2xl"
            />
            <p className="text-[12px] text-zinc-400">
              {lightbox + 1} / {screenshots.length}
              {screenshots[lightbox].label && ` — ${screenshots[lightbox].label}`}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
