import type { LLMProvider, LLMRequest, LLMResponse } from './types';

/**
 * OpenRouter provider — OpenAI-compatible gateway that routes to 100+ models.
 * Docs: https://openrouter.ai/docs
 *
 * Model IDs follow the format "<provider>/<model>", e.g.:
 *   openai/gpt-4o-mini, anthropic/claude-3.5-haiku, google/gemini-2.0-flash
 */
export class OpenRouterProvider implements LLMProvider {
  readonly id = 'openrouter' as const;

  constructor(
    private readonly apiKey: string,
    readonly model = 'openai/gpt-4o-mini',
    private readonly baseUrl = 'https://openrouter.ai/api/v1',
  ) {}

  async complete(request: LLMRequest): Promise<LLMResponse> {
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://castingportal.local',
        'X-Title': 'Casting Portal QA Agent',
      },
      body: JSON.stringify({
        model: this.model,
        messages: request.messages,
        max_tokens: request.maxTokens ?? 800,
        temperature: request.temperature ?? 0.2,
        response_format: request.responseFormat === 'json' ? { type: 'json_object' } : undefined,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenRouter request failed: ${response.status} ${await response.text()}`);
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
