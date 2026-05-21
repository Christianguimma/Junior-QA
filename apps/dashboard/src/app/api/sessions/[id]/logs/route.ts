import { NextResponse } from 'next/server';
import { getActiveSession } from '@/lib/activeSessions';
import { loadSession } from '@/lib/store';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = getActiveSession(id);
  if (!session) {
    const saved = await loadSession(id);
    if (!saved) {
      return NextResponse.json({ logs: [], status: 'not-found' });
    }
    // Prefer the full persisted log array; fall back to a brief summary if not available
    const logs = saved.logs?.length
      ? saved.logs
      : [
          `[SESSION] ${saved.status}`,
          saved.stopReason ? `[STOP] ${saved.stopReason}` : '',
          `[RESULT] ${saved.findingsCount} findings · ${saved.generatedTestsCount} tests`,
        ].filter(Boolean);
    return NextResponse.json({
      logs,
      status: saved.status,
      currentUrl: saved.currentUrl,
      currentAction: saved.status === 'stopped' ? 'Stopped' : saved.status === 'completed' ? 'Completed' : saved.status,
      findingsCount: saved.findingsCount,
      generatedTestsCount: saved.generatedTestsCount,
    });
  }
  return NextResponse.json({
    logs: session.logs,
    status: session.status,
    currentUrl: session.currentUrl,
    currentAction: session.currentAction,
    findingsCount: session.findingsCount,
    generatedTestsCount: session.generatedTestsCount,
  });
}
