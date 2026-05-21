'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { fetchJson } from '@/lib/api';
import type { DashboardSession } from '@/lib/types';
import { getClusterById } from '@/lib/clusters';
import { Calendar, CheckCircle2, Clock, Search, XCircle } from 'lucide-react';

function statusIcon(status: string) {
  if (status === 'completed') return <CheckCircle2 className="h-4 w-4 text-emerald-400" />;
  if (status === 'failed') return <XCircle className="h-4 w-4 text-red-400" />;
  if (status === 'running') return <Clock className="h-4 w-4 animate-spin text-blue-400" />;
  return <Clock className="h-4 w-4 text-muted-foreground" />;
}

function statusVariant(status: string): 'default' | 'outline' | 'secondary' | 'critical' {
  if (status === 'completed') return 'default';
  if (status === 'failed') return 'critical';
  return 'outline';
}

function formatDate(iso?: string) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

function duration(start?: string, end?: string) {
  if (!start || !end) return null;
  try {
    const ms = new Date(end).getTime() - new Date(start).getTime();
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
  } catch {
    return null;
  }
}

export default function SessionHistoryPage() {
  const [sessions, setSessions] = useState<DashboardSession[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchJson<DashboardSession[]>('/api/sessions').then(setSessions).catch(console.error);
  }, []);

  const filtered = sessions.filter((s) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      (s.goalName || s.id).toLowerCase().includes(q) ||
      (s.environment || '').toLowerCase().includes(q) ||
      (s.persona || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Session history</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            All completed and historical exploratory sessions.
          </p>
        </div>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search sessions…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((session) => {
          const dur = duration(session.startedAt, session.endedAt);
          return (
            <Card key={session.id} className="transition-shadow hover:shadow-md">
              <CardContent className="flex flex-wrap items-center gap-4 p-4">
                <div className="flex items-center gap-2">
                  {statusIcon(session.status)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {session.environment && (() => {
                      const cl = getClusterById(session.environment);
                      return cl ? (
                        <span className={`text-lg leading-none`} title={cl.name}>{cl.flag}</span>
                      ) : null;
                    })()}
                    <Link
                      href={`/sessions/${encodeURIComponent(session.id)}`}
                      className="font-semibold text-foreground hover:text-primary hover:underline"
                    >
                      {session.goalName || session.id}
                    </Link>
                    <Badge variant={statusVariant(session.status)}>{session.status}</Badge>
                    {session.environment && (() => {
                      const cl = getClusterById(session.environment);
                      return cl ? (
                        <Badge variant="outline" className={`text-xs ${cl.color}`}>{cl.shortName} Staging</Badge>
                      ) : (
                        <Badge variant="outline" className="text-xs">{session.environment}</Badge>
                      );
                    })()}
                    {session.persona && (
                      <Badge variant="outline" className="text-xs capitalize">{session.persona}</Badge>
                    )}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(session.startedAt)}
                    </span>
                    {dur && (
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {dur}
                      </span>
                    )}
                    {session.baseUrl && (
                      <span className="truncate max-w-xs">{session.baseUrl}</span>
                    )}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-4 text-sm">
                  <div className="text-center">
                    <p className="font-bold text-foreground">{session.findingsCount}</p>
                    <p className="text-xs text-muted-foreground">findings</p>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-foreground">{session.generatedTestsCount}</p>
                    <p className="text-xs text-muted-foreground">tests</p>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-foreground">{session.coverage?.explorationPercentage ?? 0}%</p>
                    <p className="text-xs text-muted-foreground">coverage</p>
                  </div>
                  <Link
                    href={`/sessions/${encodeURIComponent(session.id)}`}
                    className="rounded-md border border-border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-accent"
                  >
                    View →
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {!filtered.length && (
          <div className="flex h-40 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border text-muted-foreground">
            <Clock className="h-8 w-8 opacity-40" />
            <p className="text-sm">No sessions found{search ? ` matching "${search}"` : ''}.</p>
          </div>
        )}
      </div>
    </div>
  );
}
