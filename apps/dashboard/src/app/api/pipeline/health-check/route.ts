import { NextRequest, NextResponse } from 'next/server';
import { checkEnvironmentHealth } from '@/lib/pipelineOrchestrator';
import { CLUSTERS } from '@/lib/clusters';

export async function POST(req: NextRequest) {
  const { environmentId, personaId } = await req.json() as { environmentId?: string; personaId?: string };
  const cluster = CLUSTERS.find((c) => c.id === environmentId);
  const baseUrl = cluster?.url || 'https://uk.staging.epcastingportal.com';
  const result = await checkEnvironmentHealth(baseUrl, personaId || '');
  return NextResponse.json(result);
}
