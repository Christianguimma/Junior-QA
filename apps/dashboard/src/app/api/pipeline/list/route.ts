import { NextResponse } from 'next/server';
import { listPipelines, loadAllPipelinesFromDisk } from '@/lib/activePipelines';

export async function GET() {
  // Hydrate from disk on every call so pipelines survive server restarts
  await loadAllPipelinesFromDisk();
  return NextResponse.json(listPipelines());
}
