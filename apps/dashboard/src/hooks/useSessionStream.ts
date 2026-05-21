/**
 * useSessionStream — subscribes to real-time session updates via SSE.
 * Replaces the 1.5s polling loop in the command center with a proper event stream.
 */
'use client';

import { useEffect, useRef, useCallback } from 'react';

export interface SessionStreamEvent {
  type: 'log' | 'status' | 'snapshot' | 'complete';
  data: Record<string, unknown>;
}

interface Options {
  sessionId: string | null;
  onEvent: (event: SessionStreamEvent) => void;
  enabled?: boolean;
}

export function useSessionStream({ sessionId, onEvent, enabled = true }: Options) {
  const esRef = useRef<EventSource | null>(null);
  const cbRef = useRef(onEvent);
  cbRef.current = onEvent;

  const connect = useCallback(() => {
    if (!sessionId || !enabled) return;
    esRef.current?.close();

    const es = new EventSource(`/api/sessions/${sessionId}/stream`);
    esRef.current = es;

    es.onmessage = (e) => {
      try {
        const payload = JSON.parse(e.data) as SessionStreamEvent;
        cbRef.current(payload);
      } catch { /* malformed event */ }
    };

    es.onerror = () => {
      es.close();
      esRef.current = null;
    };
  }, [sessionId, enabled]);

  useEffect(() => {
    connect();
    return () => { esRef.current?.close(); };
  }, [connect]);

  return { reconnect: connect };
}
