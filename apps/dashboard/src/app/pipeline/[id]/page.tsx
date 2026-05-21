'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  CheckCircle2,
  XCircle,
  Loader2,
  Clock,
  ArrowLeft,
  Download,
  FileText,
  Play,
  Wand2,
  FlaskConical,
  Stethoscope,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  RotateCcw,
  Code2,
  X,
} from 'lucide-react';
import type { PipelineRun, PipelineStepRecord } from '@/lib/types';
import { Button } from '@/components/ui/button';

// ─── Step icons & colours ─────────────────────────────────────────────────────

const STEP_META: Record<string, { icon: React.ReactNode; colour: string }> = {
  plan:     { icon: <FileText className="w-4 h-4" />,       colour: 'text-blue-400' },
  explore:  { icon: <FlaskConical className="w-4 h-4" />,   colour: 'text-violet-400' },
  generate: { icon: <Wand2 className="w-4 h-4" />,          colour: 'text-amber-400' },
  execute:  { icon: <Play className="w-4 h-4" />,           colour: 'text-green-400' },
  heal:     { icon: <Stethoscope className="w-4 h-4" />,    colour: 'text-pink-400' },
};

const RETRYABLE_FROM: Record<string, string> = {
  plan:     'plan',
  explore:  'plan',
  generate: 'generate',
  execute:  'execute',
  heal:     'execute',
};

function StepStatus({ status }: { status: PipelineStepRecord['status'] }) {
  switch (status) {
    case 'done':    return <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />;
    case 'failed':  return <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" />;
    case 'running': return <Loader2 className="w-5 h-5 text-blue-400 animate-spin flex-shrink-0" />;
    case 'skipped': return <CheckCircle2 className="w-5 h-5 text-muted-foreground/40 flex-shrink-0" />;
    default:        return <Clock className="w-5 h-5 text-muted-foreground/40 flex-shrink-0" />;
  }
}

function duration(start?: string, end?: string): string {
  if (!start) return '';
  const s = new Date(start).getTime();
  const e = end ? new Date(end).getTime() : Date.now();
  const diff = Math.round((e - s) / 1000);
  if (diff < 60) return `${diff}s`;
  return `${Math.floor(diff / 60)}m ${diff % 60}s`;
}

// ─── Step card ────────────────────────────────────────────────────────────────

