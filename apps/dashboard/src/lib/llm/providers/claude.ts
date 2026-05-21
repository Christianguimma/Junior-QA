import type { LlmClient, LlmCompletionOptions } from '../types';

interface ClaudeConfig {
  apiKey: string;
  model: string;
}

export class ClaudeClient implements LlmClient {
  constructor(private readonly cfg: ClaudeConfig) {}

  async complete({ systemPrompt, userContent, maxTokens = 4096, temperature = 0.2, timeoutMs = 60_000 }: LlmCompletionOptions): Promise<string> {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': this.cfg.apiKey,
        'anthropic-version': '2023-06-01',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: this.cfg.model,
        max_tokens: maxTokens,
        temperature,
        system: systemPrompt,
        messages: [{ role: 'user', content: userContent }],
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!res.ok) throw new Error(`Anthropic API ${res.status}: ${await res.text()}`);

    const payload = await res.json() as {
      content?: Array<{ type?: string; text?: string }>;
    };
    return payload.content?.filter((c) => c.type === 'text').map((c) => c.text ?? '').join('') ?? '';
  }
}
