import { NextResponse } from 'next/server';
import { startExploration } from '@/lib/explorationRunner';
import type { ExplorationStartConfig } from '@/lib/types';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ExplorationStartConfig;

    if (!body?.baseUrl) {
      return NextResponse.json({ error: 'baseUrl is required' }, { status: 400 });
    }

    const sessionId = await startExploration(body);
    return NextResponse.json({ sessionId, status: 'running' });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
