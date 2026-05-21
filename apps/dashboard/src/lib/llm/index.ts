/**
 * LLM client factory.
 *
 * Usage:
 *   const client = await createLlmClient();
 *   const response = await client.complete({ systemPrompt, userContent });
 *
 * The active provider is read from .env.local (AI_PROVIDER + provider-specific
 * API key / model vars). Falls back to a "mock" client when no provider is
 * configured, so the app degrades gracefully rather than crashing.
 */

export type { LlmClient, LlmCompletionOptions, LlmProviderConfig } from './types';

import { readEnv } from '../env/envService';
import type { LlmClient, LlmProviderConfig } from './types';
import { GeminiClient } from './providers/gemini';
import { OpenAiClient } from './providers/openai';
import { ClaudeClient } from './providers/claude';
import { AzureOpenAiClient } from './providers/azure-openai';
import { OllamaClient } from './providers/ollama';

/** Read the active provider config from .env.local. */
export async function resolveProviderConfig(): Promise<LlmProviderConfig> {
  const env = await readEnv();
  const raw = (env['AI_PROVIDER'] || '').toLowerCase();
  const validProviders = ['gemini', 'openai', 'claude', 'azure-openai', 'ollama', 'openrouter'] as const;
  type ValidProvider = typeof validProviders[number];
  const provider: ValidProvider = (validProviders as readonly string[]).includes(raw)
    ? (raw as ValidProvider)
    : 'gemini';

  const modelOverride = env['AI_MODEL'];

  switch (provider) {
    case 'gemini':
      return {
        provider,
        model: modelOverride || env['GEMINI_MODEL'] || 'gemini-2.0-flash',
        apiKey: env['GEMINI_API_KEY'],
      };
    case 'openai':
      return {
        provider,
        model: modelOverride || env['OPENAI_MODEL'] || 'gpt-4o-mini',
        apiKey: env['OPENAI_API_KEY'],
      };
    case 'claude':
      return {
        provider,
        model: modelOverride || env['ANTHROPIC_MODEL'] || 'claude-3-5-haiku-latest',
        apiKey: env['ANTHROPIC_API_KEY'],
      };
    case 'azure-openai':
      return {
        provider,
        model: modelOverride || env['AZURE_OPENAI_DEPLOYMENT'] || 'gpt-4o',
        apiKey: env['AZURE_OPENAI_API_KEY'],
        baseUrl: env['AZURE_OPENAI_ENDPOINT'],
        apiVersion: env['AZURE_OPENAI_API_VERSION'] || '2024-02-01',
      };
    case 'ollama':
      return {
        provider,
        model: modelOverride || env['OLLAMA_MODEL'] || 'llama3',
        baseUrl: env['OLLAMA_BASE_URL'] || 'http://localhost:11434',
      };
    case 'openrouter':
      return {
        provider,
        model: modelOverride || env['OPENROUTER_MODEL'] || 'openai/gpt-4o-mini',
        apiKey: env['OPENROUTER_API_KEY'],
        baseUrl: 'https://openrouter.ai/api/v1',
      };
    default:
      return { provider: 'mock', model: 'mock' };
  }
}

/** Mock client returned when no provider is configured. */
class MockClient implements LlmClient {
  async complete(): Promise<string> {
    return '(mock: no AI provider configured — go to Settings to add an API key)';
  }
}

/** Create an LlmClient for the currently-configured provider. */
export async function createLlmClient(): Promise<LlmClient> {
  const cfg = await resolveProviderConfig();

  switch (cfg.provider) {
    case 'gemini':
      if (!cfg.apiKey) return new MockClient();
      return new GeminiClient({ apiKey: cfg.apiKey, model: cfg.model });

    case 'openai':
      if (!cfg.apiKey) return new MockClient();
      return new OpenAiClient({ apiKey: cfg.apiKey, model: cfg.model });

    case 'openrouter':
      if (!cfg.apiKey) return new MockClient();
      return new OpenAiClient({ apiKey: cfg.apiKey, model: cfg.model, baseUrl: cfg.baseUrl });

    case 'claude':
      if (!cfg.apiKey) return new MockClient();
      return new ClaudeClient({ apiKey: cfg.apiKey, model: cfg.model });

    case 'azure-openai':
      if (!cfg.apiKey || !cfg.baseUrl) return new MockClient();
      return new AzureOpenAiClient({
        apiKey: cfg.apiKey,
        endpoint: cfg.baseUrl,
        deployment: cfg.model,
        apiVersion: cfg.apiVersion,
      });

    case 'ollama':
      return new OllamaClient({ model: cfg.model, baseUrl: cfg.baseUrl });

    default:
      return new MockClient();
  }
}

/**
 * Convenience wrapper: create a client, call complete(), and retry up to
 * `maxAttempts` times with exponential backoff on transient failures.
 */
export async function callLlm(
  systemPrompt: string,
  userContent: string,
  maxAttempts = 3,
): Promise<string> {
  const client = await createLlmClient();
  let lastError: unknown;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await client.complete({ systemPrompt, userContent });
    } catch (e) {
      lastError = e;
      if (attempt < maxAttempts - 1) {
        await new Promise((r) => setTimeout(r, 2000 * 2 ** attempt));
      }
    }
  }

  throw lastError;
}
