'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge, SeverityBadge, StatusBadge } from '@/components/ui/badge';
import { SeverityChart } from '@/components/charts/severity-chart';
import { PageHeader } from '@/components/ui/page-header';
import { EmptyState } from '@/components/ui/empty-state';
import { SkeletonStatCard } from '@/components/ui/skeleton';
import { StatusDot } from '@/components/ui/status-dot';
import { fetchJson } from '@/lib/api';
import type { OverviewStats, DashboardSession } from '@/lib/types';
import type { ActivityEvent } from '@/lib/activityFeed';
import { CLUSTERS } from '@/lib/clusters';
import {
  Activity,
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  BarChart2,
  CheckCircle2,
  FlaskConical,
  GitBranch,
  MapPin,
  Sparkles,
  TriangleAlert,
  XCircle,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const CLUSTER_PRESETS = CLUSTERS.flatMap((c) =>
  c.presets.slice(0, 2).map((p) => ({ flag: c.flag, label: p.label, goal: p.goal, color: c.color })),
);

// ── Sub-components ──────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  sub,
  href,
  accent,
}: {
  label: string;
  value: string | number;
  sub?: string;
  href?: string;
  accent?: 'blue' | 'red' | 'green' | 'yellow';
}) {
  const colorMap = {
    blue:   'text-blue-400',
    red:    'text-red-400',
    green:  'text-emerald-400',
    yellow: 'text-yellow-400',
  };
  const color = accent ? colorMap[accent] : 'text-foreground';
  const content = (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:bg-accent/40">
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className={`mt-0.5 text-2xl font-semibold tabular-nums ${color}`}>{value}</p>
        {sub && <p className="mt-0.5 truncate text-xs text-muted-foreground">{sub}</p>}
      </div>
    </div>
  );
  return href ? <Link href={href}>{content}</Link> : content;
}

// ── Activity feed ────────────────────────────────────────────────────────────

function ActivityIcon({ type, severity }: { type: ActivityEvent['type']; severity?: ActivityEvent['severity'] }) {
  const color =
    severity === 'success' ? 'text-green-400' :
    severity === 'error'   ? 'text-red-400' :
    severity === 'warning' ? 'text-amber-400' :
    'text-blue-400';
  const Icon =
    type === 'pipeline' ? GitBranch :
    type === 'finding'  ? TriangleAlert :
    type === 'heal'     ? Zap :
    type === 'spec'     ? FlaskConical :
    Activity;
  return <Icon className={cn('h-3.5 w-3.5 flex-shrink-0', color)} />;
}

