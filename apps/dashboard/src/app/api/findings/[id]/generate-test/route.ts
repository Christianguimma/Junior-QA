import { NextRequest, NextResponse } from 'next/server';
import { loadAllFindings } from '@/lib/store';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const findings = await loadAllFindings();
  const finding = findings.find((f) => f.id === id);

  if (!finding) {
    return NextResponse.json({ error: 'Finding not found' }, { status: 404 });
  }

  // Build a pre-filled user story from the finding
  const story = {
    title: `Regression: ${finding.title}`,
    asA: 'QA engineer',
    iWant: `to verify the fix for "${finding.title}"`,
    soThat: 'this issue does not regress in future releases',
    acceptanceCriteria: [
      { id: crypto.randomUUID(), text: `The issue "${finding.title}" no longer occurs on ${finding.url || 'the affected page'}` },
      { id: crypto.randomUUID(), text: `No console errors or network failures occur during the affected flow` },
      ...(finding.reproductionSteps?.slice(0, 3).map((step, i) => ({
        id: crypto.randomUUID(),
        text: `Step ${i + 1} of repro completes without error: ${step}`,
      })) ?? []),
    ],
  };

  return NextResponse.json({
    story,
    presetUrl: `/exploration/new?mode=story&findingId=${id}`,
  });
}
