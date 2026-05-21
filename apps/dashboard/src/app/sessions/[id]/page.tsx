'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SeverityBadge, Badge, StatusBadge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/empty-state';
import { Skeleton } from '@/components/ui/skeleton';
import { LogTerminal } from '@/components/ui/log-terminal';
import { SessionScreenshotPlayer } from '@/components/session/session-screenshot-player';
import { SessionVideoPlayer } from '@/components/session/session-video-player';
import { fetchJson } from '@/lib/api';
import type { DashboardSession } from '@/lib/types';
import { CAPABILITIES } from '@/lib/capabilities';
import { getClusterById } from '@/lib/clusters';
import { cn } from '@/lib/utils';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Film,
  Filter,
  GitBranch,
  Globe,
  ImageIcon,
  Layers,
  Monitor,
  TriangleAlert,
  User,
  XCircle,
  Zap,
} from 'lucide-react';

// ── Inline gallery and video components have been extracted to:
// ── components/session/session-screenshot-player.tsx
// ── components/session/session-video-player.tsx

// ── Helpers ──────────────────────────────────────────────────────────────────
function formatDate(iso?: string) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  } catch { return iso; }
}

function MetaRow({ icon: Icon, label, value, href }: {
  icon: React.ElementType; label: string; value?: string; href?: string;
}) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-2 text-[13px]">
      <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
      <span className="w-24 shrink-0 text-muted-foreground">{label}</span>
      {href ? (
        <a href={href} target="_blank" rel="noreferrer" className="min-w-0 truncate font-medium text-primary hover:underline">
          {value}
        </a>
      ) : (
        <span className="min-w-0 truncate font-medium">{value}</span>
      )}
    </div>
  );
}

const CAT_META: Record<string, { icon: string; color: string }> = {
  security:       { icon: '🔒', color: 'text-red-400' },
  accessibility:  { icon: '♿', color: 'text-violet-400' },
  'console-error':{ icon: '🖥️', color: 'text-orange-400' },
  network:        { icon: '📡', color: 'text-blue-400' },
  performance:    { icon: '⚡', color: 'text-yellow-400' },
  visual:         { icon: '📸', color: 'text-pink-400' },
  functional:     { icon: '🧪', color: 'text-emerald-400' },
};

