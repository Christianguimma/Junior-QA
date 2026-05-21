import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { LLMProviderId } from '../llm/types';

function parseEnvFile(content: string) {
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

export function loadProjectEnv(cwd = process.cwd()) {
  const candidates = [join(cwd, '.env'), join(cwd, '.env.local')];
  for (const path of candidates) {
    if (existsSync(path)) {
      parseEnvFile(readFileSync(path, 'utf8'));
    }
  }
}

/**
 * Resolve the active LLM provider from environment variables.
 * Priority: AI_PROVIDER env var → first key that exists → 'mock'.
 */
export function resolveActiveLlmProvider(): LLMProviderId {
  const explicit = (process.env.AI_PROVIDER || '').toLowerCase().trim() as LLMProviderId;
  const valid: LLMProviderId[] = ['gemini', 'openai', 'claude', 'azure-openai', 'ollama', 'openrouter'];
  if (valid.includes(explicit)) return explicit;

  // Auto-detect from which keys are present
  if (process.env.GEMINI_API_KEY)       return 'gemini';
  if (process.env.OPENAI_API_KEY)       return 'openai';
  if (process.env.ANTHROPIC_API_KEY)    return 'claude';
  if (process.env.AZURE_OPENAI_API_KEY) return 'azure-openai';
  if (process.env.OPENROUTER_API_KEY)   return 'openrouter';
  if (process.env.OLLAMA_BASE_URL)      return 'ollama';

  return 'mock';
}

/**
 * Resolve the model name for the active (or a given) provider.
 * Reads AI_MODEL first, then falls back to provider-specific env vars.
 */
export function resolveActiveLlmModel(provider?: LLMProviderId): string {
  if (process.env.AI_MODEL) return process.env.AI_MODEL;
  const p = provider || resolveActiveLlmProvider();
  switch (p) {
    case 'gemini':      return process.env.GEMINI_MODEL      || 'gemini-2.0-flash';
    case 'openai':      return process.env.OPENAI_MODEL      || 'gpt-4o-mini';
    case 'claude':      return process.env.ANTHROPIC_MODEL   || 'claude-3-5-haiku-latest';
    case 'azure-openai':return process.env.AZURE_OPENAI_DEPLOYMENT || 'gpt-4o';
    case 'ollama':      return process.env.OLLAMA_MODEL      || 'llama3';
    case 'openrouter':  return process.env.OPENROUTER_MODEL  || 'openai/gpt-4o-mini';
    default:            return 'mock-reasoning-v1';
  }
}

/**
 * Resolve the API key for a given provider from process.env.
 * Returns undefined for Ollama (no key needed).
 */
export function resolveActiveLlmApiKeyForProvider(provider: LLMProviderId): string | undefined {
  switch (provider) {
    case 'gemini':      return process.env.GEMINI_API_KEY   || process.env.LLM_API_KEY;
    case 'openai':      return process.env.OPENAI_API_KEY   || process.env.LLM_API_KEY;
    case 'claude':      return process.env.ANTHROPIC_API_KEY|| process.env.LLM_API_KEY;
    case 'azure-openai':return process.env.AZURE_OPENAI_API_KEY;
    case 'openrouter':  return process.env.OPENROUTER_API_KEY || process.env.LLM_API_KEY;
    case 'ollama':      return undefined;
    default:            return process.env.LLM_API_KEY;
  }
}

// ── Legacy shims (kept for backward compat with existing callers) ─────────────

/** @deprecated Use resolveActiveLlmProvider() */
export function resolveFreeTierLlmProvider(): LLMProviderId {
  return resolveActiveLlmProvider();
}

/** @deprecated Use resolveActiveLlmApiKeyForProvider(resolveActiveLlmProvider()) */
export function resolveFreeTierLlmApiKey(): string | undefined {
  return resolveActiveLlmApiKeyForProvider(resolveActiveLlmProvider());
}
