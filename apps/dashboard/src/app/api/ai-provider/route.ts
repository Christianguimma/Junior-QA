/**
 * AI Provider settings API.
 * Reads and writes .env.local via the shared EnvService.
 */
import { NextResponse } from 'next/server';
import { readEnv, writeEnv } from '@/lib/env/envService';

type ProviderId = 'gemini' | 'openai' | 'claude' | 'azure-openai' | 'ollama' | 'openrouter' | 'cursor';

interface ProviderMeta {
  id: ProviderId;
  keyVars: string[];
  modelVar: string;
  defaultModel: string;
  localOnly?: boolean;
  baseUrlVar?: string;
}

const PROVIDERS: ProviderMeta[] = [
  { id: 'gemini',       keyVars: ['GEMINI_API_KEY'],       modelVar: 'GEMINI_MODEL',            defaultModel: 'gemini-2.0-flash'        },
  { id: 'openai',       keyVars: ['OPENAI_API_KEY'],       modelVar: 'OPENAI_MODEL',            defaultModel: 'gpt-4o-mini'             },
  { id: 'claude',       keyVars: ['ANTHROPIC_API_KEY'],    modelVar: 'ANTHROPIC_MODEL',         defaultModel: 'claude-3-5-haiku-latest' },
  { id: 'azure-openai', keyVars: ['AZURE_OPENAI_API_KEY'], modelVar: 'AZURE_OPENAI_DEPLOYMENT', defaultModel: 'gpt-4o', baseUrlVar: 'AZURE_OPENAI_ENDPOINT' },
  { id: 'ollama',       keyVars: [],                       modelVar: 'OLLAMA_MODEL',            defaultModel: 'llama3', localOnly: true, baseUrlVar: 'OLLAMA_BASE_URL' },
  { id: 'openrouter',   keyVars: ['OPENROUTER_API_KEY'],   modelVar: 'OPENROUTER_MODEL',        defaultModel: 'openai/gpt-4o-mini'      },
  { id: 'cursor',       keyVars: ['CURSOR_API_KEY'],       modelVar: 'CURSOR_MODEL',            defaultModel: 'claude-sonnet-4-5'       },
];

/**
 * GET /api/ai-provider
 * Optional ?key=VAR_NAME returns a single env var value.
 */
export async function GET(request: Request) {
  const env = await readEnv();

  const url = new URL(request.url);
  const singleKey = url.searchParams.get('key');
  if (singleKey) {
    return NextResponse.json({ key: singleKey, value: env[singleKey] ?? '' });
  }

  const activeProvider = (env['AI_PROVIDER'] || '').toLowerCase() || 'mock';
  const activeModel    = env['AI_MODEL'] ?? '';

  const providers: Record<string, {
    configured: boolean; model: string; hasKey: boolean;
    baseUrl?: string; apiVersion?: string; deploymentName?: string;
  }> = {};

  for (const meta of PROVIDERS) {
    const hasKey = meta.localOnly ? true : meta.keyVars.some((k) => Boolean(env[k]));
    providers[meta.id] = {
      configured: hasKey,
      model:  env[meta.modelVar] ?? meta.defaultModel,
      hasKey,
      baseUrl: meta.baseUrlVar ? (env[meta.baseUrlVar] ?? '') : undefined,
      ...(meta.id === 'azure-openai' ? {
        deploymentName: env['AZURE_OPENAI_DEPLOYMENT'] ?? '',
        apiVersion:     env['AZURE_OPENAI_API_VERSION'] ?? '2024-02-01',
      } : {}),
    };
  }

  return NextResponse.json({ activeProvider, activeModel, providers });
}

/**
 * POST /api/ai-provider
 * Updates one or more env vars in .env.local.
 */
export async function POST(request: Request) {
  const body = await request.json() as {
    activeProvider?: string;
    activeModel?: string;
    key?: string;
    value?: string;
    provider?: {
      id: ProviderId;
      apiKey?: string;
      model?: string;
      baseUrl?: string;
      deploymentName?: string;
      apiVersion?: string;
      cursorApiKey?: string;
    };
  };

  const updates: Record<string, string> = {};

  if (body.activeProvider !== undefined) updates['AI_PROVIDER'] = body.activeProvider;
  if (body.activeModel    !== undefined) updates['AI_MODEL']    = body.activeModel;
  if (body.key !== undefined && body.value !== undefined) updates[body.key] = body.value;

  if (body.provider) {
    const { id, apiKey, model, baseUrl, deploymentName, apiVersion, cursorApiKey } = body.provider;
    const meta = PROVIDERS.find((p) => p.id === id);
    if (meta) {
      if (apiKey       !== undefined && meta.keyVars[0]) updates[meta.keyVars[0]]  = apiKey;
      if (model        !== undefined)                    updates[meta.modelVar]    = model;
      if (baseUrl      !== undefined && meta.baseUrlVar) updates[meta.baseUrlVar]  = baseUrl;
      if (id === 'azure-openai') {
        if (deploymentName !== undefined) updates['AZURE_OPENAI_DEPLOYMENT']  = deploymentName;
        if (apiVersion     !== undefined) updates['AZURE_OPENAI_API_VERSION'] = apiVersion;
      }
      if (id === 'cursor' && cursorApiKey !== undefined) updates['CURSOR_API_KEY'] = cursorApiKey;
    }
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
