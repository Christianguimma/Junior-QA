import { NextRequest, NextResponse } from 'next/server';
import { getPipeline } from '@/lib/activePipelines';
import { retryPipelineFromStep } from '@/lib/pipelineOrchestrator';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const { stepName } = await req.json() as { stepName: string };

  if (!stepName) {
    return NextResponse.json({ error: 'stepName is required' }, { status: 400 });
  }

  const run = getPipeline(id);
  if (!run) {
    return NextResponse.json({ error: 'Pipeline not found' }, { status: 404 });
  }

  const validSteps = run.steps.map((s) => s.name);
  if (!validSteps.includes(stepName)) {
    return NextResponse.json({ error: `Invalid step: ${stepName}` }, { status: 400 });
  }

  try {
    await retryPipelineFromStep(id, stepName);
    return NextResponse.json({ ok: true, message: `Retrying from step: ${stepName}` });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
