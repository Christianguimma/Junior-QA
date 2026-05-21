import { NextRequest, NextResponse } from 'next/server';
import { getPipeline, loadAllPipelinesFromDisk } from '@/lib/activePipelines';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  let run = getPipeline(id);
  if (!run) {
    // Try loading from disk (server may have restarted)
    await loadAllPipelinesFromDisk();
    run = getPipeline(id);
  }
  if (!run) {
    return NextResponse.json({ error: 'Pipeline not found' }, { status: 404 });
  }
  return NextResponse.json(run);
}
