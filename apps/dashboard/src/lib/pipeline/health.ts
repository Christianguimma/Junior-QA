/**
 * Pre-pipeline environment health check.
 * Validates URL reachability, credential availability, and AI provider config
 * before a pipeline starts, surfacing actionable warnings to the user.
 */
import { readEnv } from '../env/envService';
import { resolveCredentials } from '../credentials/resolver';

export interface HealthCheckResult {
  ok: boolean;
  issues: string[];
}

export async function checkEnvironmentHealth(
  baseUrl: string,
  personaId: string,
): Promise<HealthCheckResult> {
  const issues: string[] = [];

  // 1. URL reachability
  try {
    const res = await fetch(baseUrl, { method: 'HEAD', signal: AbortSignal.timeout(8000) });
    if (res.status >= 500) issues.push(`Target URL returned HTTP ${res.status} — the environment may be down`);
  } catch (e) {
    issues.push(`Target URL unreachable: ${e instanceof Error ? e.message : String(e)}`);
  }

  // 2. Credentials
  const creds = await resolveCredentials(personaId);
  if (!creds) {
    issues.push(`No credentials found for persona "${personaId}" — the agent will explore without login`);
  }

  // 3. AI provider key
  const env = await readEnv();
  const provider = (env['AI_PROVIDER'] || 'gemini').toLowerCase();
  const hasKey =
    (provider === 'gemini'     && Boolean(env['GEMINI_API_KEY']))     ||
    (provider === 'openai'     && Boolean(env['OPENAI_API_KEY']))     ||
    (provider === 'claude'     && Boolean(env['ANTHROPIC_API_KEY']))  ||
    (provider === 'azure-openai' && Boolean(env['AZURE_OPENAI_API_KEY'])) ||
    (provider === 'openrouter' && Boolean(env['OPENROUTER_API_KEY'])) ||
    provider === 'ollama'; // no key required for local Ollama

  if (!hasKey) {
    issues.push(`AI provider "${provider}" has no API key — configure it in Settings`);
  }

  return { ok: issues.length === 0, issues };
}
