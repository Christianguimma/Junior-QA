'use client';

import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { SeverityBadge, StatusBadge, Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { PageHeader } from '@/components/ui/page-header';
import { EmptyState } from '@/components/ui/empty-state';
import { SkeletonRow } from '@/components/ui/skeleton';
import { fetchJson, postJson } from '@/lib/api';
import type { DashboardFinding, DashboardSession } from '@/lib/types';
import { CLUSTERS } from '@/lib/clusters';
import {
  BrainCircuit,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  FileText,
  FlaskConical,
  Loader2,
  RotateCcw,
  Search,
  SlidersHorizontal,
  TriangleAlert,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ── Category colour map ──────────────────────────────────────────────────────
const CATEGORY_COLOR: Record<string, string> = {
  functional:      'bg-blue-500/10 text-blue-400',
  accessibility:   'bg-violet-500/10 text-violet-400',
  'console-error': 'bg-red-500/10 text-red-400',
  visual:          'bg-pink-500/10 text-pink-400',
  network:         'bg-cyan-500/10 text-cyan-400',
  security:        'bg-orange-500/10 text-orange-400',
  performance:     'bg-yellow-500/10 text-yellow-400',
};

function CategoryBadge({ category }: { category: string }) {
  const cls = CATEGORY_COLOR[category.toLowerCase()] ?? 'bg-muted text-muted-foreground';
  return (
    <span className={cn('inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-medium', cls)}>
      {category}
    </span>
  );
}

// ── Finding row: compact by default, expands on click ───────────────────────
function FindingRow({
  finding,
  sessionName,
}: {
  finding: DashboardFinding;
  sessionName?: string;
}) {
  const [open, setOpen] = useState(false);
  const [explaining, setExplaining] = useState(false);
  const [explanation, setExplanation] = useState('');
  const ChevronIcon = open ? ChevronDown : ChevronRight;

  async function explain() {
    setExplaining(true);
    try {
      const res = await postJson<{ explanation: string }>(`/api/findings/${finding.id}/explain`, {});
      setExplanation(res.explanation);
    } catch { setExplanation('Could not get explanation — check your AI provider settings.'); }
    setExplaining(false);
  }

  async function createTest() {
    const res = await fetchJson<{ presetUrl: string }>(`/api/findings/${finding.id}/generate-test`).catch(() => null);
    if (res?.presetUrl) window.open(res.presetUrl, '_blank');
  }

  function createTicketPdf() {
    const params = new URLSearchParams({ id: finding.id });
    window.open(`/api/findings/ticket-pdf?${params.toString()}`, '_blank');
  }

  return (
    <div id={`finding-${finding.id}`} className={cn('border-b border-border transition-colors last:border-none', open && 'bg-accent/30')}>
      <button
        className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-accent/50 focus-visible:bg-accent/50"
        onClick={() => setOpen((o) => !o)}
      >
        <ChevronIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground/40" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-medium text-foreground">{finding.title}</p>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
            <CategoryBadge category={finding.category} />
            {finding.isDuplicate ? (
              <Badge variant="warning" className="text-[10px]">Duplicate</Badge>
            ) : finding.duplicateCount && finding.duplicateCount > 1 ? (
              <Badge variant="info" className="text-[10px]">Original · {finding.duplicateCount - 1} duplicate{finding.duplicateCount - 1 === 1 ? '' : 's'}</Badge>
            ) : null}
            {finding.type && <span className="text-[11px] text-muted-foreground">{finding.type}</span>}
            {sessionName && (
              <span className="text-[11px] text-muted-foreground/60">· {sessionName}</span>
            )}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {finding.bugReportPath && (
            <Badge variant="info" className="hidden sm:inline-flex">AI</Badge>
          )}
          <StatusBadge status={finding.status} />
          <SeverityBadge severity={finding.severity} />
        </div>
      </button>

      {open && (
        <div className="border-t border-border bg-card px-4 py-3 text-[13px]">
          <div className="grid gap-3 sm:grid-cols-2">
            {finding.url && (
              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60">URL</p>
                <a
                  href={finding.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 truncate text-primary hover:underline"
                >
                  <span className="truncate">{finding.url}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              </div>
            )}
            <div>
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60">Session</p>
              <Link
                href={`/sessions/${encodeURIComponent(finding.sessionId)}`}
                className="text-primary hover:underline"
              >
                {sessionName || finding.sessionId}
              </Link>
            </div>
            {finding.environment && (
              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60">Environment</p>
                <span className="text-muted-foreground">{finding.environment}</span>
              </div>
            )}
            {(finding.isDuplicate || (finding.duplicateCount && finding.duplicateCount > 1)) && (
              <div className="sm:col-span-2 rounded-md border border-amber-500/20 bg-amber-500/5 p-3">
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                  Duplicate handling
                </p>
                {finding.isDuplicate ? (
                  <p className="text-muted-foreground">
                    Duplicate of{' '}
                    <Link
                      href={finding.duplicateOfSessionId ? `/sessions/${encodeURIComponent(finding.duplicateOfSessionId)}` : '#'}
                      className="font-medium text-amber-300 hover:underline"
                    >
                      {finding.duplicateOfTitle || 'original finding'}
                    </Link>
                    {finding.duplicateOfSessionId ? ` from session ${finding.duplicateOfSessionId}` : ''}.
                  </p>
                ) : (
                  <p className="text-muted-foreground">
                    Original finding. {finding.duplicateCount! - 1} duplicate report{finding.duplicateCount! - 1 === 1 ? '' : 's'} reference this issue.
                  </p>
                )}
              </div>
            )}
            {finding.description && (
              <div className="sm:col-span-2">
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60">Description</p>
                <p className="text-muted-foreground">{finding.description}</p>
              </div>
            )}
            {finding.reproductionSteps && finding.reproductionSteps.length > 0 && (
              <div className="sm:col-span-2">
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60">Steps to reproduce</p>
                <ol className="list-decimal space-y-0.5 pl-4 text-muted-foreground">
                  {finding.reproductionSteps.map((s, i) => <li key={i}>{s}</li>)}
                </ol>
              </div>
            )}
            {finding.bugReportPath && (
              <div className="sm:col-span-2">
                <Link href="/bug-reports" className="text-xs text-primary hover:underline">
                  View full bug report →
                </Link>
              </div>
            )}
          </div>

          {/* Action row */}
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3">
            <button
              onClick={explain}
              disabled={explaining}
              className="flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-[12px] font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors disabled:opacity-50"
            >
              {explaining ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <BrainCircuit className="h-3.5 w-3.5" />}
              {explaining ? 'Explaining…' : 'Explain with AI'}
            </button>
            <button
              onClick={createTest}
              className="flex items-center gap-1.5 rounded-md border border-violet-500/30 bg-violet-500/5 px-2.5 py-1.5 text-[12px] font-medium text-violet-400 hover:bg-violet-500/15 transition-colors"
            >
              <FlaskConical className="h-3.5 w-3.5" />
              Test this finding
            </button>
            <button
              onClick={createTicketPdf}
              className="flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/5 px-2.5 py-1.5 text-[12px] font-medium text-emerald-400 hover:bg-emerald-500/15 transition-colors"
            >
              <FileText className="h-3.5 w-3.5" />
              Create Jira PDF
            </button>
          </div>

          {/* AI explanation */}
          {explanation && (
            <div className="mt-3 rounded-lg border border-blue-500/20 bg-blue-500/5 p-3 text-[12px] text-muted-foreground whitespace-pre-wrap leading-relaxed">
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-blue-400">AI Explanation</p>
              {explanation}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ── Filters ──────────────────────────────────────────────────────────────────
const EMPTY_FILTERS = {
  search:      '',
  severity:    'all',
  category:    'all',
  sessionId:   'all',
  type:        'all',
  status:      'all',
  environment: 'all',
  persona:     'all',
  source:      'all',
};

// ── Page ─────────────────────────────────────────────────────────────────────
export default function FindingsPage() {
  const [findings, setFindings] = useState<DashboardFinding[]>([]);
  const [sessions, setSessions] = useState<DashboardSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [groupByCategory, setGroupByCategory] = useState(false);
  const [filters, setFilters] = useState({ ...EMPTY_FILTERS });
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchJson<DashboardSession[]>('/api/sessions').then(setSessions).catch(console.error);
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v && v !== 'all' && k !== 'search') params.set(k, v);
    });
    if (filters.search) params.set('search', filters.search);
    fetchJson<DashboardFinding[]>(`/api/findings?${params}`)
      .then(setFindings)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [filters]);

  // ⌘K / Ctrl+K focuses the search box
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  function set(k: keyof typeof filters, v: string) {
    setFilters((f) => ({ ...f, [k]: v }));
  }

  function resetFilters() {
    setFilters({ ...EMPTY_FILTERS });
  }

  const sessionMap = useMemo(
    () => Object.fromEntries(sessions.map((s) => [s.id, s.goalName ?? s.id])),
    [sessions],
  );
  const uniqueTypes = useMemo(
    () => [...new Set(findings.map((f) => f.type).filter(Boolean))],
    [findings],
  );
  const uniquePersonas = useMemo(
    () => [...new Set(findings.map((f) => f.persona).filter(Boolean))],
    [findings],
  );
  const activeFilterCount = useMemo(
    () =>
      Object.entries(filters).filter(([k, v]) => k !== 'search' && v !== 'all').length +
      (filters.search ? 1 : 0),
    [filters],
  );
  const criticalHigh = useMemo(
    () => findings.filter((f) => f.severity === 'critical' || f.severity === 'high').length,
    [findings],
  );

  return (
    <div className="space-y-4">
      <PageHeader
        title="Findings"
        description={
          findings.length > 0
            ? `${findings.length} finding${findings.length !== 1 ? 's' : ''}${criticalHigh > 0 ? ` · ${criticalHigh} high/critical` : ''}`
            : undefined
        }
        meta={
          criticalHigh > 0 ? (
            <span className="inline-flex items-center gap-1 rounded bg-red-500/10 px-1.5 py-0.5 text-[11px] font-medium text-red-400">
              <TriangleAlert className="h-3 w-3" />
              {criticalHigh} critical
            </span>
          ) : undefined
        }
      />

      {/* ── Sticky filter strip ─────────────────────────────────────────── */}
      <div className="sticky top-0 z-10 -mx-6 border-b border-border bg-background/95 px-6 py-2.5 backdrop-blur-sm">
        <div className="flex flex-wrap items-center gap-2">
          {/* Search */}
          <div className="relative min-w-[180px] flex-1">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground/60" />
            <Input
              ref={searchRef}
              placeholder="Search findings…"
              value={filters.search}
              onChange={(e) => set('search', e.target.value)}
              className="pl-8"
            />
          </div>

          <Select value={filters.severity} onChange={(e) => set('severity', e.target.value)} className="w-36">
            <option value="all">Any severity</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </Select>

          <Select value={filters.status} onChange={(e) => set('status', e.target.value)} className="w-36">
            <option value="all">Any status</option>
            <option value="new">New</option>
            <option value="confirmed">Confirmed</option>
            <option value="needs-review">Needs review</option>
            <option value="false-positive">False positive</option>
            <option value="ignored">Ignored</option>
          </Select>

          <button
            onClick={() => setShowAdvanced((x) => !x)}
            className={cn(
              'flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-[13px] transition-colors',
              showAdvanced
                ? 'border-primary/40 bg-primary/10 text-primary'
                : 'text-muted-foreground hover:bg-accent',
            )}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters
            {activeFilterCount > 0 && (
              <span className="rounded bg-primary/20 px-1 text-[11px] font-semibold">{activeFilterCount}</span>
            )}
          </button>

          {activeFilterCount > 0 && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-[13px] text-muted-foreground hover:bg-accent"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear
            </button>
          )}
        </div>

        {/* Advanced filters */}
        {showAdvanced && (
          <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-border pt-2">
            <Select value={filters.sessionId} onChange={(e) => set('sessionId', e.target.value)} className="w-44">
              <option value="all">All sessions</option>
              {sessions.map((s) => (
                <option key={s.id} value={s.id}>{s.goalName || s.id}</option>
              ))}
            </Select>
            <Select value={filters.category} onChange={(e) => set('category', e.target.value)} className="w-36">
              <option value="all">Any category</option>
              <option value="functional">Functional</option>
              <option value="accessibility">Accessibility</option>
              <option value="console-error">Console error</option>
              <option value="visual">Visual</option>
              <option value="network">Network</option>
              <option value="security">Security</option>
              <option value="performance">Performance</option>
            </Select>
            {uniqueTypes.length > 0 && (
              <Select value={filters.type} onChange={(e) => set('type', e.target.value)} className="w-36">
                <option value="all">Any type</option>
                {uniqueTypes.map((t) => <option key={t} value={t!}>{t}</option>)}
              </Select>
            )}
            <Select value={filters.environment} onChange={(e) => set('environment', e.target.value)} className="w-40">
              <option value="all">Any cluster</option>
              {CLUSTERS.map((c) => (
                <option key={c.id} value={c.id}>{c.flag} {c.name}</option>
              ))}
            </Select>
            {uniquePersonas.length > 0 && (
              <Select value={filters.persona} onChange={(e) => set('persona', e.target.value)} className="w-36">
                <option value="all">Any persona</option>
                {uniquePersonas.map((p) => <option key={p} value={p!}>{p}</option>)}
              </Select>
            )}
            <Select value={filters.source} onChange={(e) => set('source', e.target.value)} className="w-36">
              <option value="all">Any source</option>
              <option value="ai">AI-generated</option>
              <option value="manual">User-triggered</option>
            </Select>
          </div>
        )}
      </div>

      {/* ── Group-by toggle ──────────────────────────────────────────────── */}
      <div className="flex items-center justify-end gap-2">
        <button
          onClick={() => setGroupByCategory((v) => !v)}
          className={cn(
            'flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[12px] font-medium transition-colors',
            groupByCategory
              ? 'border-primary/30 bg-primary/5 text-primary'
              : 'border-border text-muted-foreground hover:bg-accent hover:text-foreground',
          )}
        >
          <BrainCircuit className="h-3.5 w-3.5" />
          Group by root cause
        </button>
      </div>

      {/* ── Findings table ──────────────────────────────────────────────── */}
      {groupByCategory ? (
        /* Grouped view */
        <div className="space-y-3">
          {Object.entries(
            findings.reduce<Record<string, DashboardFinding[]>>((acc, f) => {
              const key = f.category || 'other';
              if (!acc[key]) acc[key] = [];
              acc[key].push(f);
              return acc;
            }, {}),
          ).sort(([, a], [, b]) => b.length - a.length).map(([cat, catFindings]) => (
            <div key={cat} className="overflow-hidden rounded-lg border border-border">
              <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-4 py-2">
                <CategoryBadge category={cat} />
                <span className="text-[11px] text-muted-foreground">{catFindings.length} finding{catFindings.length !== 1 ? 's' : ''}</span>
              </div>
              {catFindings.map((f) => (
                <FindingRow key={f.id} finding={f} sessionName={sessionMap[f.sessionId]} />
              ))}
            </div>
          ))}
        </div>
      ) : (
      <div className="overflow-hidden rounded-lg border border-border">
        {/* Column header */}
        <div className="flex items-center gap-3 border-b border-border bg-muted/30 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60">
          <span className="w-3.5" />
          <span className="flex-1">Finding</span>
          <span className="hidden w-16 text-right sm:block">Source</span>
          <span className="hidden w-24 text-right sm:block">Status</span>
          <span className="w-16 text-right">Severity</span>
        </div>

        {loading ? (
          Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} cols={4} />)
        ) : findings.length > 0 ? (
          findings.map((f) => (
            <FindingRow key={f.id} finding={f} sessionName={sessionMap[f.sessionId]} />
          ))
        ) : (
          <EmptyState
            compact
            icon={<TriangleAlert className="h-4 w-4" />}
            title="No findings match the current filters"
            action={
              activeFilterCount > 0 ? (
                <button
                  onClick={resetFilters}
                  className="text-xs text-primary hover:underline"
                >
                  Clear filters
                </button>
              ) : undefined
            }
          />
        )}
      </div>
      )}
    </div>
  );
}
