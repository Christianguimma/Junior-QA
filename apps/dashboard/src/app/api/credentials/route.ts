/**
 * Credential management API.
 * Uses the shared EnvService for all .env.local reads and writes.
 */
import { NextResponse } from 'next/server';
import { readEnv, writeEnv } from '@/lib/env/envService';

/** Build the .env.local key for a persona credential field. */
function credKey(personaId: string, field: 'EMAIL' | 'PASSWORD'): string {
  return `CRED_${personaId.toUpperCase()}_${field}`;
}

/**
 * GET /api/credentials?cluster=uk-staging&persona=uk_artist_matthew
 * Returns credential status (never returns actual secret values for passwords).
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cluster = searchParams.get('cluster');
  const persona = searchParams.get('persona');

  const env = await readEnv();

  if (cluster && persona) {
    const emailKey = credKey(persona, 'EMAIL');
    const passKey  = credKey(persona, 'PASSWORD');
    return NextResponse.json({
      configured: Boolean(env[emailKey] && env[passKey]),
      emailKey,
      passKey,
      email: env[emailKey] ?? '',
    });
  }

  // Return status of all credential pairs
  const credentialStatus: Record<string, { configured: boolean; email: string }> = {};
  for (const [key, value] of Object.entries(env)) {
    if (key.startsWith('CRED_') && key.endsWith('_EMAIL') && value) {
      const baseKey = key.replace('_EMAIL', '');
      const passKey = `${baseKey}_PASSWORD`;
      credentialStatus[baseKey] = {
        configured: Boolean(value && env[passKey]),
        email: value,
      };
    }
  }
  return NextResponse.json({ credentials: credentialStatus });
}

/**
 * POST /api/credentials
 * Body: { cluster, persona, email?, password? } | { key, value }
 */
export async function POST(request: Request) {
  const body = await request.json() as {
    cluster?: string; persona?: string; email?: string; password?: string;
    key?: string; value?: string;
  };

  const updates: Record<string, string> = {};

  if (body.persona) {
    if (body.email    !== undefined) updates[credKey(body.persona, 'EMAIL')]    = body.email;
    if (body.password !== undefined) updates[credKey(body.persona, 'PASSWORD')] = body.password;
  } else if (body.key && body.value !== undefined) {
    updates[body.key] = body.value;
  }

  if (!Object.keys(updates).length) {
    return NextResponse.json({ ok: false, error: 'Nothing to update' }, { status: 400 });
  }

  try {
    await writeEnv(updates);
    return NextResponse.json({ ok: true, updated: Object.keys(updates) });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
