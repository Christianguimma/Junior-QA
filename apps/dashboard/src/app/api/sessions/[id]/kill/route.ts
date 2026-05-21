import { NextResponse } from 'next/server';
import { completeActiveSession, getActiveSession } from '@/lib/activeSessions';

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const session = getActiveSession(id);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Session not found or already complete' }, { status: 404 });
  }
  if (session.status !== 'running') {
    return NextResponse.json({ ok: false, error: `Session is ${session.status}, not running` }, { status: 409 });
  }

  // Signal the runner process via the PID stored on the session (if available)
  const pid = session.pid;
  if (pid) {
    try { process.kill(-pid, 'SIGTERM'); } catch {
      try { process.kill(pid, 'SIGTERM'); } catch { /* already gone */ }
    }
  }

  completeActiveSession(id, { status: 'stopped', currentAction: 'Killed by user' });
  return NextResponse.json({ ok: true });
}
