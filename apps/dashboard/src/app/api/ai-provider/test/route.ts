/**
 * POST /api/ai-provider/test
 * Sends a minimal ping request to the configured provider to verify connectivity.
 */
import { NextResponse } from 'next/server';
import { readEnv } from '@/lib/env/envService';

type ProviderId = 'gemini' | 'openai' | 'claude' | 'azure-openai' | 'ollama' | 'openrouter' | 'cursor';

const PING_MESSAGES = [
  { role: 'user' as const, content: 'Reply with the single word: pong' },
];

export async function POST(request: Request) {
  const { providerId } = await request.json() as { providerId: ProviderId };

  const env = await readEnv();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  try {
    switch (providerId) {
      case 'gemini': {
        const key = env['GEMINI_API_KEY'];
        if (!key) return NextResponse.json({ ok: false, error: 'No GEMINI_API_KEY set — add it in Settings' });
        const model = env['GEMINI_MODEL'] || 'gemini-2.0-flash';
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ role: 'user', parts: [{ text: 'Reply with the single word: pong' }] }],
              generationConfig: { maxOutputTokens: 10 },
            }),
            signal: controller.signal,
          },
        );
        if (!res.ok) throw new Error(`Gemini ${res.status}: ${await res.text()}`);
        return NextResponse.json({ ok: true, provider: providerId });
      }

      case 'openai': {
        const key = env['OPENAI_API_KEY'];
        if (!key) return NextResponse.json({ ok: false, error: 'No OPENAI_API_KEY set — add it in Settings' });
        const model = env['OPENAI_MODEL'] || 'gpt-4o-mini';
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ model, messages: PING_MESSAGES, max_tokens: 10 }),
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`OpenAI ${res.status}: ${await res.text()}`);
        return NextResponse.json({ ok: true, provider: providerId });
      }

      case 'claude': {
        const key = env['ANTHROPIC_API_KEY'];
        if (!key) return NextResponse.json({ ok: false, error: 'No ANTHROPIC_API_KEY set — add it in Settings' });
        const model = env['ANTHROPIC_MODEL'] || 'claude-3-5-haiku-latest';
        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'Content-Type': 'application/json' },
          body: JSON.stringify({ model, max_tokens: 10, messages: PING_MESSAGES }),
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Anthropic ${res.status}: ${await res.text()}`);
        return NextResponse.json({ ok: true, provider: providerId });
      }

      case 'azure-openai': {
        const key = env['AZURE_OPENAI_API_KEY'];
        const endpoint = env['AZURE_OPENAI_ENDPOINT'];
        if (!key || !endpoint) return NextResponse.json({ ok: false, error: 'AZURE_OPENAI_API_KEY and AZURE_OPENAI_ENDPOINT are required' });
        const deployment = env['AZURE_OPENAI_DEPLOYMENT'] || 'gpt-4o';
        const apiVersion = env['AZURE_OPENAI_API_VERSION'] || '2024-02-01';
        const url = `${endpoint.replace(/\/$/, '')}/openai/deployments/${deployment}/chat/completions?api-version=${apiVersion}`;
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'api-key': key, 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: PING_MESSAGES, max_tokens: 10 }),
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Azure OpenAI ${res.status}: ${await res.text()}`);
        return NextResponse.json({ ok: true, provider: providerId });
      }

      case 'ollama': {
        // Hit /api/tags only — no inference needed, no timeout risk.
        // A full chat completion with llama3 can take 30-60s on first load.
        const baseUrl = (env['OLLAMA_BASE_URL'] || 'http://127.0.0.1:11434').replace(/\/+$/, '');
        const model = (env['OLLAMA_MODEL'] || 'llama3').replace(':latest', '');

        const res = await fetch(`${baseUrl}/api/tags`, { signal: controller.signal });
        if (!res.ok) throw new Error(`Ollama ${res.status}: ${await res.text()}`);

        const data = await res.json() as { models?: Array<{ name: string }> };
        const available = (data.models ?? []).map((m) => m.name.replace(':latest', ''));
        const found = available.some((n) => n === model || n.startsWith(model));

        if (!found) {
          return NextResponse.json({
            ok: false,
            error: `Ollama is running but "${model}" is not pulled.\nRun: ollama pull ${model}\nInstalled: ${available.join(', ') || '(none)'}`,
          });
        }

        return NextResponse.json({
          ok: true,
          provider: providerId,
          detail: `${model} ready · ${available.length} model(s) installed`,
        });
      }

      case 'openrouter': {
        const key = env['OPENROUTER_API_KEY'];
        if (!key) return NextResponse.json({ ok: false, error: 'No OPENROUTER_API_KEY set — add it in Settings' });
        const model = env['OPENROUTER_MODEL'] || 'openai/gpt-4o-mini';
        const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${key}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://castingportal.local',
          },
          body: JSON.stringify({ model, messages: PING_MESSAGES, max_tokens: 10 }),
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`OpenRouter ${res.status}: ${await res.text()}`);
        return NextResponse.json({ ok: true, provider: providerId });
      }

      case 'cursor': {
        const key = env['CURSOR_API_KEY'];
        if (!key) {
          return NextResponse.json({
            ok: false,
            error: 'No CURSOR_API_KEY set. Get yours from https://cursor.com/dashboard/cloud-agents and paste it below.',
          });
        }
        // Verify the key by listing models via the Cursor API
        const res = await fetch('https://api.cursor.sh/v1/models', {
          headers: { Authorization: `Bearer ${key}` },
          signal: controller.signal,
        });
        if (!res.ok) {
          if (res.status === 401) return NextResponse.json({ ok: false, error: 'CURSOR_API_KEY is invalid or expired — generate a new one at cursor.com/dashboard' });
          throw new Error(`Cursor API ${res.status}: ${await res.text()}`);
        }
        return NextResponse.json({ ok: true, provider: providerId, detail: 'Cursor API key verified — ready to run tests' });
      }

      default:
        return NextResponse.json({ ok: false, error: `Unknown provider: ${providerId}` });
    }
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    // Surface a clearer error for connection-refused / ECONNREFUSED
    const friendly = msg.includes('fetch failed') || msg.includes('ECONNREFUSED')
      ? `Cannot reach ${providerId} — is it running? (${msg})`
      : msg;
    return NextResponse.json({ ok: false, error: friendly });
  } finally {
    clearTimeout(timeout);
  }
}