// ── Page ─────────────────────────────────────────────────────────────────────
export default function SessionDetailPage() {
  const params = useParams<{ id: string }>();
  const [session, setSession] = useState<DashboardSession | null>(null);
  const [error, setError] = useState(false);
  const [activeTab, setActiveTab] = useState<'screenshots' | 'video' | 'timeline'>('screenshots');

  useEffect(() => {
    if (!params.id) return;
    fetchJson<DashboardSession>(`/api/sessions/${params.id}`)
      .then(setSession)
      .catch(() => setError(true));
  }, [params.id]);

  if (error) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-3">
        <XCircle className="h-8 w-8 text-red-400/40" />
        <p className="text-sm text-muted-foreground">Session not found.</p>
        <Link href="/sessions/history" className="text-sm text-primary hover:underline">
          ← Back to history
        </Link>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-6 w-48" />
        <div className="grid gap-4 lg:grid-cols-3">
          <Skeleton className="h-40 lg:col-span-2 rounded-lg" />
          <div className="space-y-3">
            <Skeleton className="h-16 rounded-lg" />
            <Skeleton className="h-16 rounded-lg" />
          </div>
        </div>
      </div>
    );
  }

  const cluster = session.environment ? getClusterById(session.environment) : undefined;
  const activeCaps = CAPABILITIES.filter((c) => session.config?.[c.key] === true);

  const statusColor =
    session.status === 'completed' ? 'text-emerald-400' :
    session.status === 'failed' ? 'text-red-400' :
    session.status === 'running' ? 'text-blue-400' : 'text-muted-foreground';

  const findingsByCategory = (session.findings ?? []).reduce<Record<string, typeof session.findings>>((acc, f) => {
    const cat = f.category || 'other';
    acc[cat] = acc[cat] ?? [];
    acc[cat]!.push(f);
    return acc;
  }, {});

  return (
    <div className="space-y-5">
      {/* Back nav */}
      <div className="flex items-center gap-2">
        <Link
          href="/sessions/history"
          className="inline-flex items-center gap-1 text-[13px] text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Session history
        </Link>
        <span className="text-muted-foreground/40">/</span>
        <span className="truncate text-[13px] text-muted-foreground">{session.goalName || session.id}</span>
      </div>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-base font-semibold leading-snug">{session.goalName || session.id}</h1>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className={cn('text-[13px] font-medium', statusColor)}>{session.status}</span>
            {cluster && <span className="text-[13px] text-muted-foreground">{cluster.flag} {cluster.name}</span>}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {session.environment && <Badge variant="outline">{session.environment}</Badge>}
          {session.persona && <Badge variant="outline" className="capitalize">{session.persona}</Badge>}
          {session.browser && <Badge variant="outline">{session.browser}</Badge>}
          <Link
            href={`/findings?sessionId=${session.id}`}
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-[13px] font-medium hover:bg-accent"
          >
            <Filter className="h-3.5 w-3.5" />
            View findings
          </Link>
          <Link
            href="/sessions/diff"
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-[13px] font-medium hover:bg-accent"
          >
            <ArrowRight className="h-3.5 w-3.5" />
            Compare
          </Link>
        </div>
      </div>

      {/* Meta + KPIs */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <MetaRow icon={Calendar}   label="Started"    value={formatDate(session.startedAt)} />
            <MetaRow icon={Calendar}   label="Ended"      value={formatDate(session.endedAt)} />
            <MetaRow icon={Globe}      label="Base URL"   value={session.baseUrl} href={session.baseUrl} />
            <MetaRow icon={Globe}      label="Last URL"   value={session.currentUrl} href={session.currentUrl} />
            <MetaRow icon={User}       label="Persona"    value={session.persona} />
            <MetaRow icon={Monitor}    label="Browser"    value={session.browser} />
            <MetaRow icon={Layers}     label="Viewport"   value={session.viewport} />
            <MetaRow icon={GitBranch}  label="Session ID" value={session.id} />
          </CardContent>
        </Card>

        <div className="grid grid-cols-3 gap-3 content-start lg:grid-cols-1">
          {[
            { label: 'Findings', value: session.findingsCount, color: 'text-orange-400', icon: TriangleAlert, href: `/findings?sessionId=${session.id}` },
            { label: 'Tests', value: session.generatedTestsCount, color: 'text-blue-400', icon: CheckCircle2, href: '/generated-tests' },
            { label: 'Coverage', value: `${session.coverage?.explorationPercentage ?? 0}%`, color: 'text-emerald-400', icon: Layers, href: '/coverage' },
          ].map(({ label, value, color, icon: Icon, href }) => (
            <Link key={label} href={href}>
              <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 py-2.5 transition-colors hover:bg-accent">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground/60">{label}</p>
                  <p className={cn('text-xl font-semibold tabular-nums', color)}>{value}</p>
                </div>
                <Icon className={cn('h-4 w-4 shrink-0 opacity-60', color)} />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Active capabilities */}
      {activeCaps.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-primary" />
              Capabilities used ({activeCaps.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-1.5">
              {activeCaps.map((cap) => (
                <span key={cap.key} className="flex items-center gap-1 rounded border border-border px-2 py-1 text-[11px]">
                  <span>{cap.icon}</span>
                  <span>{cap.label}</span>
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Findings by category */}
      {Object.keys(findingsByCategory).length > 0 && (
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60">
              Findings by category
            </p>
            <Link href={`/findings?sessionId=${session.id}`} className="text-[11px] text-primary hover:underline">
              View all →
            </Link>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(findingsByCategory)
              .sort((a, b) => b[1]!.length - a[1]!.length)
              .map(([cat, findings]) => {
                const meta = CAT_META[cat] ?? { icon: '🔍', color: 'text-muted-foreground' };
                const critical = findings!.filter((f) => f.severity === 'critical' || f.severity === 'high').length;
                return (
                  <Link key={cat} href={`/findings?sessionId=${session.id}&category=${cat}`}>
                    <div className="flex flex-col gap-1.5 rounded-lg border border-border bg-card p-3 transition-colors hover:bg-accent">
                      <div className="flex items-center justify-between">
                        <span className={cn('flex items-center gap-1.5 text-[13px] font-medium capitalize', meta.color)}>
                          {meta.icon} {cat.replace('-', ' ')}
                        </span>
                        <span className="text-lg font-semibold tabular-nums">{findings!.length}</span>
                      </div>
                      {critical > 0 && (
                        <p className="text-[11px] text-red-400">{critical} high/critical</p>
                      )}
                      <div className="space-y-0.5">
                        {findings!.slice(0, 2).map((f) => (
                          <p key={f.id} className="truncate text-[11px] text-muted-foreground">· {f.title}</p>
                        ))}
                        {findings!.length > 2 && (
                          <p className="text-[11px] text-primary">+{findings!.length - 2} more</p>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
          </div>
        </div>
      )}

      {/* Media — screenshots + video tabs */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <CardTitle>Recording</CardTitle>
            <div className="flex gap-1">
              {(
                [
                  { id: 'screenshots', icon: ImageIcon, label: 'Screenshots' },
                  { id: 'video',       icon: Film,      label: 'Video' },
                  { id: 'timeline',    icon: Clock,     label: 'Timeline' },
                ] as const
              ).map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={cn(
                    'flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[13px] transition-colors',
                    activeTab === id
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-accent hover:text-foreground',
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {activeTab === 'screenshots' && (
            <SessionScreenshotPlayer sessionId={session.id} steps={session.steps} />
          )}
          {activeTab === 'video' && (
            <SessionVideoPlayer sessionId={session.id} />
          )}
          {activeTab === 'timeline' && (
            session.steps && session.steps.length > 0 ? (
              <div className="relative pl-5">
                <div className="absolute bottom-0 left-2 top-1 w-px bg-border" />
                {session.steps.map((step, i) => (
                  <div key={step.id} className="relative mb-3 last:mb-0">
                    <div className={cn(
                      'absolute -left-3 mt-0.5 flex h-4 w-4 items-center justify-center rounded-full border',
                      step.status === 'success' || step.status === 'completed'
                        ? 'border-emerald-500/40 bg-emerald-500/10'
                        : step.status === 'failed' || step.status === 'error'
                        ? 'border-red-500/40 bg-red-500/10'
                        : 'border-border bg-card',
                    )}>
                      {step.status === 'success' || step.status === 'completed'
                        ? <CheckCircle2 className="h-2.5 w-2.5 text-emerald-400" />
                        : step.status === 'failed' || step.status === 'error'
                        ? <XCircle className="h-2.5 w-2.5 text-red-400" />
                        : <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40" />
                      }
                    </div>
                    <div className="rounded-md border border-border bg-card px-3 py-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-medium">
                          <span className="mr-1.5 text-[11px] text-muted-foreground/60">#{i + 1}</span>
                          {step.actionKind}
                        </span>
                        <span className={cn('text-[11px]',
                          step.status === 'success' ? 'text-emerald-400' :
                          step.status === 'failed' ? 'text-red-400' : 'text-muted-foreground',
                        )}>
                          {step.status}
                        </span>
                      </div>
                      {step.rationale && (
                        <p className="mt-0.5 text-[12px] text-muted-foreground">{step.rationale}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState compact icon={<Clock className="h-4 w-4" />} title="No execution steps recorded" />
            )
          )}
        </CardContent>
      </Card>

      {/* All findings list */}
      {session.findings && session.findings.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>All findings ({session.findings.length})</CardTitle>
              <Link href={`/findings?sessionId=${session.id}`} className="text-[11px] text-primary hover:underline">
                Open in findings →
              </Link>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {session.findings.map((finding) => (
                <div key={finding.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 hover:bg-accent/30">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-medium">{finding.title}</p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2">
                      <span className="text-[11px] capitalize text-muted-foreground">{finding.category}</span>
                      {finding.url && (
                        <a href={finding.url} target="_blank" rel="noreferrer"
                          className="flex items-center gap-0.5 text-[11px] text-primary hover:underline">
                          {new URL(finding.url).pathname} <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {finding.bugReportPath && (
                        <Link href={`/bug-reports?session=${session.id}`} className="text-[11px] text-violet-400 hover:underline">
                          Bug report →
                        </Link>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={finding.status} />
                    <SeverityBadge severity={finding.severity} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Coverage areas */}
      {(session.coverage?.exploredAreas?.length || session.coverage?.unexploredAreas?.length) ? (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Coverage areas</CardTitle>
              <Link href="/coverage" className="text-[11px] text-primary hover:underline">Full coverage →</Link>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            {session.coverage?.exploredAreas?.length ? (
              <div>
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-400">Explored</p>
                <div className="flex flex-wrap gap-1.5">
                  {session.coverage.exploredAreas.map((a) => (
                    <span key={a} className="rounded bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-400">{a}</span>
                  ))}
                </div>
              </div>
            ) : null}
            {session.coverage?.unexploredAreas?.length ? (
              <div>
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-orange-400">Not explored</p>
                <div className="flex flex-wrap gap-1.5">
                  {session.coverage.unexploredAreas.map((a) => (
                    <span key={a} className="rounded bg-orange-500/10 px-2 py-0.5 text-[11px] text-orange-400">{a}</span>
                  ))}
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
