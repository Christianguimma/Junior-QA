/** Global in-process activity event feed for the overview page */

export interface ActivityEvent {
  id: string;
  type: 'session' | 'pipeline' | 'finding' | 'heal' | 'spec';
  severity?: 'info' | 'success' | 'warning' | 'error';
  message: string;
  detail?: string;
  href?: string;
  ts: string;
}

const events: ActivityEvent[] = [];
const MAX_EVENTS = 200;
const listeners = new Set<(e: ActivityEvent) => void>();

export function emitActivity(event: Omit<ActivityEvent, 'id' | 'ts'>): void {
  const full: ActivityEvent = {
    ...event,
    id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    ts: new Date().toISOString(),
  };
  events.unshift(full);
  if (events.length > MAX_EVENTS) events.length = MAX_EVENTS;
  listeners.forEach((fn) => fn(full));
}

export function getRecentActivity(limit = 40): ActivityEvent[] {
  return events.slice(0, limit);
}

export function subscribeActivity(fn: (e: ActivityEvent) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
