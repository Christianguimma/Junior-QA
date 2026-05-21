import { getActiveSession } from '@/lib/activeSessions';

export const dynamic = 'force-dynamic';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const encoder = new TextEncoder();
  let lastLogIndex = 0;

  const stream = new ReadableStream({
    start(controller) {
      function send(payload: unknown) {
        try {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
        } catch {
          // client disconnected
        }
      }

      const interval = setInterval(() => {
        const session = getActiveSession(id);
        if (!session) {
          send({ type: 'end', reason: 'session-not-found' });
          clearInterval(interval);
          controller.close();
          return;
        }

        const newLogs = session.logs.slice(lastLogIndex);
        lastLogIndex = session.logs.length;

        send({
          type: 'update',
          status: session.status,
          currentUrl: session.currentUrl,
          currentAction: session.currentAction,
          findingsCount: session.findingsCount,
          generatedTestsCount: session.generatedTestsCount,
          newLogs,
        });

        if (session.status !== 'running') {
          send({ type: 'complete', status: session.status });
          clearInterval(interval);
          controller.close();
        }
      }, 800);

      request.signal.addEventListener('abort', () => {
        clearInterval(interval);
        try { controller.close(); } catch { /* ignore */ }
      });
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    },
  });
}
