/**
 * EnvService — single source of truth for reading and writing .env.local.
 *
 * All modules that need env vars should import from here instead of
 * duplicating the parse/serialize logic. This keeps the file format
 * consistent and makes it easy to add caching, validation, or alternative
 * backends (e.g. a secrets manager) in future.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { workspaceRoot } from '../paths';

const ENV_PATH = () => join(workspaceRoot(), '.env.local');

/** Parse a .env-format string into a key→value map. Strips surrounding quotes. */
export function parseEnvContent(content: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const raw of content.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    result[key] = value;
  }
  return result;
}

/**
 * Merge `updates` into an existing .env content string, preserving
 * comments, ordering, and blank lines. New keys are appended at the end.
 */
export function serializeEnvContent(original: string, updates: Record<string, string>): string {
  const updatedKeys = new Set<string>();
  const lines = original.split('\n').map((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return line;
    const eq = trimmed.indexOf('=');
    if (eq <= 0) return line;
    const key = trimmed.slice(0, eq).trim();
    if (key in updates) {
      updatedKeys.add(key);
      return `${key}=${updates[key]}`;
    }
    return line;
  });

  for (const [key, value] of Object.entries(updates)) {
    if (!updatedKeys.has(key)) lines.push(`${key}=${value}`);
  }
  return lines.join('\n');
}

/** Read .env.local and return its contents as a key→value map. */
export async function readEnv(): Promise<Record<string, string>> {
  try {
    const content = await readFile(ENV_PATH(), 'utf8');
    return parseEnvContent(content);
  } catch {
    return {};
  }
}

/** Write a partial set of updates to .env.local (non-destructive). */
export async function writeEnv(updates: Record<string, string>): Promise<void> {
  let existing = '';
  try { existing = await readFile(ENV_PATH(), 'utf8'); } catch { /* new file */ }
  await writeFile(ENV_PATH(), serializeEnvContent(existing, updates), 'utf8');
}

/** Read a single env var from .env.local (falls back to process.env). */
export async function getEnvVar(key: string): Promise<string | undefined> {
  if (process.env[key]) return process.env[key];
  const env = await readEnv();
  return env[key];
}
