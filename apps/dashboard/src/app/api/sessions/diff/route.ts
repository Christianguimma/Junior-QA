import { NextResponse } from 'next/server';
import { loadSession } from '@/lib/store';
import type { DashboardFinding } from '@/lib/types';

export type RegressionCategory = 'regression' | 'fix' | 'persistent' | 'new';

export interface DiffedFinding {
  finding: DashboardFinding;
  category: RegressionCategory;
}

export interface SessionDiff {
  baseId: string;
  compareId: string;
  baseName?: string;
  compareName?: string;
  regressions: DiffedFinding[];   // in compare but NOT base (new bugs)
  fixes: DiffedFinding[];          // in base but NOT compare (resolved)
  persistent: DiffedFinding[];     // in both (unchanged)
  summary: {
    regressionCount: number;
    fixCount: number;
    persistentCount: number;
    healthDelta: number;           // positive = improved, negative = worsened
  };
}

function fingerprintFinding(f: DashboardFinding): string {
  // Normalise title to handle minor wording differences
  return `${f.severity}::${f.category}::${f.title.toLowerCase().replace(/\s+/g, ' ').trim().slice(0, 60)}`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const baseId = searchParams.get('base');
  const compareId = searchParams.get('compare');

  if (!baseId || !compareId) {
    return NextResponse.json({ error: 'base and compare query params are required' }, { status: 400 });
  }

  const [base, compare] = await Promise.all([
    loadSession(baseId),
    loadSession(compareId),
  ]);

  if (!base) return NextResponse.json({ error: `Session ${baseId} not found` }, { status: 404 });
  if (!compare) return NextResponse.json({ error: `Session ${compareId} not found` }, { status: 404 });

  const baseFindings = base.findings ?? [];
  const compareFindings = compare.findings ?? [];

  const baseMap = new Map(baseFindings.map((f) => [fingerprintFinding(f), f]));
  const compareMap = new Map(compareFindings.map((f) => [fingerprintFinding(f), f]));

  const regressions: DiffedFinding[] = [];
  const fixes: DiffedFinding[] = [];
  const persistent: DiffedFinding[] = [];

  for (const [fp, finding] of compareMap) {
    if (baseMap.has(fp)) {
      persistent.push({ finding, category: 'persistent' });
    } else {
      regressions.push({ finding, category: 'regression' });
    }
  }

  for (const [fp, finding] of baseMap) {
    if (!compareMap.has(fp)) {
      fixes.push({ finding, category: 'fix' });
    }
  }

  // Positive healthDelta means the compare session has fewer issues
  const severityScore = (f: DashboardFinding) =>
    ({ critical: 10, high: 5, medium: 2, low: 1 } as Record<string, number>)[f.severity] ?? 1;

  const regressionScore = regressions.reduce((s, d) => s + severityScore(d.finding), 0);
  const fixScore = fixes.reduce((s, d) => s + severityScore(d.finding), 0);

  const diff: SessionDiff = {
    baseId,
    compareId,
    baseName: base.goalName || baseId,
    compareName: compare.goalName || compareId,
    regressions,
    fixes,
    persistent,
    summary: {
      regressionCount: regressions.length,
      fixCount: fixes.length,
      persistentCount: persistent.length,
      healthDelta: fixScore - regressionScore,
    },
  };

  return NextResponse.json(diff);
}
