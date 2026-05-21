import type { LlmClient, LlmCompletionOptions } from '../types';

interface OllamaConfig {
  model: string;
  baseUrl?: string;
}

export class OllamaClient implements LlmClient {
  private readonly baseUrl: string;

  constructor(private readonly cfg: OllamaConfig) {
    this.baseUrl = cfg.baseUrl ?? 'http://localhost:11434';
  }

  async complete({ systemPrompt, userContent, maxTokens = 4096, temperature = 0.2, timeoutMs = 120_000 }: LlmCompletionOptions): Promise<string> {
    const res = await fetch(`${this.baseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: this.cfg.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userContent },
        ],
        options: { temperature, num_predict: maxTokens },
        stream: false,
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!res.ok) throw new Error(`Ollama ${res.status}: ${await res.text()}`);

    const payload = await res.json() as {
      message?: { content?: string };
    };
    return payload.message?.content ?? '';
  }
}
