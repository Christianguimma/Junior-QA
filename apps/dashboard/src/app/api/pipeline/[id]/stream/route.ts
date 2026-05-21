import { NextRequest } from 'next/server';
import { getPipeline, subscribePipeline } from '@/lib/activePipelines';

export const dynamic = 'force-dynamic';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    start(controller) {
      // Send current state immediately
      const run = getPipeline(id);
      if (run) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(run)}\n\n`));
        if (run.status === 'done' || run.status === 'failed') {
          controller.close();
          return;
        }
      }

      const unsub = subscribePipeline(id, (data) => {
        try {
          controller.enqueue(encoder.encode(`data: ${data}\n\n`));
          const parsed = JSON.parse(data) as { status?: string };
          if (parsed.status === 'done' || parsed.status === 'failed') {
            unsub();
            controller.close();
          }
        } catch {
          // ignore
        }
      });

      // Auto-close after 30 min
      const timeout = setTimeout(() => { unsub(); controller.close(); }, 30 * 60 * 1000);
      // Clean up on cancel
      _req.signal.addEventListener('abort', () => { clearTimeout(timeout); unsub(); });
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}
