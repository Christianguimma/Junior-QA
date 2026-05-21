export type LLMProviderId =
  | 'mock'
  | 'gemini'
  | 'openai'
  | 'claude'
  | 'azure-openai'
  | 'ollama'
  | 'openrouter';

export interface LLMMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface LLMRequest {
  messages: LLMMessage[];
  maxTokens?: number;
  temperature?: number;
  responseFormat?: 'text' | 'json';
}

export interface LLMResponse {
  content: string;
  provider: LLMProviderId;
  model: string;
  usage?: {
    promptTokens?: number;
    completionTokens?: number;
  };
}

export interface LLMProviderConfig {
  provider: LLMProviderId;
  model?: string;
  apiKey?: string;
  baseUrl?: string;
  maxTokens?: number;
  /** Azure OpenAI: deployment name (required for azure-openai) */
  deploymentName?: string;
  /** Azure OpenAI: API version, e.g. "2024-02-01" */
  apiVersion?: string;
}

export interface LLMProvider {
  readonly id: LLMProviderId;
  readonly model: string;
  complete(request: LLMRequest): Promise<LLMResponse>;
}
