/**
 * Browser snapshotting utilities.
 *
 * Provides two strategies for capturing page context before test planning:
 * 1. `getBrowserSnapshot` — launches a headless Playwright browser for a
 *    high-fidelity structural snapshot (title, headings, inputs, buttons).
 * 2. `fetchPageContext` — plain HTML fetch fallback that parses the DOM with
 *    regexes. Used when Playwright is not available or the snapshot script
 *    fails.
 */
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { workspaceRoot } from '../paths';

/** Extract lightweight structural context from a URL via HTTP fetch. */
export async function fetchPageContext(url: string): Promise<string> {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; QA-Agent/1.0)' },
      signal: AbortSignal.timeout(10_000),
    });
    const html = await res.text();

    const title    = html.match(/<title[^>]*>(.*?)<\/title>/is)?.[1]?.replace(/\s+/g, ' ').trim() ?? '';
    const desc     = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)/i)?.[1] ?? '';
    const headings = [...html.matchAll(/<h[1-3][^>]*>(.*?)<\/h[1-3]>/gis)]
      .map((m) => m[1].replace(/<[^>]+>/g, '').trim())
      .filter(Boolean).slice(0, 8).join(' | ');
    const inputs   = [...html.matchAll(/(?:placeholder|name|aria-label)=["']([^"']{3,40})["']/gi)]
      .map((m) => m[1]).filter(Boolean).slice(0, 10).join(', ');
    const buttons  = [...html.matchAll(/<button[^>]*>(.*?)<\/button>/gis)]
      .map((m) => m[1].replace(/<[^>]+>/g, '').trim())
      .filter(Boolean).slice(0, 8).join(', ');

    return [
      `URL: ${url}`,
      `HTTP status: ${res.status}`,
      title     && `Page title: ${title}`,
      desc      && `Meta description: ${desc}`,
      headings  && `Headings: ${headings}`,
      inputs    && `Form fields / labels: ${inputs}`,
      buttons   && `Buttons: ${buttons}`,
    ].filter(Boolean).join('\n');
  } catch (e) {
    return `URL: ${url}\n(Could not snapshot page: ${e instanceof Error ? e.message : e})`;
  }
}

/**
 * Launch a headless Playwright browser via a transient Node script to
 * capture the accessibility tree, headings, and interactive elements.
 * Falls back to `fetchPageContext` on any error.
 */
export async function getBrowserSnapshot(url: string, outputDir: string): Promise<string> {
  const script = `
const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  try {
    await page.goto(${JSON.stringify(url)}, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await page.waitForTimeout(1200);
    const title = await page.title();
    const h = await page.$$eval('h1,h2,h3', els => els.map(e => e.textContent?.trim()).filter(Boolean).slice(0,8));
    const inputs = await page.$$eval('input,select,textarea', els => els.map(e => e.getAttribute('placeholder') || e.getAttribute('aria-label') || e.getAttribute('name')).filter(Boolean).slice(0,10));
    const buttons = await page.$$eval('button,[role=button]', els => els.map(e => e.textContent?.trim()).filter(Boolean).slice(0,10));
    console.log(JSON.stringify({ title, headings: h, inputs, buttons }));
  } catch(e) {
    console.log(JSON.stringify({ error: e.message }));
  } finally {
    await browser.close();
  }
})();`;

  const scriptPath = join(outputDir, '_snapshot.js');
  await writeFile(scriptPath, script, 'utf8');

  const result = spawnSync('node', [scriptPath], {
    cwd: workspaceRoot(),
    env: { ...process.env },
    encoding: 'utf8',
    timeout: 30_000,
  });

  try {
    const data = JSON.parse(result.stdout?.trim() || '{}') as {
      title?: string; headings?: string[]; inputs?: string[]; buttons?: string[]; error?: string;
    };
    if (data.error) throw new Error(data.error);
    return [
      `URL: ${url}`,
      data.title     && `Page title: ${data.title}`,
      data.headings?.length && `Headings: ${data.headings.join(' | ')}`,
      data.inputs?.length   && `Form fields: ${data.inputs.join(', ')}`,
      data.buttons?.length  && `Buttons: ${data.buttons.join(', ')}`,
    ].filter(Boolean).join('\n');
  } catch {
    return fetchPageContext(url);
  }
}
