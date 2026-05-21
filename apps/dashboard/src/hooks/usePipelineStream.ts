/**
 * usePipelineStream — subscribes to real-time pipeline updates via SSE.
 */
'use client';

import { useEffect, useRef, useCallback } from 'react';
import type { PipelineRun } from '@/lib/types';

interface Options {
  pipelineId: string | null;
  onUpdate: (run: PipelineRun) => void;
  enabled?: boolean;
}

export function usePipelineStream({ pipelineId, onUpdate, enabled = true }: Options) {
  const esRef = useRef<EventSource | null>(null);
  const cbRef = useRef(onUpdate);
  cbRef.current = onUpdate;

  const connect = useCallback(() => {
    if (!pipelineId || !enabled) return;
    esRef.current?.close();

    const es = new EventSource(`/api/pipeline/${pipelineId}/stream`);
    esRef.current = es;

    es.onmessage = (e) => {
      try {
        const run = JSON.parse(e.data) as PipelineRun;
        cbRef.current(run);
      } catch { /* malformed */ }
    };

    es.onerror = () => {
      es.close();
      esRef.current = null;
    };
  }, [pipelineId, enabled]);

  useEffect(() => {
    connect();
    return () => { esRef.current?.close(); };
  }, [connect]);

  return { reconnect: connect };
}
