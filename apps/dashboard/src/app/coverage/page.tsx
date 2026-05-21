'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { fetchJson } from '@/lib/api';
import type { DashboardSession } from '@/lib/types';
import { Globe, Layers, Map, Monitor, User } from 'lucide-react';

function ProgressBar({ value }: { value: number }) {
  const pct = Math.min(100, Math.max(0, value));
  const color = pct >= 70 ? 'bg-emerald-500' : pct >= 40 ? 'bg-yellow-500' : 'bg-red-500';
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 overflow-hidden rounded-full bg-muted h-2">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="w-10 text-right text-xs font-semibold">{pct}%</span>
    </div>
  );
}

interface CoverageAgg {
  totalPages: number;
  totalInteractiveExplored: number;
  totalInteractiveSeen: number;
  avgCoverage: number;
  byBrowser: Record<string, number>;
  byPersona: Record<string, number>;
  allExploredAreas: string[];
  allUnexploredAreas: string[];
  sessionCount: number;
}

export default function CoveragePage() {
  const [agg, setAgg] = useState<CoverageAgg | null>(null);
  const [sessions, setSessions] = useState<DashboardSession[]>([]);

  useEffect(() => {
    fetchJson<DashboardSession[]>('/api/sessions').then((data) => {
      setSessions(data);
      const completed = data.filter((s) => s.coverage);
      if (!completed.length) { setAgg(null); return; }

      const byBrowser: Record<string, number> = {};
      const byPersona: Record<string, number> = {};
      const exploredSet = new Set<string>();
      const unexploredSet = new Set<string>();
      let totalPages = 0;
      let totalExplored = 0;
      let totalSeen = 0;
      let totalCovPct = 0;

      for (const s of completed) {
        const c = s.coverage!;
        totalPages += c.pagesVisited;
        totalExplored += c.interactiveElementsExplored;
        totalSeen += c.interactiveElementsSeen;
        totalCovPct += c.explorationPercentage;
        c.exploredAreas?.forEach((a) => exploredSet.add(a));
        c.unexploredAreas?.forEach((a) => unexploredSet.add(a));
        Object.entries(c.byBrowser ?? {}).forEach(([k, v]) => { byBrowser[k] = (byBrowser[k] ?? 0) + (v as number); });
        Object.entries(c.byPersona ?? {}).forEach(([k, v]) => { byPersona[k] = (byPersona[k] ?? 0) + (v as number); });
      }

      setAgg({
        totalPages,
        totalInteractiveExplored: totalExplored,
        totalInteractiveSeen: totalSeen,
        avgCoverage: Math.round(totalCovPct / completed.length),
        byBrowser,
        byPersona,
        allExploredAreas: Array.from(exploredSet),
        allUnexploredAreas: Array.from(unexploredSet).filter((a) => !exploredSet.has(a)),
        sessionCount: completed.length,
      });
    }).catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Coverage</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Aggregated exploration coverage across {sessions.length} session{sessions.length !== 1 ? 's' : ''}.
        </p>
      </div>

      {!agg ? (
        <div className="flex h-40 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border text-muted-foreground">
          <Map className="h-8 w-8 opacity-40" />
          <p className="text-sm">No coverage data available yet.</p>
        </div>
      ) : (
        <>
          {/* Summary cards */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Card>
              <CardContent className="flex items-center gap-4 p-5">
                <div className="rounded-lg bg-blue-500/10 p-2.5">
                  <Globe className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Pages visited</p>
                  <p className="text-2xl font-bold">{agg.totalPages}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-4 p-5">
                <div className="rounded-lg bg-emerald-500/10 p-2.5">
                  <Layers className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Elements explored</p>
                  <p className="text-2xl font-bold">{agg.totalInteractiveExplored} <span className="text-sm text-muted-foreground">/ {agg.totalInteractiveSeen}</span></p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-4 p-5">
                <div className="rounded-lg bg-primary/10 p-2.5">
                  <Map className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Avg coverage</p>
                  <p className="text-2xl font-bold">{agg.avgCoverage}%</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-4 p-5">
                <div className="rounded-lg bg-yellow-500/10 p-2.5">
                  <User className="h-5 w-5 text-yellow-400" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Sessions analysed</p>
                  <p className="text-2xl font-bold">{agg.sessionCount}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Per-session coverage */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Coverage per session</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {sessions.filter((s) => s.coverage).map((s) => (
                <div key={s.id} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <Link href={`/sessions/${encodeURIComponent(s.id)}`} className="truncate font-medium hover:text-primary hover:underline">
                      {s.goalName || s.id}
                    </Link>
                    <span className="ml-4 shrink-0 text-xs text-muted-foreground capitalize">{s.persona || 'unknown'}</span>
                  </div>
                  <ProgressBar value={s.coverage!.explorationPercentage} />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* By browser / persona */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Monitor className="h-4 w-4 text-muted-foreground" />
                  By browser
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {Object.entries(agg.byBrowser).length ? (
                  Object.entries(agg.byBrowser).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between text-sm">
                      <span className="capitalize">{k || 'Unknown'}</span>
                      <span className="font-semibold">{v} session{v !== 1 ? 's' : ''}</span>
                    </div>
                  ))
                ) : <p className="text-sm text-muted-foreground">No data.</p>}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <User className="h-4 w-4 text-muted-foreground" />
                  By persona
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {Object.entries(agg.byPersona).length ? (
                  Object.entries(agg.byPersona).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between text-sm">
                      <span className="capitalize">{k || 'Unknown'}</span>
                      <span className="font-semibold">{v} session{v !== 1 ? 's' : ''}</span>
                    </div>
                  ))
                ) : <p className="text-sm text-muted-foreground">No data.</p>}
              </CardContent>
            </Card>
          </div>

          {/* Area breakdown */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base text-emerald-400">Explored areas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {agg.allExploredAreas.length ? agg.allExploredAreas.map((a) => (
                    <span key={a} className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">{a}</span>
                  )) : <p className="text-sm text-muted-foreground">None recorded.</p>}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base text-orange-400">Unexplored areas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {agg.allUnexploredAreas.length ? agg.allUnexploredAreas.map((a) => (
                    <span key={a} className="rounded-full bg-orange-500/10 px-3 py-1 text-xs text-orange-300">{a}</span>
                  )) : <p className="text-sm text-muted-foreground">All areas covered.</p>}
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
