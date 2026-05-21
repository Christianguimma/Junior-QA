'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { SeverityBadge } from '@/components/ui/badge';
import { PageHeader } from '@/components/ui/page-header';
import { ScreenshotGallery } from '@/components/session/screenshot-gallery';
import { VideoPlayer } from '@/components/session/video-player';
import { cn } from '@/lib/utils';
import { fetchJson } from '@/lib/api';
import type { BugReportConsoleLog, BugReportNetworkEvent, DashboardBugReport } from '@/lib/types';
import {
  ArrowLeft,
  Bug,
  ChevronRight,
  Copy,
  ExternalLink,
  FileText,
  Film,
  Image as ImageIcon,
  Monitor,
  Network,
  Terminal,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Layers,
  FlaskConical,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

// ─── Sub-components ──────────────────────────────────────────────────────────

function Section({
  icon: Icon,
  title,
  children,
  defaultOpen = true,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-border rounded-md overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-2 px-4 py-2.5 text-left bg-muted/30 hover:bg-muted/50 transition-colors"
      >
        <Icon className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
        <span className="flex-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</span>
        {open ? <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" /> : <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />}
      </button>
      {open && <div className="px-4 py-3">{children}</div>}
    </div>
  );
}

function MetaRow({ label, value }: { label: string; value: React.ReactNode }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-2 text-xs">
      <span className="w-36 shrink-0 text-muted-foreground">{label}</span>
      <span className="text-foreground font-medium break-all">{value}</span>
    </div>
  );
}

function ConsoleBadge({ level }: { level: BugReportConsoleLog['level'] }) {
  const cls = {
    error: 'bg-red-500/15 text-red-400 border-red-500/30',
    warn: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
    info: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    log: 'bg-muted text-muted-foreground border-border',
  }[level] || 'bg-muted text-muted-foreground border-border';
  return (
    <span className={cn('inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-mono font-bold leading-none', cls)}>
      {level.toUpperCase()}
    </span>
  );
}

function StatusCode({ status }: { status?: number }) {
  if (!status) return <span className="text-muted-foreground font-mono text-xs">—</span>;
  const cls = status >= 500 ? 'text-red-400' : status >= 400 ? 'text-orange-400' : status >= 300 ? 'text-yellow-400' : 'text-emerald-400';
  return <span className={cn('font-mono text-xs font-bold', cls)}>{status}</span>;
}

/** Resolve a raw screenshot path to an API-served URL. */
function resolveScreenshotUrl(src: string, sessionId?: string): string {
  if (src.startsWith('/') || src.startsWith('http')) return src;
  if (sessionId) return `/api/sessions/${sessionId}/snapshots?file=${encodeURIComponent(src)}`;
  return src;
}

/** Resolve a raw video path to an API-served URL. */
function resolveVideoUrl(src: string, sessionId?: string): string {
  if (src.startsWith('/api/')) return src;
  if (sessionId) return `/api/sessions/${sessionId}/video?serve=${encodeURIComponent(src.split('/').pop() ?? '')}`;
  return src;
}

function BugReportVideoPlayer({ src, sessionId }: { src: string; sessionId?: string }) {
  return <VideoPlayer src={resolveVideoUrl(src, sessionId)} label="Session recording" />;
}

function BugReportScreenshotGallery({ screenshots, sessionId }: { screenshots: string[]; sessionId?: string }) {
  if (!screenshots.length) {
    return <p className="text-xs text-muted-foreground">No screenshots captured for this finding.</p>;
  }
  const resolved = screenshots.map((s, i) => ({
    url: resolveScreenshotUrl(s, sessionId),
    label: `Screenshot ${i + 1}`,
  }));
  return <ScreenshotGallery screenshots={resolved} />;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
      className="ml-auto flex items-center gap-1 rounded px-2 py-0.5 text-[11px] text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
    >
      <Copy className="h-3 w-3" />
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}

function BugDetail({ report }: { report: DashboardBugReport }) {
  const hasVideo = Boolean(report.videoPath);
  const hasScreenshots = (report.screenshots?.length || 0) > 0;
  const hasConsoleLogs = (report.consoleLogs?.length || 0) > 0;
  const hasFailedRequests = (report.failedRequests?.length || 0) > 0;
  const hasNetworkActivity = (report.allNetworkEvents?.length || 0) > 0;
  const hasGeneratedTests = (report.generatedTestRefs?.length || 0) > 0;
  const hasAiNotes = Boolean(report.aiProbableCause);

  return (
    <div className="space-y-3 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 200px)' }}>
      {/* Header */}
      <div className="border-b border-border pb-4">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-sm font-semibold leading-snug text-foreground">{report.title}</h2>
          <SeverityBadge severity={report.severity} />
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {report.category && (
            <span className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">{report.category}</span>
          )}
          {report.reproducibilityConfidence && (
            <span className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">
              Confidence: {report.reproducibilityConfidence}
            </span>
          )}
          {report.sessionId && (
            <Link
              href={`/sessions/${report.sessionId}`}
              className="rounded bg-primary/10 px-2 py-0.5 text-xs text-primary hover:bg-primary/20 transition-colors"
            >
              Session →
            </Link>
          )}
          {report.url && report.url !== 'Unknown' && (
            <a href={report.url} target="_blank" rel="noreferrer"
              className="flex items-center gap-1 text-xs text-primary hover:underline">
              Open URL <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>

      {/* Summary */}
      {report.summary && (
        <div>
          <p className="text-xs leading-relaxed text-muted-foreground">{report.summary}</p>
        </div>
      )}

      {/* Environment & Browser */}
      <Section icon={Monitor} title="Environment & Browser">
        <div className="space-y-1.5">
          <MetaRow label="Environment" value={report.environment} />
          <MetaRow label="Browser" value={report.browser} />
          <MetaRow label="Viewport" value={report.viewport} />
          <MetaRow label="Persona" value={report.persona} />
          <MetaRow label="URL" value={report.url && report.url !== 'Unknown' ? (
            <a href={report.url} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-primary hover:underline">
              {report.url} <ExternalLink className="h-3 w-3" />
            </a>
          ) : report.url} />
        </div>
      </Section>

      {/* Timestamps */}
      <Section icon={Clock} title="Timestamps" defaultOpen={false}>
        <div className="space-y-1.5">
          <MetaRow label="Session started" value={report.sessionStartedAt ? new Date(report.sessionStartedAt).toLocaleString() : undefined} />
          <MetaRow label="Issue discovered" value={report.discoveredAt ? new Date(report.discoveredAt).toLocaleString() : undefined} />
          <MetaRow label="Step" value={report.stepIndex !== undefined ? `#${report.stepIndex + 1}` : undefined} />
        </div>
        {!report.sessionStartedAt && !report.discoveredAt && (
          <p className="text-xs text-muted-foreground">Timestamps not available for this report.</p>
        )}
      </Section>

      {/* Steps to reproduce */}
      <Section icon={Layers} title="Steps to Reproduce">
        {report.reproductionSteps?.length > 0 ? (
          <div className="relative">
            <ol className="space-y-2 pl-1">
              {report.reproductionSteps.map((step, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">{i + 1}</span>
                  <span className="text-foreground leading-relaxed pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
            <CopyButton text={report.reproductionSteps.map((s, i) => `${i + 1}. ${s}`).join('\n')} />
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">No reproduction steps were captured.</p>
        )}
      </Section>

      {/* Expected vs Actual */}
      <div className="grid gap-3 sm:grid-cols-2">
        {report.expectedResult && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Expected</span>
            </div>
            <p className="rounded-md bg-emerald-500/8 border border-emerald-500/20 px-3 py-2.5 text-xs text-emerald-300 leading-relaxed">
              {report.expectedResult}
            </p>
          </div>
        )}
        {report.actualResult && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <XCircle className="h-3.5 w-3.5 text-red-400" />
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Actual</span>
            </div>
            <p className="rounded-md bg-red-500/8 border border-red-500/20 px-3 py-2.5 text-xs text-red-300 leading-relaxed">
              {report.actualResult}
            </p>
          </div>
        )}
      </div>

      {/* Video */}
      <Section icon={Film} title={`Video Recording${!hasVideo ? ' — Not available' : ''}`} defaultOpen={hasVideo}>
        {hasVideo
          ? <BugReportVideoPlayer src={report.videoPath!} sessionId={report.sessionId} />
          : (
            <div className="rounded-md border border-dashed border-border px-4 py-5 text-center">
              <Film className="mx-auto mb-2 h-7 w-7 text-muted-foreground/40" />
              <p className="text-xs text-muted-foreground">No video recorded for this session.</p>
              <p className="mt-1 text-xs text-muted-foreground/60">Enable <strong>Screenshot capture</strong> in Advanced Settings to record sessions.</p>
            </div>
          )
        }
      </Section>

      {/* Screenshots */}
      <Section icon={ImageIcon} title={`Screenshots (${report.screenshots?.length || 0})`} defaultOpen={hasScreenshots}>
        <BugReportScreenshotGallery screenshots={report.screenshots ?? []} sessionId={report.sessionId} />
      </Section>

      {/* Console Logs */}
      <Section icon={Terminal} title={`Console Logs (${report.consoleLogs?.length || 0})`} defaultOpen={hasConsoleLogs} >
        {hasConsoleLogs ? (
          <div className="space-y-1.5">
            {report.consoleLogs.map((log, i) => (
              <div key={i} className="flex items-start gap-2 rounded-md bg-muted/50 px-3 py-2 font-mono text-[11px]">
                <ConsoleBadge level={log.level} />
                <div className="min-w-0 flex-1">
                  <p className="break-all text-foreground">{log.text}</p>
                  {log.location && <p className="mt-0.5 text-muted-foreground">at {log.location}</p>}
                  {log.timestamp && <p className="mt-0.5 text-muted-foreground/60">{log.timestamp}</p>}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">No console logs captured at this step.</p>
        )}
      </Section>

      {/* Failed Network Requests */}
      <Section icon={Network} title={`Failed Requests (${report.failedRequests?.length || 0})`} defaultOpen={hasFailedRequests}>
        {hasFailedRequests ? (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="pb-1.5 pr-3 font-medium">Method</th>
                  <th className="pb-1.5 pr-3 font-medium">URL</th>
                  <th className="pb-1.5 pr-3 font-medium">Status</th>
                  <th className="pb-1.5 font-medium">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {report.failedRequests.map((req, i) => (
                  <tr key={i} className="text-foreground">
                    <td className="py-1.5 pr-3 font-mono font-bold text-orange-400">{req.method}</td>
                    <td className="py-1.5 pr-3 max-w-[200px] truncate font-mono" title={req.url}>{req.url}</td>
                    <td className="py-1.5 pr-3"><StatusCode status={req.status} /></td>
                    <td className="py-1.5 text-muted-foreground">{req.responseTimeMs ? `${req.responseTimeMs}ms` : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">No failed network requests at this step.</p>
        )}
      </Section>

      {/* All network activity */}
      {hasNetworkActivity && (
        <Section icon={Network} title={`All Network Activity (${report.allNetworkEvents?.length || 0} requests)`} defaultOpen={false}>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="pb-1.5 pr-3 font-medium">Method</th>
                  <th className="pb-1.5 pr-3 font-medium">URL</th>
                  <th className="pb-1.5 pr-3 font-medium">Status</th>
                  <th className="pb-1.5 font-medium">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {report.allNetworkEvents!.map((req, i) => (
                  <tr key={i}>
                    <td className="py-1.5 pr-3 font-mono font-bold text-muted-foreground">{req.method}</td>
                    <td className="py-1.5 pr-3 max-w-[200px] truncate font-mono text-foreground/70" title={req.url}>{req.url}</td>
                    <td className="py-1.5 pr-3"><StatusCode status={req.status} /></td>
                    <td className="py-1.5 text-muted-foreground">{req.responseTimeMs ? `${req.responseTimeMs}ms` : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}

      {/* Suspected Cause */}
      {report.suspectedRootCause && (
        <Section icon={AlertTriangle} title="Suspected Cause" defaultOpen={false}>
          <p className="text-xs text-foreground leading-relaxed">{report.suspectedRootCause}</p>
          {report.recommendation && (
            <div className="mt-3 rounded-md bg-primary/8 border border-primary/20 px-3 py-2.5">
              <p className="text-xs font-semibold text-primary mb-1">Recommendation</p>
              <p className="text-xs text-foreground/80">{report.recommendation}</p>
            </div>
          )}
        </Section>
      )}

      {/* AI Investigation Notes */}
      {hasAiNotes && (
        <Section icon={FlaskConical} title="AI Investigation Notes" defaultOpen={false}>
          <div className="space-y-1.5">
            <MetaRow label="Probable cause" value={report.aiProbableCause} />
            <MetaRow label="Impacted area" value={report.aiImpactedFunctionality} />
            <MetaRow label="Suspected owner" value={report.aiSuspectedOwnership} />
          </div>
        </Section>
      )}

      {/* Generated Tests */}
      {hasGeneratedTests && (
        <Section icon={FlaskConical} title={`Generated Tests (${report.generatedTestRefs?.length || 0})`} defaultOpen={false}>
          <ul className="space-y-1">
            {report.generatedTestRefs!.map((ref, i) => (
              <li key={i} className="rounded bg-muted/50 px-3 py-1.5 font-mono text-[11px] text-muted-foreground break-all">
                {ref}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Raw Markdown */}
      <Section icon={FileText} title="Raw Markdown" defaultOpen={false}>
        <pre className="overflow-auto rounded-md bg-muted p-3 text-[11px] leading-relaxed text-muted-foreground" style={{ maxHeight: 300 }}>
          {report.markdown}
        </pre>
      </Section>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

function BugReportsPageInner() {
  const searchParams = useSearchParams();
  const sessionFilter = searchParams.get('session');

  const [reports, setReports] = useState<DashboardBugReport[]>([]);
  const [selected, setSelected] = useState<DashboardBugReport | null>(null);
  const [search, setSearch] = useState('');
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchJson<DashboardBugReport[]>('/api/bug-reports').then((data) => {
      const filtered = sessionFilter ? data.filter((r) => r.sessionId === sessionFilter) : data;
      setReports(filtered);
      setSelected(filtered[0] || null);
    }).catch(console.error);
  }, [sessionFilter]);

  const displayed = search
    ? reports.filter((r) =>
        r.title.toLowerCase().includes(search.toLowerCase()) ||
        r.category.toLowerCase().includes(search.toLowerCase()) ||
        r.environment?.toLowerCase().includes(search.toLowerCase()),
      )
    : reports;

  const bySeverity = (s: string) =>
    ['critical', 'high', 'medium', 'low'].indexOf(s) ?? 99;

  const sorted = [...displayed].sort((a, b) => bySeverity(a.severity) - bySeverity(b.severity));

  return (
    <div className="flex h-[calc(100vh-var(--header-height,44px))] flex-col gap-4 overflow-hidden">
      {/* Page header */}
      <div className="flex-none">
        {sessionFilter && (
          <Link href="/bug-reports" className="mb-2 inline-flex items-center gap-1 text-[13px] text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" /> All bug reports
          </Link>
        )}
        <PageHeader
          title="Bug Reports"
          description={`${reports.length} report${reports.length !== 1 ? 's' : ''}${sessionFilter ? ` · session ${sessionFilter}` : ''}`}
        />
      </div>

      {/* Content */}
      <div className="flex min-h-0 flex-1 gap-4">
        {/* List panel */}
        <div ref={listRef} className="flex w-72 shrink-0 flex-col gap-2 overflow-y-auto">
          <input
            type="search"
            placeholder="Filter reports…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-8 w-full rounded-md border border-border bg-muted/30 px-3 text-xs text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {sorted.map((report) => (
            <button
              key={report.id}
              onClick={() => setSelected(report)}
              className={cn(
                'flex w-full items-start gap-2.5 rounded-md border p-2.5 text-left transition-colors',
                selected?.id === report.id
                  ? 'border-primary/40 bg-primary/5'
                  : 'border-border hover:bg-accent',
              )}
            >
              <Bug className={cn('mt-0.5 h-3.5 w-3.5 shrink-0',
                report.severity === 'critical' ? 'text-red-400' :
                report.severity === 'high' ? 'text-orange-400' :
                report.severity === 'medium' ? 'text-yellow-400' : 'text-blue-400',
              )} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-foreground">{report.title}</p>
                <div className="mt-1 flex items-center gap-1.5">
                  <SeverityBadge severity={report.severity} />
                  {report.environment && (
                    <span className="truncate text-[11px] text-muted-foreground">{report.environment}</span>
                  )}
                </div>
                <div className="mt-1 flex items-center gap-2 text-[10px] text-muted-foreground">
                  {report.browser && <span>{report.browser}</span>}
                  {report.discoveredAt && (
                    <span>{new Date(report.discoveredAt).toLocaleDateString()}</span>
                  )}
                  {report.videoPath && <span title="Video available"><Film className="h-3 w-3 text-blue-400" /></span>}
                  {(report.screenshots?.length || 0) > 0 && <span title={`${report.screenshots!.length} screenshot(s)`}><ImageIcon className="h-3 w-3 text-purple-400" /></span>}
                </div>
              </div>
              <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            </button>
          ))}

          {!sorted.length && (
            <div className="flex h-32 flex-col items-center justify-center gap-2 rounded-md border border-dashed border-border text-muted-foreground">
              <Bug className="h-5 w-5 opacity-40" />
              <p className="text-xs">{search ? 'No matching reports.' : 'No bug reports yet.'}</p>
            </div>
          )}
        </div>

        {/* Detail panel */}
        <div className="min-w-0 flex-1 overflow-y-auto rounded-md border border-border p-4">
          {selected
            ? <BugDetail report={selected} />
            : (
              <div className="flex h-full items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <Bug className="mx-auto mb-2 h-8 w-8 opacity-30" />
                  <p className="text-sm">Select a report to view details.</p>
                </div>
              </div>
            )
          }
        </div>
      </div>
    </div>
  );
}

export default function BugReportsPage() {
  return (
    <Suspense>
      <BugReportsPageInner />
    </Suspense>
  );
}
