/** Shared LLM types used by client and providers. */

export interface LlmCompletionOptions {
  /** System-level instruction prompt */
  systemPrompt: string;
  /** User-facing content / query */
  userContent: string;
  /** Max tokens in the response. Default 4096. */
  maxTokens?: number;
  /** Temperature (creativity). Default 0.2. */
  temperature?: number;
  /** AbortSignal timeout in ms. Default 60s. */
  timeoutMs?: number;
}

/** A resolved AI provider + model combination. */
export interface LlmProviderConfig {
  provider: 'gemini' | 'openai' | 'claude' | 'azure-openai' | 'ollama' | 'openrouter' | 'mock';
  model: string;
  apiKey?: string;
  baseUrl?: string;
  apiVersion?: string;
}

/** The common interface all LLM providers must implement. */
export interface LlmClient {
  /**
   * Generate a completion. Returns the response text.
   * Throws on non-recoverable errors (auth failures, model not found, etc.).
   */
  complete(options: LlmCompletionOptions): Promise<string>;
}
