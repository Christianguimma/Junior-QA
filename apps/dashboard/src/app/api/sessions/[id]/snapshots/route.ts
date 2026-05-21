import { NextResponse } from 'next/server';
import { readdir, readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { getActiveSession } from '@/lib/activeSessions';
import { defaultSettings } from '@/lib/paths';

const IMAGE_EXTS = /\.(png|jpg|jpeg|webp)$/i;

/** Collect all image files from a directory (non-recursive) */
async function listImages(dir: string, prefix: string): Promise<string[]> {
  try {
    const files = await readdir(dir);
    return files.filter((f) => IMAGE_EXTS.test(f)).sort().map((f) => join(dir, f));
  } catch {
    return [];
  }
}

/** Collect images recursively one level deep */
async function listImagesDeep(dir: string): Promise<string[]> {
  const top = await listImages(dir, '');
  let sub: string[] = [];
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const e of entries) {
      if (e.isDirectory()) {
        sub = sub.concat(await listImages(join(dir, e.name), e.name));
      }
    }
  } catch { /* ignore */ }
  return [...top, ...sub];
}

function resolveOutputDir(sessionId: string): string {
  const active = getActiveSession(sessionId);
  if (active?.outputDir) return active.outputDir;
  const settings = defaultSettings();
  return join(settings.reportsDirectory, 'runs', sessionId);
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const file = searchParams.get('file');

  const outputDir = resolveOutputDir(id);

  // Serve a specific image file by relative path
  if (file) {
    // Sanitise – no path traversal
    const safe = file.replace(/\.\./g, '').replace(/^\/+/, '');
    const candidates = [
      join(outputDir, safe),
      join(outputDir, 'evidence', safe),
      join(outputDir, 'evidence', 'visual', safe),
      join(outputDir, 'snapshots', safe),
    ];
    for (const candidate of candidates) {
      try {
        const buffer = await readFile(candidate);
        const ext = extname(candidate).slice(1).toLowerCase();
        const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : `image/${ext}`;
        return new Response(buffer, {
          headers: { 'Content-Type': mime, 'Cache-Control': 'public, max-age=3600' },
        });
      } catch { /* try next */ }
    }
    return new Response(null, { status: 404 });
  }

  // Serve the most recent screenshot for live preview
  const latest = searchParams.get('latest');
  if (latest !== null) {
    const evidenceDir = join(outputDir, 'evidence');
    const allImages = [
      ...await listImages(outputDir, ''),
      ...await listImagesDeep(evidenceDir),
    ].filter((f) => !f.includes('visual-baselines') && IMAGE_EXTS.test(f));
    if (!allImages.length) return new Response(null, { status: 404 });
    const lastImage = allImages[allImages.length - 1];
    try {
      const buffer = await readFile(lastImage);
      const ext = extname(lastImage).slice(1).toLowerCase();
      const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : `image/${ext}`;
      return new Response(buffer, {
        headers: { 'Content-Type': mime, 'Cache-Control': 'no-store' },
      });
    } catch { return new Response(null, { status: 404 }); }
  }

  // Legacy step= param (kept for backwards compat)
  const step = searchParams.get('step');
  if (step !== null) {
    const snapshotsDir = join(outputDir, 'snapshots');
    const candidates = [
      join(snapshotsDir, `step-${step.padStart(2, '0')}.png`),
      join(snapshotsDir, `step-${step.padStart(2, '0')}.jpg`),
      join(snapshotsDir, `step-${step}.png`),
      join(snapshotsDir, `step-${step}.jpg`),
    ];
    for (const candidate of candidates) {
      try {
        const buffer = await readFile(candidate);
        const ext = candidate.endsWith('.png') ? 'png' : 'jpeg';
        return new Response(buffer, {
          headers: { 'Content-Type': `image/${ext}`, 'Cache-Control': 'public, max-age=3600' },
        });
      } catch { /* try next */ }
    }
    return new Response(null, { status: 404 });
  }

  // List ALL images: snapshots/ + evidence/ + evidence/visual/ + evidence/visual-baselines/
  const allImages = await listImagesDeep(outputDir);

  // Also check evidence subdirectory explicitly
  const evidenceDir = join(outputDir, 'evidence');
  const evidenceImages = await listImagesDeep(evidenceDir);

  // Deduplicate and build response
  const seen = new Set<string>();
  const snapshots = [...allImages, ...evidenceImages]
    .filter((absPath) => {
      // exclude visual-baselines (comparison reference files)
      if (absPath.includes('visual-baselines')) return false;
      if (!IMAGE_EXTS.test(absPath)) return false;
      if (seen.has(absPath)) return false;
      seen.add(absPath);
      return true;
    })
    .sort()
    .map((absPath) => {
      // Make relative to outputDir for the URL
      const rel = absPath.replace(outputDir + '/', '').replace(outputDir + '\\', '');
      const stepNum = absPath.match(/step-?0*(\d+)/i)?.[1] ?? absPath.match(/(\d{3})-/)?.[1];
      return {
        file: rel,
        step: stepNum ? Number(stepNum) : null,
        url: `/api/sessions/${id}/snapshots?file=${encodeURIComponent(rel)}`,
        label: rel.split('/').pop()?.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ') ?? rel,
      };
    });

  return NextResponse.json({ snapshots, outputDir });
}
