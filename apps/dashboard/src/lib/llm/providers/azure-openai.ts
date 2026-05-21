import type { LlmClient, LlmCompletionOptions } from '../types';

interface AzureOpenAiConfig {
  apiKey: string;
  endpoint: string;
  deployment: string;
  apiVersion?: string;
}

export class AzureOpenAiClient implements LlmClient {
  private readonly apiVersion: string;

  constructor(private readonly cfg: AzureOpenAiConfig) {
    this.apiVersion = cfg.apiVersion ?? '2024-02-01';
  }

  async complete({ systemPrompt, userContent, maxTokens = 4096, temperature = 0.2, timeoutMs = 60_000 }: LlmCompletionOptions): Promise<string> {
    const url = `${this.cfg.endpoint}/openai/deployments/${this.cfg.deployment}/chat/completions?api-version=${this.apiVersion}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'api-key': this.cfg.apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userContent },
        ],
        max_tokens: maxTokens,
        temperature,
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!res.ok) throw new Error(`Azure OpenAI ${res.status}: ${await res.text()}`);

    const payload = await res.json() as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    return payload.choices?.[0]?.message?.content ?? '';
  }
}
