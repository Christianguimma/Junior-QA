'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SeverityBadge } from '@/components/ui/badge';
import { fetchJson, patchJson } from '@/lib/api';
import type { DashboardFinding } from '@/lib/types';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  EyeOff,
  MinusCircle,
  XCircle,
} from 'lucide-react';

type TriageAction = 'confirmed' | 'false-positive' | 'ignored' | 'needs-review';

interface TriageState {
  [findingId: string]: TriageAction;
}

function TriageCard({ finding, onTriage, triaged }: {
  finding: DashboardFinding;
  onTriage: (id: string, action: TriageAction) => void;
  triaged?: TriageAction;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`rounded-lg border transition-all ${triaged ? 'border-border opacity-60' : 'border-orange-500/30 bg-orange-500/5'}`}>
      <div className="flex items-center gap-3 px-4 py-3">
        <button onClick={() => setExpanded((o) => !o)} className="shrink-0 text-muted-foreground">
          {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        <div className="min-w-0 flex-1">
          <p className="font-medium">{finding.title}</p>
          <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span>{finding.category}</span>
            {finding.url && (
              <a href={finding.url} target="_blank" rel="noreferrer" className="flex items-center gap-0.5 text-primary hover:underline">
                {finding.url.slice(0, 50)}{finding.url.length > 50 ? '…' : ''} <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
        <SeverityBadge severity={finding.severity} />
        <div className="flex shrink-0 gap-1.5">
          {!triaged ? (
            <>
              <button
                onClick={() => onTriage(finding.id, 'confirmed')}
                title="Confirm bug"
                className="rounded-md p-1.5 text-red-400 hover:bg-red-500/15"
              >
                <XCircle className="h-4 w-4" />
              </button>
              <button
                onClick={() => onTriage(finding.id, 'needs-review')}
                title="Needs review"
                className="rounded-md p-1.5 text-yellow-400 hover:bg-yellow-500/15"
              >
                <AlertTriangle className="h-4 w-4" />
              </button>
              <button
                onClick={() => onTriage(finding.id, 'false-positive')}
                title="Mark false positive"
                className="rounded-md p-1.5 text-muted-foreground hover:bg-muted"
              >
                <MinusCircle className="h-4 w-4" />
              </button>
              <button
                onClick={() => onTriage(finding.id, 'ignored')}
                title="Ignore"
                className="rounded-md p-1.5 text-muted-foreground hover:bg-muted"
              >
                <EyeOff className="h-4 w-4" />
              </button>
            </>
          ) : (
            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
              triaged === 'confirmed' ? 'bg-red-500/15 text-red-400' :
              triaged === 'false-positive' ? 'bg-muted text-muted-foreground' :
              triaged === 'needs-review' ? 'bg-yellow-500/15 text-yellow-400' :
              'bg-muted text-muted-foreground'
            }`}>{triaged}</span>
          )}
        </div>
      </div>

      {expanded && (
        <div className="border-t border-border px-4 py-3 text-sm">
          {finding.description && (
            <div className="mb-3">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Description</p>
              <p className="text-muted-foreground">{finding.description}</p>
            </div>
          )}
          {finding.reproductionSteps && finding.reproductionSteps.length > 0 && (
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Reproduction</p>
              <ol className="list-decimal space-y-1 pl-4 text-muted-foreground">
                {finding.reproductionSteps.map((s, i) => <li key={i}>{s}</li>)}
              </ol>
            </div>
          )}
          <div className="mt-3 flex gap-2">
            <Link href={`/sessions/${finding.sessionId}`} className="text-xs text-primary hover:underline">
              View session →
            </Link>
            {finding.bugReportPath && (
              <Link href="/bug-reports" className="text-xs text-primary hover:underline">View bug report →</Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TriagePage() {
  const [findings, setFindings] = useState<DashboardFinding[]>([]);
  const [triageState, setTriageState] = useState<TriageState>({});

  useEffect(() => {
    fetchJson<DashboardFinding[]>('/api/findings?status=new').then(setFindings).catch(console.error);
  }, []);

  async function handleTriage(id: string, action: TriageAction) {
    setTriageState((s) => ({ ...s, [id]: action }));
    try {
      await patchJson('/api/findings', { findingId: id, status: action });
    } catch {
      // Revert optimistic update on failure
      setTriageState((s) => { const next = { ...s }; delete next[id]; return next; });
    }
  }

  const pending = findings.filter((f) => !triageState[f.id]);
  const triaged = findings.filter((f) => !!triageState[f.id]);
  const criticalHigh = pending.filter((f) => f.severity === 'critical' || f.severity === 'high');

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Triage queue</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {pending.length} new finding{pending.length !== 1 ? 's' : ''} waiting for triage.
            {criticalHigh.length > 0 && (
              <span className="ml-1 text-red-400">{criticalHigh.length} critical/high.</span>
            )}
          </p>
        </div>
        <Link href="/findings" className="text-sm text-primary hover:underline">All findings →</Link>
      </div>

      {/* Priority section */}
      {criticalHigh.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-red-400">Critical & high</p>
          {criticalHigh.map((f) => (
            <TriageCard key={f.id} finding={f} onTriage={handleTriage} triaged={triageState[f.id]} />
          ))}
        </div>
      )}

      {/* Remaining */}
      {pending.filter((f) => f.severity !== 'critical' && f.severity !== 'high').length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Medium & low</p>
          {pending.filter((f) => f.severity !== 'critical' && f.severity !== 'high').map((f) => (
            <TriageCard key={f.id} finding={f} onTriage={handleTriage} triaged={triageState[f.id]} />
          ))}
        </div>
      )}

      {/* Triaged this session */}
      {triaged.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Triaged this session ({triaged.length})
          </p>
          {triaged.map((f) => (
            <TriageCard key={f.id} finding={f} onTriage={handleTriage} triaged={triageState[f.id]} />
          ))}
        </div>
      )}

      {findings.length === 0 && (
        <div className="flex h-48 flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border text-muted-foreground">
          <CheckCircle2 className="h-8 w-8 text-emerald-400/50" />
          <p className="text-sm">Triage queue is empty — no new findings.</p>
        </div>
      )}
    </div>
  );
}