function timeAgo(iso: string): string {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s/60)}m ago`;
  return `${Math.floor(s/3600)}h ago`;
}

function ActivityFeed() {
  const [events, setEvents] = useState<ActivityEvent[]>([]);
  const esRef = useRef<EventSource | null>(null);

  useEffect(() => {
    fetchJson<ActivityEvent[]>('/api/activity').then(setEvents).catch(() => {});

    const es = new EventSource('/api/activity/stream');
    esRef.current = es;
    es.onmessage = (e) => {
      try {
        const msg = JSON.parse(e.data) as { type: 'init'; events: ActivityEvent[] } | { type: 'event'; event: ActivityEvent };
        if (msg.type === 'init') setEvents(msg.events);
        else setEvents((prev) => [msg.event, ...prev].slice(0, 40));
      } catch { /* */ }
    };
    return () => es.close();
  }, []);

  if (!events.length) return (
    <EmptyState compact icon={<Activity className="h-4 w-4" />} title="No activity yet" description="Start a session or pipeline to see live events." />
  );

  return (
    <div className="space-y-0.5 max-h-64 overflow-y-auto pr-1">
      {events.map((ev) => (
        <div key={ev.id} className="flex items-start gap-2.5 rounded-md px-2 py-1.5 hover:bg-accent/40 transition-colors group">
          <ActivityIcon type={ev.type} severity={ev.severity} />
          <div className="min-w-0 flex-1">
            {ev.href ? (
              <Link href={ev.href} className="text-[12px] font-medium hover:underline truncate block">{ev.message}</Link>
            ) : (
              <p className="text-[12px] font-medium truncate">{ev.message}</p>
            )}
            {ev.detail && <p className="text-[11px] text-muted-foreground truncate">{ev.detail}</p>}
          </div>
          <span className="text-[10px] text-muted-foreground/50 flex-shrink-0">{timeAgo(ev.ts)}</span>
        </div>
      ))}
    </div>
  );
}

function LiveBanner({ sessions }: { sessions: DashboardSession[] }) {
  if (sessions.length === 0) return null;
  const s = sessions[0];
  return (
    <div className="flex items-center gap-3 rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-2 text-sm">
      <StatusDot status="running" pulse />
      <span className="font-medium text-blue-400">Live session running</span>
      <span className="text-muted-foreground">—</span>
      <span className="truncate text-muted-foreground">{s.goalName || s.id}</span>
      <Link href={`/sessions/${s.id}`} className="ml-auto flex shrink-0 items-center gap-1 text-xs text-blue-400 hover:underline">
        Watch <ArrowRight className="h-3 w-3" />
      </Link>
    </div>
  );
}

// ── Page ────────────────────────────────────────────────────────────────────

export default function OverviewPage() {
  const [stats, setStats] = useState<OverviewStats | null>(null);
  const [activeSessions, setActiveSessions] = useState<DashboardSession[]>([]);

  useEffect(() => {
    fetchJson<OverviewStats>('/api/overview').then(setStats).catch(console.error);

    function poll() {
      fetchJson<DashboardSession[]>('/api/sessions')
        .then((s) => setActiveSessions(s.filter((x) => x.status === 'running')))
        .catch(console.error);
    }
    poll();
    const t = setInterval(poll, 6000);
    return () => clearInterval(t);
  }, []);

  const severityData = stats
    ? [
        { name: 'Critical', value: stats.findingsBySeverity.critical },
        { name: 'High',     value: stats.findingsBySeverity.high },
        { name: 'Medium',   value: stats.findingsBySeverity.medium },
        { name: 'Low',      value: stats.findingsBySeverity.low },
      ]
    : [];

  return (
    <div className="space-y-5">
      <LiveBanner sessions={activeSessions} />

      <PageHeader
        title="Overview"
        description="Exploratory testing health across all sessions and environments."
        action={
          <Link
            href="/exploration/new"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Sparkles className="h-3.5 w-3.5" />
            New session
          </Link>
        }
      />

      {/* KPI row */}
      {!stats ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((i) => <SkeletonStatCard key={i} />)}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Sessions"
            value={stats.totalSessions}
            sub={stats.activeSessions > 0 ? `${stats.activeSessions} active now` : 'None running'}
            href="/sessions/history"
            accent="blue"
          />
          <StatCard
            label="Findings"
            value={stats.totalFindings}
            sub={`${(stats.findingsBySeverity.critical ?? 0) + (stats.findingsBySeverity.high ?? 0)} high/critical`}
            href="/findings"
            accent={stats.findingsBySeverity.critical > 0 ? 'red' : stats.findingsBySeverity.high > 0 ? 'yellow' : 'green'}
          />
          <StatCard
            label="Tests passing"
            value={stats.generatedTestsPassed}
            sub={stats.generatedTestsFailed > 0 ? `${stats.generatedTestsFailed} failing` : 'All passing'}
            href="/generated-tests"
            accent={stats.generatedTestsFailed > 0 ? 'red' : 'green'}
          />
          <StatCard
            label="Active sessions"
            value={stats.activeSessions}
            sub={activeSessions[0]?.currentAction ?? 'No active sessions'}
            accent={stats.activeSessions > 0 ? 'blue' : undefined}
          />
        </div>
      )}

      {/* Severity chart + high-risk areas */}
      {stats && (
        <div className="grid gap-4 lg:grid-cols-5">
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Findings by severity</CardTitle>
            </CardHeader>
            <CardContent>
              {severityData.some((d) => d.value > 0) ? (
                <>
                  <SeverityChart data={severityData} />
                  <div className="mt-3 flex flex-wrap gap-2">
                    {severityData.filter((d) => d.value > 0).map((d) => (
                      <Link key={d.name} href={`/findings?severity=${d.name.toLowerCase()}`}>
                        <Badge
                          variant={d.name.toLowerCase() as 'critical' | 'high' | 'medium' | 'low'}
                          className="cursor-pointer hover:opacity-80"
                        >
                          {d.name} · {d.value}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <EmptyState compact icon={<CheckCircle2 className="h-4 w-4" />} title="No findings yet" description="Run a session to start collecting findings." />
              )}
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>High-risk areas</CardTitle>
            </CardHeader>
            <CardContent>
              {stats.recentHighRiskAreas.length > 0 ? (
                <div className="space-y-1.5">
                  {stats.recentHighRiskAreas.map((area) => (
                    <div key={area.area} className="flex items-center justify-between gap-3 rounded-md border border-border bg-card px-3 py-2 text-xs">
                      <span className="truncate font-medium">{area.area}</span>
                      <span className="shrink-0 rounded bg-orange-500/10 px-1.5 py-0.5 text-orange-400">{area.score}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState compact icon={<BarChart2 className="h-4 w-4" />} title="No risk data" />
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Quick starts + tools + activity feed */}
      {stats && (
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Quick-start goals */}
          <Card>
            <CardHeader><CardTitle>Quick start</CardTitle></CardHeader>
            <CardContent className="space-y-1">
              {CLUSTER_PRESETS.map((item) => (
                <Link key={item.label} href={`/exploration/new?goal=${encodeURIComponent(item.goal)}`}
                  className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                  <span className="text-base leading-none">{item.flag}</span>
                  <span className="truncate">{item.label}</span>
                  <ArrowRight className="ml-auto h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              ))}
            </CardContent>
          </Card>

          {/* Tools */}
          <Card>
            <CardHeader><CardTitle>Tools</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { href: '/findings/triage', icon: AlertTriangle,  label: 'Triage',      desc: 'Review findings' },
                  { href: '/sessions/diff',   icon: ArrowLeftRight, label: 'Diff',        desc: 'Compare sessions' },
                  { href: '/coverage/map',    icon: MapPin,         label: 'Route map',   desc: 'Risk coverage' },
                  { href: '/pipeline',        icon: GitBranch,      label: 'Pipelines',   desc: '5-step runs' },
                ].map((item) => (
                  <Link key={item.href} href={item.href}
                    className="flex flex-col gap-1 rounded-md border border-border p-3 text-xs transition-colors hover:bg-accent">
                    <item.icon className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="font-medium text-foreground">{item.label}</span>
                    <span className="text-muted-foreground">{item.desc}</span>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Live activity feed */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-3.5 w-3.5 text-blue-400" />
                Live activity
                <StatusDot status="running" pulse className="ml-auto" />
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3">
              <ActivityFeed />
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
