import type { LLMProvider, LLMRequest, LLMResponse } from './types';

/**
 * Azure OpenAI provider.
 * Endpoint format:
 *   https://<resource>.openai.azure.com/openai/deployments/<deployment>/chat/completions?api-version=<version>
 */
export class AzureOpenAIProvider implements LLMProvider {
  readonly id = 'azure-openai' as const;
  readonly model: string;

  constructor(
    private readonly apiKey: string,
    private readonly endpoint: string,
    private readonly deploymentName: string,
    private readonly apiVersion = '2024-02-01',
  ) {
    this.model = deploymentName;
  }

  async complete(request: LLMRequest): Promise<LLMResponse> {
    const url = `${this.endpoint.replace(/\/$/, '')}/openai/deployments/${this.deploymentName}/chat/completions?api-version=${this.apiVersion}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'api-key': this.apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: request.messages,
        max_tokens: request.maxTokens ?? 800,
        temperature: request.temperature ?? 0.2,
        response_format: request.responseFormat === 'json' ? { type: 'json_object' } : undefined,
      }),
    });

    if (!response.ok) {
      throw new Error(`Azure OpenAI request failed: ${response.status} ${await response.text()}`);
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
