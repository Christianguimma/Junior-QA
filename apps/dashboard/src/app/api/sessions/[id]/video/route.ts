import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getActiveSession } from '@/lib/activeSessions';
import { defaultSettings } from '@/lib/paths';
import { workspaceRoot } from '@/lib/paths';
import { NextResponse } from 'next/server';

function resolveOutputDir(sessionId: string): string {
  const active = getActiveSession(sessionId);
  if (active?.outputDir) return active.outputDir;
  const settings = defaultSettings();
  return join(settings.reportsDirectory, 'runs', sessionId);
}

/** Find .webm or .mp4 files in a directory */
async function findVideos(dir: string): Promise<string[]> {
  try {
    const files = await readdir(dir);
    return files.filter((f) => /\.(webm|mp4)$/i.test(f)).map((f) => join(dir, f));
  } catch {
    return [];
  }
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const serve = searchParams.get('serve');

  // Serve a specific video file
  if (serve) {
    const safe = serve.replace(/\.\./g, '').replace(/^\/+/, '');
    const root = workspaceRoot();
    const outputDir = resolveOutputDir(id);

    const candidates = [
      join(outputDir, 'videos', safe),
      join(outputDir, safe),
      // Also try the legacy runs directory (older workflow-based runs)
      join(root, 'runs', id, 'videos', safe),
      join(root, 'runs', id, safe),
    ];

    for (const candidate of candidates) {
      try {
        const buffer = await readFile(candidate);
        const mime = candidate.endsWith('.mp4') ? 'video/mp4' : 'video/webm';
        return new Response(buffer, {
          headers: {
            'Content-Type': mime,
            'Cache-Control': 'public, max-age=3600',
            'Accept-Ranges': 'bytes',
          },
        });
      } catch { /* try next */ }
    }
    return new Response(null, { status: 404 });
  }

  // List available videos
  const root = workspaceRoot();
  const outputDir = resolveOutputDir(id);

  const searchDirs = [
    join(outputDir, 'videos'),
    outputDir,
    // Legacy runs format
    join(root, 'runs', id, 'videos'),
    join(root, 'runs', id),
  ];

  const videos: Array<{ file: string; url: string; label: string }> = [];
  for (const dir of searchDirs) {
    const found = await findVideos(dir);
    for (const absPath of found) {
      const file = absPath.split('/').pop()!;
      videos.push({
        file,
        url: `/api/sessions/${id}/video?serve=${encodeURIComponent(file)}`,
        label: file.replace(/\.[^.]+$/, '').replace(/[-_@]/g, ' '),
      });
    }
  }

  return NextResponse.json({ videos });
}
