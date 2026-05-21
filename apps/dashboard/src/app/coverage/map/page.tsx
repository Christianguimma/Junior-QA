'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { fetchJson } from '@/lib/api';
import type { RouteRecord } from '@/lib/routeMap';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';

function RiskBar({ score }: { score: number }) {
  const color =
    score >= 70 ? 'bg-red-500' :
    score >= 40 ? 'bg-orange-500' :
    score >= 20 ? 'bg-yellow-500' : 'bg-emerald-500';
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
      <div className={`h-full rounded-full ${color} transition-all`} style={{ width: `${score}%` }} />
    </div>
  );
}

function SeverityDot({ severity }: { severity: RouteRecord['maxSeverity'] }) {
  const colors: Record<string, string> = {
    critical: 'bg-red-500',
    high: 'bg-orange-500',
    medium: 'bg-yellow-500',
    low: 'bg-blue-500',
    none: 'bg-muted-foreground/30',
  };
  return <span className={`inline-block h-2 w-2 rounded-full ${colors[severity] ?? 'bg-muted'}`} />;
}

interface RouteMapResponse {
  updatedAt: string;
  routes: RouteRecord[];
}

export default function CoverageMapPage() {
  const [data, setData] = useState<RouteMapResponse | null>(null);
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState<'all' | 'high' | 'medium' | 'low' | 'unvisited'>('all');

  function load() {
    fetchJson<RouteMapResponse>('/api/coverage/map').then(setData).catch(console.error);
  }
  useEffect(load, []);

  const routes = (data?.routes ?? []).filter((r) => {
    if (search && !r.path.toLowerCase().includes(search.toLowerCase())) return false;
    if (riskFilter === 'high' && r.riskScore < 60) return false;
    if (riskFilter === 'medium' && (r.riskScore < 30 || r.riskScore >= 60)) return false;
    if (riskFilter === 'low' && r.riskScore >= 30) return false;
    if (riskFilter === 'unvisited' && r.visitCount > 0) return false;
    return true;
  });

  const highRisk = (data?.routes ?? []).filter((r) => r.riskScore >= 60).length;
  const unvisited = (data?.routes ?? []).filter((r) => r.visitCount === 0).length;
  const totalFindings = (data?.routes ?? []).reduce((s, r) => s + r.findingCount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Exploration map</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Routes visited across all sessions with risk scores and finding coverage.
            {data?.updatedAt && (
              <span className="ml-2 text-xs opacity-60">Updated {new Date(data.updatedAt).toLocaleTimeString()}</span>
            )}
          </p>
        </div>
        <button onClick={load} className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-muted-foreground hover:bg-accent">
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-lg bg-blue-500/10 p-2.5">
              <Globe className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Routes tracked</p>
              <p className="text-2xl font-bold">{data?.routes.length ?? 0}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-lg bg-red-500/10 p-2.5">
              <ShieldAlert className="h-5 w-5 text-red-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">High risk</p>
              <p className="text-2xl font-bold text-red-400">{highRisk}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-lg bg-orange-500/10 p-2.5">
              <AlertTriangle className="h-5 w-5 text-orange-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total findings</p>
              <p className="text-2xl font-bold">{totalFindings}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter by path…"
          className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
        {(['all', 'high', 'medium', 'low', 'unvisited'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setRiskFilter(f)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              riskFilter === f
                ? 'bg-primary/15 text-primary'
                : 'border border-border text-muted-foreground hover:bg-accent'
            }`}
          >
            {f === 'all' ? 'All routes' : f === 'unvisited' ? 'Unvisited' : `${f} risk`}
          </button>
        ))}
      </div>

      {/* Route list */}
      {routes.length > 0 ? (
        <Card>
          <CardContent className="divide-y divide-border p-0">
            {routes.map((route) => (
              <div key={route.path} className="flex items-center gap-4 px-4 py-3">
                <div className="flex w-8 shrink-0 items-center justify-center">
                  <SeverityDot severity={route.maxSeverity} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate font-mono text-sm">{route.path}</p>
                    {route.findingCount > 0 && (
                      <Link
                        href={`/findings?search=${encodeURIComponent(route.path)}`}
                        className="shrink-0 text-xs text-primary hover:underline"
                      >
                        {route.findingCount} finding{route.findingCount !== 1 ? 's' : ''}
                      </Link>
                    )}
                  </div>
                  <RiskBar score={route.riskScore} />
                </div>
                <div className="flex shrink-0 items-center gap-4 text-xs text-muted-foreground">
                  <span>{route.visitCount}× visited</span>
                  <span>{route.sessionIds.length} session{route.sessionIds.length !== 1 ? 's' : ''}</span>
                  <span className={`font-semibold ${
                    route.riskScore >= 60 ? 'text-red-400' :
                    route.riskScore >= 30 ? 'text-orange-400' :
                    route.riskScore >= 10 ? 'text-yellow-400' : 'text-emerald-400'
                  }`}>
                    risk {route.riskScore}
                  </span>
                  {route.url && (
                    <a href={route.url} target="_blank" rel="noreferrer" className="text-primary hover:text-primary/80">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : (
        <div className="flex h-48 flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border text-muted-foreground">
          <CheckCircle2 className="h-8 w-8 opacity-30" />
          <p className="text-sm">
            {data?.routes.length === 0
              ? 'No routes tracked yet — run a session to populate the map.'
              : 'No routes match the current filter.'}
          </p>
        </div>
      )}
    </div>
  );
}
