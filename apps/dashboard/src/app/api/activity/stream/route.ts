import { NextRequest } from 'next/server';
import { getRecentActivity, subscribeActivity } from '@/lib/activityFeed';

export const dynamic = 'force-dynamic';

export async function GET(_req: NextRequest) {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    start(controller) {
      // Send recent events immediately
      const recent = getRecentActivity(20);
      controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'init', events: recent })}\n\n`));

      const unsub = subscribeActivity((event) => {
        try {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'event', event })}\n\n`));
        } catch { unsub(); }
      });

      const timeout = setTimeout(() => { unsub(); controller.close(); }, 30 * 60 * 1000);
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
