'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  XCircle,
  Loader2,
  Clock,
  GitBranch,
  Plus,
  FileText,
  Wand2,
  FlaskConical,
  Play,
  Stethoscope,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import type { PipelineRun } from '@/lib/types';

function StatusIcon({ status }: { status: PipelineRun['status'] }) {
  switch (status) {
    case 'done':    return <CheckCircle2 className="h-4 w-4 text-green-400" />;
    case 'failed':  return <XCircle className="h-4 w-4 text-red-400" />;
    case 'running': return <Loader2 className="h-4 w-4 text-blue-400 animate-spin" />;
    default:        return <Clock className="h-4 w-4 text-muted-foreground/40" />;
  }
}

const STEP_ICONS = [FileText, FlaskConical, Wand2, Play, Stethoscope];

function StepDots({ steps }: { steps: PipelineRun['steps'] }) {
  return (
    <div className="flex items-center gap-1">
      {steps.map((step, i) => {
        const Icon = STEP_ICONS[i];
        return (
          <span
            key={step.name}
            title={step.label}
            className={
              step.status === 'done'    ? 'text-green-400' :
              step.status === 'running' ? 'text-blue-400' :
              step.status === 'failed'  ? 'text-red-400' :
              step.status === 'skipped' ? 'text-muted-foreground/30' :
              'text-muted-foreground/20'
            }
          >
            <Icon className="h-3 w-3" />
          </span>
        );
      })}
    </div>
  );
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  return `${Math.floor(m / 60)}h ${m % 60}m ago`;
}

export default function PipelinesPage() {
  const [runs, setRuns] = useState<PipelineRun[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/pipeline/list')
      .then((r) => r.json())
      .then((data) => { setRuns(data as PipelineRun[]); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <PageHeader
        title="Pipelines"
        description="5-step user story pipelines: plan → explore → generate → execute → heal"
        action={
          <Link href="/exploration/new">
            <Button size="sm">
              <Plus className="h-3.5 w-3.5" />
              New pipeline
            </Button>
          </Link>
        }
      />

      {loading ? (
        <div className="flex items-center justify-center h-40">
          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        </div>
      ) : runs.length === 0 ? (
        <div className="rounded-lg border border-border bg-card p-10 text-center space-y-3">
          <GitBranch className="h-8 w-8 text-muted-foreground/30 mx-auto" />
          <p className="text-sm font-medium text-muted-foreground">No pipeline runs yet</p>
          <p className="text-xs text-muted-foreground/60">
            Switch to "User story pipeline" mode in the Command Center to start a 5-step run.
          </p>
          <Link href="/exploration/new">
            <Button variant="outline" size="sm" className="mt-2">
              Go to Command Center
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-2">
          {runs.map((run) => (
            <Link
              key={run.id}
              href={`/pipeline/${run.id}`}
              className="flex items-center gap-4 rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:bg-accent"
            >
              <StatusIcon status={run.status} />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-medium truncate">{run.story.title}</p>
                <p className="text-[11px] text-muted-foreground truncate">
                  {run.story.acceptanceCriteria.length} AC · {run.environmentId} · {timeAgo(run.createdAt)}
                </p>
              </div>
              <StepDots steps={run.steps} />
              {run.specFiles.length > 0 && (
                <span className="text-[11px] text-muted-foreground">{run.specFiles.length} spec</span>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