function StepCard({
  step,
  pipelineId,
  isActive,
  pipelineStatus,
  onRetry,
}: {
  step: PipelineStepRecord;
  pipelineId: string;
  isActive: boolean;
  pipelineStatus: PipelineRun['status'];
  onRetry: (stepName: string) => void;
}) {
  const [expanded, setExpanded] = useState(isActive || step.status === 'failed');
  const meta = STEP_META[step.name] || { icon: null, colour: '' };
  const logsRef = useRef<HTMLDivElement>(null);
  const [retrying, setRetrying] = useState(false);

  useEffect(() => {
    if (isActive) setExpanded(true);
  }, [isActive]);

  useEffect(() => {
    if (expanded && logsRef.current) {
      logsRef.current.scrollTop = logsRef.current.scrollHeight;
    }
  }, [step.logs, expanded]);

  async function handleRetry() {
    const retryFrom = RETRYABLE_FROM[step.name] || step.name;
    setRetrying(true);
    try {
      await fetch(`/api/pipeline/${pipelineId}/retry-step`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stepName: retryFrom }),
      });
      onRetry(retryFrom);
    } finally {
      setRetrying(false);
    }
  }

  const canRetry = step.status === 'failed' && (pipelineStatus === 'failed' || pipelineStatus === 'done' || pipelineStatus === 'running');

  return (
    <div
      className={`rounded-lg border transition-colors ${
        step.status === 'running'
          ? 'border-blue-500/40 bg-blue-500/5'
          : step.status === 'failed'
          ? 'border-red-500/40 bg-red-500/5'
          : step.status === 'done'
          ? 'border-border bg-card'
          : 'border-border/50 bg-card/50 opacity-60'
      }`}
    >
      <div className="flex items-center gap-3 px-4 py-3">
        <StepStatus status={step.status} />
        <span className={`${meta.colour} flex-shrink-0`}>{meta.icon}</span>

        <button
          className="flex-1 flex items-center gap-2 text-left"
          onClick={() => setExpanded((v) => !v)}
          disabled={step.status === 'pending'}
        >
          <span className="font-medium text-sm">{step.label}</span>
          {step.summary && (
            <span className="text-xs text-muted-foreground truncate max-w-[240px] hidden sm:block">
              {step.summary}
            </span>
          )}
        </button>

        {step.startedAt && (
          <span className="text-xs text-muted-foreground flex-shrink-0">
            {duration(step.startedAt, step.endedAt)}
          </span>
        )}

        {canRetry && (
          <button
            onClick={handleRetry}
            disabled={retrying}
            title={`Retry from ${RETRYABLE_FROM[step.name] || step.name}`}
            className="flex items-center gap-1 px-2 py-1 rounded text-xs border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors disabled:opacity-50 flex-shrink-0"
          >
            {retrying
              ? <Loader2 className="w-3 h-3 animate-spin" />
              : <RotateCcw className="w-3 h-3" />
            }
            Retry
          </button>
        )}

        {step.status !== 'pending' && (
          <button onClick={() => setExpanded((v) => !v)}>
            {expanded
              ? <ChevronDown className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
              : <ChevronRight className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
            }
          </button>
        )}
      </div>

      {expanded && step.logs.length > 0 && (
        <div className="px-4 pb-4">
          <div
            ref={logsRef}
            className="rounded-md bg-background border border-border p-3 max-h-52 overflow-y-auto font-mono text-xs text-muted-foreground space-y-0.5 scroll-smooth"
          >
            {step.logs.map((log, i) => (
              <div key={i} className={
                log.includes('✓') ? 'text-green-400' :
                log.includes('✗') || log.includes('error') ? 'text-red-400' :
                log.includes('⚠') ? 'text-amber-400' :
                ''
              }>
                {log}
              </div>
            ))}
          </div>
          {step.artifactPath && (
            <p className="mt-2 text-xs text-muted-foreground">
              Artifact: <span className="font-mono text-foreground/70 truncate">{step.artifactPath}</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Spec preview modal ───────────────────────────────────────────────────────

function SpecModal({ code, onClose }: { code: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div
        className="w-full max-w-3xl rounded-xl border border-border bg-[#0d0d0f] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Code2 className="w-4 h-4 text-amber-400" />
            Generated Playwright spec
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
        <pre className="p-4 text-xs font-mono text-green-300/80 overflow-auto max-h-[70vh] leading-relaxed">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}

// ─── Overall pipeline status badge ───────────────────────────────────────────

function PipelineBadge({ status }: { status: PipelineRun['status'] }) {
  const map = {
    pending: 'bg-muted text-muted-foreground',
    running: 'bg-blue-500/15 text-blue-400 border border-blue-500/30',
    done:    'bg-green-500/15 text-green-400 border border-green-500/30',
    failed:  'bg-red-500/15 text-red-400 border border-red-500/30',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${map[status]}`}>
      {status === 'running' && <Loader2 className="w-3 h-3 animate-spin" />}
      {status === 'done'    && <CheckCircle2 className="w-3 h-3" />}
      {status === 'failed'  && <XCircle className="w-3 h-3" />}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

// ─── Progress bar ─────────────────────────────────────────────────────────────

function ProgressBar({ steps }: { steps: PipelineStepRecord[] }) {
  const done = steps.filter((s) => s.status === 'done' || s.status === 'skipped').length;
  const total = steps.length;
  const pct = Math.round((done / total) * 100);
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{done}/{total} steps complete</span>
        <span>{pct}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-border overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PipelinePage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [run, setRun] = useState<PipelineRun | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showSpec, setShowSpec] = useState(false);
  const esRef = useRef<EventSource | null>(null);
  const notifiedRef = useRef(false);

  const requestNotificationPermission = useCallback(async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  }, []);

  const sendNotification = useCallback((title: string, body: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body, icon: '/favicon.ico' });
    }
  }, []);

  useEffect(() => {
    if (!id) return;
    requestNotificationPermission();

    fetch(`/api/pipeline/${id}`)
      .then((r) => r.json())
      .then((data: PipelineRun | { error?: string }) => {
        if ('error' in data) { setError((data as { error: string }).error); return; }
        setRun(data as PipelineRun);
      });

    const es = new EventSource(`/api/pipeline/${id}/stream`);
    esRef.current = es;
    es.onmessage = (e) => {
      try {
        const updated = JSON.parse(e.data) as PipelineRun;
        setRun(updated);

        if (!notifiedRef.current && (updated.status === 'done' || updated.status === 'failed')) {
          notifiedRef.current = true;
          const title = updated.status === 'done'
            ? `✅ Pipeline complete: ${updated.story.title}`
            : `❌ Pipeline failed: ${updated.story.title}`;
          const body = updated.status === 'done'
            ? `${updated.specFiles.length} spec(s) generated · ${updated.healedCount} healed`
            : updated.steps.find((s) => s.status === 'failed')?.summary || 'Check the pipeline for details';
          sendNotification(title, body);
        }
      } catch { /* */ }
    };
    es.onerror = () => es.close();
    return () => { es.close(); };
  }, [id, requestNotificationPermission, sendNotification]);

  if (error) return (
    <div className="flex items-center justify-center h-64 text-muted-foreground">{error}</div>
  );

  if (!run) return (
    <div className="flex items-center justify-center h-64">
      <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
    </div>
  );

  const runningStep = run.steps.find((s) => s.status === 'running');

  return (
    <>
      {showSpec && run.specContent && (
        <SpecModal code={run.specContent} onClose={() => setShowSpec(false)} />
      )}

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {/* Header */}
        <div className="space-y-3">
          <Link
            href="/exploration/new"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Command Center
          </Link>

          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-xl font-semibold">{run.story.title}</h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                As {run.story.asA}, I want {run.story.iWant}.
              </p>
            </div>
          <div className="flex items-center gap-2">
            <PipelineBadge status={run.status} />
            <a
              href={`/api/pipeline/${run.id}/export`}
              target="_blank"
              rel="noreferrer"
              title="Export HTML report"
              className="flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] text-muted-foreground hover:bg-accent transition-colors"
            >
              <Download className="w-3 h-3" /> Export
            </a>
          </div>
        </div>

          <ProgressBar steps={run.steps} />
        </div>

        {/* Steps */}
        <div className="space-y-2">
          {run.steps.map((step) => (
            <StepCard
              key={step.name}
              step={step}
              pipelineId={run.id}
              isActive={runningStep?.name === step.name}
              pipelineStatus={run.status}
              onRetry={() => {
                // Optimistic UI: reset run status to running
                setRun((r) => r ? { ...r, status: 'running' } : r);
                notifiedRef.current = false;
              }}
            />
          ))}
        </div>

        {/* Spec preview */}
        {run.specContent && (
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-amber-400" />
                <span className="text-sm font-semibold text-amber-400">Generated spec</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSpec(true)}
                className="border-amber-500/30 text-amber-400 hover:bg-amber-500/10"
              >
                View code
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              {run.specFiles[0]?.split('/').pop()} · {run.specContent.split('\n').length} lines
              {run.healedCount > 0 && ` · ${run.healedCount} auto-healed`}
            </p>
          </div>
        )}

        {/* Acceptance criteria coverage */}
        <div className="rounded-lg border border-border bg-card p-4 space-y-3">
          <h2 className="text-sm font-semibold">Acceptance Criteria</h2>
          <ul className="space-y-1.5">
            {run.story.acceptanceCriteria.map((ac, i) => {
              const explored = run.steps.find((s) => s.name === 'explore')?.status;
              const verified = explored === 'done' || explored === 'skipped';
              return (
                <li key={ac.id} className="flex items-start gap-2 text-sm">
                  {verified
                    ? <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    : <Clock className="w-4 h-4 text-muted-foreground/40 flex-shrink-0 mt-0.5" />
                  }
                  <span className={verified ? '' : 'text-muted-foreground'}>
                    {i + 1}. {ac.text}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Artifacts */}
        {(run.sessionId || run.specFiles.length > 0) && (
          <div className="rounded-lg border border-border bg-card p-4 space-y-3">
            <h2 className="text-sm font-semibold">Artifacts</h2>
            <div className="space-y-1.5">
              {run.sessionId && (
                <Link
                  href={`/sessions/${run.sessionId}`}
                  className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Exploration session → {run.sessionId}
                </Link>
              )}
              {run.specFiles.map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FileText className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="font-mono text-xs truncate">{f}</span>
                </div>
              ))}
            </div>
            {run.healedCount > 0 && (
              <p className="text-sm text-green-400">
                {run.healedCount} failing test{run.healedCount !== 1 ? 's' : ''} auto-healed
              </p>
            )}
          </div>
        )}

        {/* Bottom CTA */}
        {(run.status === 'done' || run.status === 'failed') && run.sessionId && (
          <Link
            href={`/sessions/${run.sessionId}`}
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-border text-sm hover:bg-muted/30 transition-colors"
          >
            View session findings &amp; screenshots
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </>
  );
}
