import type { LLMProvider, LLMRequest, LLMResponse } from './types';

/**
 * Ollama provider — OpenAI-compatible local inference server.
 * No API key required. Default base URL: http://localhost:11434/v1
 *
 * Docs: https://github.com/ollama/ollama/blob/main/docs/openai.md
 */
export class OllamaProvider implements LLMProvider {
  readonly id = 'ollama' as const;

  constructor(
    readonly model = 'llama3',
    private readonly baseUrl = 'http://localhost:11434/v1',
  ) {}

  async complete(request: LLMRequest): Promise<LLMResponse> {
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: this.model,
        messages: request.messages,
        max_tokens: request.maxTokens ?? 800,
        temperature: request.temperature ?? 0.2,
        // Ollama supports json format via response_format
        ...(request.responseFormat === 'json' ? { format: 'json' } : {}),
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama request failed: ${response.status} ${await response.text()}`);
    }

    const payload = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
      usage?: { prompt_tokens?: number; completion_tokens?: number };
    };

    return {
      provider: this.id,
      model: this.model,
      content: payload.choices?.[0]?.message?.content || '{}',
      usage: {
        promptTokens: payload.usage?.prompt_tokens,
        completionTokens: payload.usage?.completion_tokens,
      },
    };
  }
}
