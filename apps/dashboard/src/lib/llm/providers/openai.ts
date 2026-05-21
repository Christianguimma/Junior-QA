import type { LlmClient, LlmCompletionOptions } from '../types';

interface OpenAiConfig {
  apiKey: string;
  model: string;
  baseUrl?: string;
}

export class OpenAiClient implements LlmClient {
  private readonly baseUrl: string;

  constructor(private readonly cfg: OpenAiConfig) {
    this.baseUrl = cfg.baseUrl ?? 'https://api.openai.com/v1';
  }

  async complete({ systemPrompt, userContent, maxTokens = 4096, temperature = 0.2, timeoutMs = 60_000 }: LlmCompletionOptions): Promise<string> {
    const res = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.cfg.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: this.cfg.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userContent },
        ],
        max_tokens: maxTokens,
        temperature,
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!res.ok) throw new Error(`OpenAI API ${res.status}: ${await res.text()}`);

    const payload = await res.json() as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    return payload.choices?.[0]?.message?.content ?? '';
  }
}
