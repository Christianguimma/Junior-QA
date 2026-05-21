import type { LlmClient, LlmCompletionOptions } from '../types';

interface GeminiConfig {
  apiKey: string;
  model: string;
}

export class GeminiClient implements LlmClient {
  constructor(private readonly cfg: GeminiConfig) {}

  async complete({ systemPrompt, userContent, maxTokens = 4096, temperature = 0.2, timeoutMs = 60_000 }: LlmCompletionOptions): Promise<string> {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${this.cfg.model}:generateContent?key=${encodeURIComponent(this.cfg.apiKey)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: `${systemPrompt}\n\n${userContent}` }] }],
        generationConfig: { temperature, maxOutputTokens: maxTokens },
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!res.ok) throw new Error(`Gemini API ${res.status}: ${await res.text()}`);

    const payload = await res.json() as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    return payload.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('') ?? '';
  }
}
