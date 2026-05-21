/**
 * Credential resolver — single source of truth for looking up persona credentials.
 *
 * Credentials are stored in .env.local as:
 *   CRED_<PERSONA_PASSKEY_UPPER>_EMAIL=...
 *   CRED_<PERSONA_PASSKEY_UPPER>_PASSWORD=...
 *
 * The resolver checks process.env first (populated by Next.js from .env.local
 * at startup) and falls back to reading .env.local directly, which is needed
 * when keys are added after the server starts.
 */
import { readEnv } from '../env/envService';
import type { TestCredentials } from '../types';

/**
 * Resolve email + password for a given persona ID (the passKey).
 * Returns null if no credentials are configured.
 */
export async function resolveCredentials(personaId: string): Promise<TestCredentials | null> {
  const upper = personaId.toUpperCase();
  const emailKey = `CRED_${upper}_EMAIL`;
  const passKey = `CRED_${upper}_PASSWORD`;

  // Fast path: process.env is populated at startup
  if (process.env[emailKey] && process.env[passKey]) {
    return { email: process.env[emailKey]!, password: process.env[passKey]! };
  }

  // Fallback: read .env.local directly (handles credentials added after boot)
  const env = await readEnv();
  const email = env[emailKey];
  const password = env[passKey];

  return email && password ? { email, password } : null;
}

/**
 * Check whether credentials exist for a persona without returning them.
 * Useful for UI status indicators.
 */
export async function hasCredentials(personaId: string): Promise<boolean> {
  const creds = await resolveCredentials(personaId);
  return creds !== null;
}
