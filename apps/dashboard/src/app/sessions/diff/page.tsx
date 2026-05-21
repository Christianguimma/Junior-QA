'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SeverityBadge } from '@/components/ui/badge';
import { Select } from '@/components/ui/select';
import { fetchJson } from '@/lib/api';
import { getClusterById } from '@/lib/clusters';
import type { DashboardSession } from '@/lib/types';
import type { SessionDiff, DiffedFinding } from '@/app/api/sessions/diff/route';
import {
  ArrowLeftRight,
  CheckCircle2,
  Loader2,
  Minus,
  Plus,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';

function DiffRow({ item }: { item: DiffedFinding }) {
  const colors = {
    regression: 'border-red-500/40 bg-red-500/5',
    fix: 'border-emerald-500/40 bg-emerald-500/5',
    persistent: 'border-border bg-card',
    new: 'border-blue-500/40 bg-blue-500/5',
  };
  const icons = {
    regression: <Plus className="h-4 w-4 text-red-400" />,
    fix: <Minus className="h-4 w-4 text-emerald-400" />,
    persistent: <CheckCircle2 className="h-4 w-4 text-muted-foreground" />,
    new: <Plus className="h-4 w-4 text-blue-400" />,
  };
  const labels = {
    regression: 'New in compare',
    fix: 'Resolved',
    persistent: 'Unchanged',
    new: 'New',
  };
  return (
    <div className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-sm ${colors[item.category]}`}>
      <span className="shrink-0">{icons[item.category]}</span>
      <div className="min-w-0 flex-1">
        <p className="font-medium">{item.finding.title}</p>
        <p className="text-xs text-muted-foreground">{item.finding.category} · {item.finding.url || '—'}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <SeverityBadge severity={item.finding.severity} />
        <span className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground">
          {labels[item.category]}
        </span>
      </div>
    </div>
  );
}

function SessionDiffPageInner() {
  const searchParams = useSearchParams();
  const [sessions, setSessions] = useState<DashboardSession[]>([]);
  const [baseId, setBaseId] = useState(searchParams.get('base') ?? '');
  const [compareId, setCompareId] = useState(searchParams.get('compare') ?? '');
  const [diff, setDiff] = useState<SessionDiff | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchJson<DashboardSession[]>('/api/sessions').then(setSessions).catch(console.error);
  }, []);

  async function runDiff() {
    if (!baseId || !compareId || baseId === compareId) return;
    setLoading(true);
    setError(null);
    try {
      const result = await fetchJson<SessionDiff>(`/api/sessions/diff?base=${baseId}&compare=${compareId}`);
      setDiff(result);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (baseId && compareId && baseId !== compareId) runDiff();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Session diff</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Compare two sessions to see regressions, fixes, and persistent issues.
        </p>
      </div>

      {/* Session selectors */}
      <Card>
        <CardContent className="flex flex-wrap items-end gap-4 p-5">
          <label className="flex-1 space-y-1 text-sm">
            <span className="text-muted-foreground">Base session (older / reference)</span>
            <Select value={baseId} onChange={(e) => setBaseId(e.target.value)}>
              <option value="">— select session —</option>
              {sessions.map((s) => {
                  const c = s.environment ? getClusterById(s.environment) : undefined;
                  return <option key={s.id} value={s.id}>{c ? `${c.flag} ` : ''}{s.goalName || s.id}</option>;
                })}
              </Select>
            </label>
            <ArrowLeftRight className="h-5 w-5 shrink-0 self-center text-muted-foreground" />
            <label className="flex-1 space-y-1 text-sm">
              <span className="text-muted-foreground">Compare session (newer / candidate)</span>
              <Select value={compareId} onChange={(e) => setCompareId(e.target.value)}>
              <option value="">— select session —</option>
              {sessions.map((s) => {
                  const c = s.environment ? getClusterById(s.environment) : undefined;
                  return <option key={s.id} value={s.id}>{c ? `${c.flag} ` : ''}{s.goalName || s.id}</option>;
                })}
            </Select>
          </label>
          <button
            onClick={runDiff}
            disabled={!baseId || !compareId || baseId === compareId || loading}
            className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground disabled:opacity-40"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Compare'}
          </button>
        </CardContent>
      </Card>

      {error && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm text-red-400">{error}</p>
      )}

      {diff && (
        <div className="space-y-6">
          {/* Health delta card */}
          <div className="grid gap-4 sm:grid-cols-4">
            {[
              {
                label: 'Regressions',
                value: diff.summary.regressionCount,
                color: diff.summary.regressionCount > 0 ? 'text-red-400' : 'text-emerald-400',
                icon: diff.summary.regressionCount > 0 ? TrendingDown : CheckCircle2,
                bg: diff.summary.regressionCount > 0 ? 'bg-red-500/10' : 'bg-emerald-500/10',
              },
              {
                label: 'Fixed',
                value: diff.summary.fixCount,
                color: 'text-emerald-400',
                icon: TrendingUp,
                bg: 'bg-emerald-500/10',
              },
              {
                label: 'Persistent',
                value: diff.summary.persistentCount,
                color: 'text-muted-foreground',
                icon: CheckCircle2,
                bg: 'bg-muted',
              },
              {
                label: 'Health delta',
                value: diff.summary.healthDelta > 0 ? `+${diff.summary.healthDelta}` : String(diff.summary.healthDelta),
                color: diff.summary.healthDelta >= 0 ? 'text-emerald-400' : 'text-red-400',
                icon: diff.summary.healthDelta >= 0 ? TrendingUp : TrendingDown,
                bg: diff.summary.healthDelta >= 0 ? 'bg-emerald-500/10' : 'bg-red-500/10',
              },
            ].map((card) => (
              <Card key={card.label}>
                <CardContent className="flex items-center gap-3 p-4">
                  <div className={`rounded-lg p-2 ${card.bg}`}>
                    <card.icon className={`h-5 w-5 ${card.color}`} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{card.label}</p>
                    <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Regressions */}
          {diff.regressions.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-red-400">
                  <TrendingDown className="h-4 w-4" />
                  Regressions ({diff.regressions.length}) — new issues in {diff.compareName}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {diff.regressions.map((item, i) => <DiffRow key={i} item={item} />)}
              </CardContent>
            </Card>
          )}

          {/* Fixes */}
          {diff.fixes.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-emerald-400">
                  <TrendingUp className="h-4 w-4" />
                  Fixed ({diff.fixes.length}) — resolved since {diff.baseName}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {diff.fixes.map((item, i) => <DiffRow key={i} item={item} />)}
              </CardContent>
            </Card>
          )}

          {/* Persistent */}
          {diff.persistent.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4" />
                  Persistent ({diff.persistent.length}) — unchanged between sessions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {diff.persistent.map((item, i) => <DiffRow key={i} item={item} />)}
              </CardContent>
            </Card>
          )}

          {diff.summary.regressionCount === 0 && diff.summary.fixCount === 0 && (
            <div className="rounded-lg border border-border py-12 text-center">
              <CheckCircle2 className="mx-auto mb-3 h-8 w-8 text-emerald-400" />
              <p className="text-sm font-medium">No changes detected between sessions.</p>
              <p className="mt-1 text-xs text-muted-foreground">All findings are identical across both sessions.</p>
            </div>
          )}
        </div>
      )}

      {!diff && !loading && (
        <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
          Select two sessions above and click Compare to see the diff.
        </div>
      )}
    </div>
  );
}

export default function SessionDiffPage() {
  return <Suspense><SessionDiffPageInner /></Suspense>;
}
