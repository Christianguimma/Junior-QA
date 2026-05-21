/**
 * Self-healing selector strategies.
 *
 * When a selector fails, the runner calls `healSelector` to generate a
 * prioritised list of alternative selectors and logs the healed strategy.
 */

export type SelectorStrategy = 'exact' | 'text' | 'aria-label' | 'role' | 'partial-text' | 'placeholder' | 'nth-child';

export interface HealedSelector {
  original: string;
  healed: string;
  strategy: SelectorStrategy;
}

/**
 * From a failing CSS/XPath/text selector, produce an ordered list of
 * fallback selectors to attempt.
 */
export function generateFallbacks(selector: string, context?: { label?: string; text?: string; role?: string }): string[] {
  const fallbacks: string[] = [];

  // 1. Try text= if we have visible text
  if (context?.text) {
    fallbacks.push(`text=${context.text}`);
    fallbacks.push(`text=${context.text.trim().slice(0, 30)}`);
  }

  // 2. Try aria-label=
  if (context?.label) {
    fallbacks.push(`[aria-label="${context.label}"]`);
    fallbacks.push(`[aria-label*="${context.label.split(' ')[0]}"]`);
  }

  // 3. Try role + name
  if (context?.role && context?.text) {
    fallbacks.push(`role=${context.role}[name="${context.text}"]`);
  }

  // 4. Relax CSS selector — strip :nth-child specificity
  if (selector.includes(':nth-child')) {
    fallbacks.push(selector.replace(/:nth-child\(\d+\)/g, ''));
  }

  // 5. Partial class match — strip BEM modifier
  const classMatch = selector.match(/\.([a-zA-Z0-9_-]+)/);
  if (classMatch) {
    const baseClass = classMatch[1].split('--')[0].split('__')[0];
    fallbacks.push(`[class*="${baseClass}"]`);
  }

  // 6. ID relaxation
  if (selector.startsWith('#')) {
    const id = selector.slice(1);
    fallbacks.push(`[id*="${id}"]`);
  }

  // 7. data-testid guess
  if (context?.text) {
    const id = context.text.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    fallbacks.push(`[data-testid="${id}"]`);
    fallbacks.push(`[data-testid*="${id.split('-')[0]}"]`);
  }

  return [...new Set(fallbacks)].slice(0, 6);
}

/**
 * Parse a failure log line to extract the selector that failed.
 */
export function extractFailedSelector(logLine: string): string | null {
  const patterns = [
    /selector['":\s]+['"]([^'"]+)['"]/i,
    /locator\('([^']+)'\)/i,
    /Unable to locate[^"]*"([^"]+)"/i,
    /No element found[^"]*"([^"]+)"/i,
  ];
  for (const pattern of patterns) {
    const match = logLine.match(pattern);
    if (match?.[1]) return match[1];
  }
  return null;
}

/**
 * Build a descriptive healing log entry.
 */
export function buildHealingLog(original: string, healed: string, strategy: SelectorStrategy): string {
  return `[SELF-HEAL] Selector "${original}" failed → trying "${healed}" via ${strategy} strategy`;
}
