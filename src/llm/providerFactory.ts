import { AzureOpenAIProvider } from './azureOpenAIProvider';
import { ClaudeProvider } from './claudeProvider';
import { GeminiProvider } from './geminiProvider';
import { MockLLMProvider } from './mockProvider';
import { OllamaProvider } from './ollamaProvider';
import { OpenAIProvider } from './openaiProvider';
import { OpenRouterProvider } from './openrouterProvider';
import type { LLMProvider, LLMProviderConfig } from './types';

/** Resolve the correct API key for a specific provider (avoids cross-provider key leaks). */
function resolveApiKey(config: LLMProviderConfig): string | undefined {
  if (config.apiKey) return config.apiKey;
  switch (config.provider) {
    case 'gemini':      return process.env.GEMINI_API_KEY || process.env.LLM_API_KEY;
    case 'openai':      return process.env.OPENAI_API_KEY || process.env.LLM_API_KEY;
    case 'claude':      return process.env.ANTHROPIC_API_KEY || process.env.LLM_API_KEY;
    case 'azure-openai':return process.env.AZURE_OPENAI_API_KEY;
    case 'openrouter':  return process.env.OPENROUTER_API_KEY || process.env.LLM_API_KEY;
    case 'ollama':      return undefined; // no key needed
    default:            return process.env.LLM_API_KEY;
  }
}

export function createLLMProvider(config: LLMProviderConfig): LLMProvider {
  const apiKey = resolveApiKey(config);

  switch (config.provider) {
    case 'gemini':
      if (!apiKey) return new MockLLMProvider('mock-gemini-fallback');
      return new GeminiProvider(
        apiKey,
        config.model || process.env.GEMINI_MODEL || 'gemini-2.0-flash',
        config.baseUrl,
      );

    case 'openai':
      if (!apiKey) return new MockLLMProvider('mock-openai-fallback');
      return new OpenAIProvider(
        apiKey,
        config.model || process.env.OPENAI_MODEL || 'gpt-4o-mini',
        config.baseUrl,
      );

    case 'claude':
      if (!apiKey) return new MockLLMProvider('mock-claude-fallback');
      return new ClaudeProvider(
        apiKey,
        config.model || process.env.ANTHROPIC_MODEL || 'claude-3-5-haiku-latest',
        config.baseUrl,
      );

    case 'azure-openai': {
      if (!apiKey) return new MockLLMProvider('mock-azure-fallback');
      const endpoint = config.baseUrl || process.env.AZURE_OPENAI_ENDPOINT || '';
      const deployment = config.deploymentName || process.env.AZURE_OPENAI_DEPLOYMENT || config.model || 'gpt-4o';
      const apiVersion = config.apiVersion || process.env.AZURE_OPENAI_API_VERSION || '2024-02-01';
      if (!endpoint) return new MockLLMProvider('mock-azure-no-endpoint');
      return new AzureOpenAIProvider(apiKey, endpoint, deployment, apiVersion);
    }

    case 'ollama':
      return new OllamaProvider(
        config.model || process.env.OLLAMA_MODEL || 'llama3',
        config.baseUrl || process.env.OLLAMA_BASE_URL || 'http://localhost:11434/v1',
      );

    case 'openrouter':
      if (!apiKey) return new MockLLMProvider('mock-openrouter-fallback');
      return new OpenRouterProvider(
        apiKey,
        config.model || process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini',
        config.baseUrl,
      );

    case 'mock':
    default:
      return new MockLLMProvider(config.model || 'mock-reasoning-v1');
  }
}
