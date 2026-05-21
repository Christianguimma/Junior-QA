'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { fetchJson } from '@/lib/api';
import type { DashboardGeneratedTest } from '@/lib/types';
import { CheckCircle2, TestTube2, XCircle } from 'lucide-react';

function statusIcon(status: string) {
  if (status === 'passed') return <CheckCircle2 className="h-4 w-4 text-emerald-400" />;
  if (status === 'failed') return <XCircle className="h-4 w-4 text-red-400" />;
  return <TestTube2 className="h-4 w-4 text-muted-foreground" />;
}

function statusVariant(status: string): 'default' | 'critical' | 'secondary' | 'outline' {
  if (status === 'passed') return 'default';
  if (status === 'failed') return 'critical';
  return 'secondary';
}

function confidenceColor(conf: string) {
  if (conf === 'high') return 'bg-emerald-500/15 text-emerald-300';
  if (conf === 'medium') return 'bg-yellow-500/15 text-yellow-300';
  return 'bg-muted text-muted-foreground';
}

export default function GeneratedTestsPage() {
  const [tests, setTests] = useState<DashboardGeneratedTest[]>([]);

  useEffect(() => {
    fetchJson<DashboardGeneratedTest[]>('/api/generated-tests').then(setTests).catch(console.error);
  }, []);

  const passed = tests.filter((t) => t.status === 'passed').length;
  const failed = tests.filter((t) => t.status === 'failed').length;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Generated tests</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {tests.length} test{tests.length !== 1 ? 's' : ''} generated from exploratory sessions
            {tests.length > 0 && (
              <span> · <span className="text-emerald-400">{passed} passing</span>
              {failed > 0 && <span> · <span className="text-red-400">{failed} failing</span></span>}</span>
            )}
          </p>
        </div>
      </div>

      {/* Stats bar */}
      {tests.length > 0 && (
        <div className="flex gap-4">
          <div className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span className="font-semibold text-emerald-400">{passed}</span>
            <span className="text-muted-foreground">passing</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm">
            <XCircle className="h-4 w-4 text-red-400" />
            <span className="font-semibold text-red-400">{failed}</span>
            <span className="text-muted-foreground">failing</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm">
            <TestTube2 className="h-4 w-4 text-muted-foreground" />
            <span className="font-semibold">{tests.length - passed - failed}</span>
            <span className="text-muted-foreground">draft/other</span>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {tests.map((test) => (
          <Card key={test.id} className="transition-shadow hover:shadow-sm">
            <CardContent className="flex flex-wrap items-center gap-4 p-4">
              <div className="flex items-center gap-3">
                {statusIcon(test.status)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-foreground">{test.title}</p>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  {test.flowCategory && (
                    <span className="rounded bg-muted px-2 py-0.5">{test.flowCategory}</span>
                  )}
                  {test.filePath && (
                    <span className="font-mono opacity-70">{test.filePath}</span>
                  )}
                  {test.sessionId && (
                    <Link href={`/sessions/${encodeURIComponent(test.sessionId)}`} className="text-primary hover:underline">
                      session →
                    </Link>
                  )}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${confidenceColor(test.confidence)}`}>
                  {test.confidence} confidence
                </span>
                <Badge variant={statusVariant(test.status)}>{test.status}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
        {!tests.length && (
          <div className="flex h-40 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border text-muted-foreground">
            <TestTube2 className="h-8 w-8 opacity-40" />
            <p className="text-sm">No generated tests found in reports.</p>
          </div>
        )}
      </div>
    </div>
  );
}
