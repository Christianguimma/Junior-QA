/**
 * Capability registry — single source of truth for all agent capability metadata.
 * Used by the Command Center UI, session detail page, and findings display.
 */

import type { ExplorationStartConfig } from './types';

export type CapabilityKey = keyof Pick<ExplorationStartConfig,
  | 'accessibilityAuditEnabled'
  | 'visualIntelligenceEnabled'
  | 'networkIntelligenceEnabled'
  | 'generateTests'
  | 'securitySmokeEnabled'
  | 'storageAuditEnabled'
  | 'authStateValidationEnabled'
  | 'performanceMonitoringEnabled'
  | 'brokenLinkDetectionEnabled'
  | 'formValidationEnabled'
  | 'multiViewportEnabled'
  | 'consoleErrorCaptureEnabled'
  | 'keyboardNavigationEnabled'
  | 'apiContractValidationEnabled'
  | 'learningEnabled'
  | 'recoveryEnabled'
>;

export interface CapabilityMeta {
  key: CapabilityKey;
  label: string;
  description: string;
  icon: string;
  group: 'core' | 'security' | 'performance' | 'coverage' | 'advanced';
  /** Finding categories this capability produces */
  findingCategories: string[];
  /** Default on/off state */
  defaultEnabled: boolean;
  /** Rough cost in step budget */
  stepCost: 'low' | 'medium' | 'high';
}

export const CAPABILITIES: CapabilityMeta[] = [
  // ── Core ──────────────────────────────────────────────────────────────────
  {
    key: 'visualIntelligenceEnabled',
    label: 'Screenshot capture',
    description: 'Saves a screenshot after every step for session replay and visual diffing.',
    icon: '📸',
    group: 'core',
    findingCategories: ['visual'],
    defaultEnabled: true,
    stepCost: 'low',
  },
  {
    key: 'networkIntelligenceEnabled',
    label: 'Network monitoring',
    description: 'Intercepts all XHR/fetch calls; flags 4xx/5xx responses and slow APIs > 2s.',
    icon: '📡',
    group: 'core',
    findingCategories: ['network'],
    defaultEnabled: true,
    stepCost: 'low',
  },
  {
    key: 'accessibilityAuditEnabled',
    label: 'Accessibility (WCAG 2.1)',
    description: 'Checks colour contrast, alt text, ARIA roles, and keyboard reachability on every page.',
    icon: '♿',
    group: 'core',
    findingCategories: ['accessibility'],
    defaultEnabled: true,
    stepCost: 'medium',
  },
  {
    key: 'generateTests',
    label: 'Test generation',
    description: 'Writes a Playwright test file for every critical flow covered during exploration.',
    icon: '🧪',
    group: 'core',
    findingCategories: [],
    defaultEnabled: true,
    stepCost: 'low',
  },

  // ── Security ──────────────────────────────────────────────────────────────
  {
    key: 'securitySmokeEnabled',
    label: 'Security smoke',
    description: 'Checks for XSS vectors, open redirects, exposed tokens, IDOR patterns, and CSP headers.',
    icon: '🔒',
    group: 'security',
    findingCategories: ['security'],
    defaultEnabled: false,
    stepCost: 'high',
  },
  {
    key: 'storageAuditEnabled',
    label: 'Storage & cookies audit',
    description: 'Inspects localStorage, sessionStorage, and cookies for sensitive data and missing security flags.',
    icon: '🍪',
    group: 'security',
    findingCategories: ['security', 'functional'],
    defaultEnabled: false,
    stepCost: 'low',
  },
  {
    key: 'authStateValidationEnabled',
    label: 'Auth state validation',
    description: 'Tests protected route access, session persistence, token refresh, and logout invalidation.',
    icon: '🔑',
    group: 'security',
    findingCategories: ['security', 'functional'],
    defaultEnabled: false,
    stepCost: 'medium',
  },

  // ── Performance ───────────────────────────────────────────────────────────
  {
    key: 'performanceMonitoringEnabled',
    label: 'Performance monitoring',
    description: 'Records Navigation Timing, LCP, and CLS on every page. Flags pages loading > 3s.',
    icon: '⚡',
    group: 'performance',
    findingCategories: ['performance'],
    defaultEnabled: false,
    stepCost: 'low',
  },
  {
    key: 'brokenLinkDetectionEnabled',
    label: 'Broken link detection',
    description: 'Validates every <a href> on visited pages and reports 404s and dead links.',
    icon: '🔗',
    group: 'performance',
    findingCategories: ['functional'],
    defaultEnabled: false,
    stepCost: 'high',
  },

  // ── Coverage ──────────────────────────────────────────────────────────────
  {
    key: 'formValidationEnabled',
    label: 'Form validation audit',
    description: 'Submits every form with empty, invalid, and boundary values to verify error handling.',
    icon: '📋',
    group: 'coverage',
    findingCategories: ['functional'],
    defaultEnabled: false,
    stepCost: 'high',
  },
  {
    key: 'consoleErrorCaptureEnabled',
    label: 'Console error capture',
    description: 'Captures console.error, console.warn, and unhandled promise rejections on every page.',
    icon: '🖥️',
    group: 'coverage',
    findingCategories: ['console-error'],
    defaultEnabled: false,
    stepCost: 'low',
  },
  {
    key: 'keyboardNavigationEnabled',
    label: 'Keyboard navigation',
    description: 'Tabs through all interactive elements; checks focus indicators, modal trapping, and skip links.',
    icon: '⌨️',
    group: 'coverage',
    findingCategories: ['accessibility'],
    defaultEnabled: false,
    stepCost: 'medium',
  },
  {
    key: 'multiViewportEnabled',
    label: 'Multi-viewport testing',
    description: 'Repeats exploration at mobile (390px), tablet (768px), and desktop (1440px) and flags layout breaks.',
    icon: '📱',
    group: 'coverage',
    findingCategories: ['visual'],
    defaultEnabled: false,
    stepCost: 'high',
  },

  // ── Advanced ──────────────────────────────────────────────────────────────
  {
    key: 'apiContractValidationEnabled',
    label: 'API contract validation',
    description: 'Validates API response schemas, flags missing fields and unexpected HTML error responses.',
    icon: '📊',
    group: 'advanced',
    findingCategories: ['network', 'functional'],
    defaultEnabled: false,
    stepCost: 'medium',
  },
  {
    key: 'learningEnabled',
    label: 'Long-term memory',
    description: 'Persists discovered routes, auth patterns, and known bugs across sessions.',
    icon: '🧠',
    group: 'advanced',
    findingCategories: [],
    defaultEnabled: false,
    stepCost: 'low',
  },
  {
    key: 'recoveryEnabled',
    label: 'Self-healing selectors',
    description: 'Retries failing selectors with text= → aria-label= → role= fallback strategies.',
    icon: '🔧',
    group: 'advanced',
    findingCategories: [],
    defaultEnabled: false,
    stepCost: 'low',
  },
];

export const CAPABILITY_GROUPS: Record<CapabilityMeta['group'], { label: string; color: string; description: string }> = {
  core: { label: 'Core', color: 'text-primary', description: 'Enabled by default on every run' },
  security: { label: 'Security', color: 'text-red-400', description: 'Find vulnerabilities and auth issues' },
  performance: { label: 'Performance', color: 'text-yellow-400', description: 'Measure speed and detect broken links' },
  coverage: { label: 'Coverage', color: 'text-blue-400', description: 'Maximise what the agent explores' },
  advanced: { label: 'Advanced', color: 'text-purple-400', description: 'Power features for deep testing' },
};

export function getCapabilityByKey(key: CapabilityKey): CapabilityMeta | undefined {
  return CAPABILITIES.find((c) => c.key === key);
}

export function getDefaultCapabilities(): Record<CapabilityKey, boolean> {
  return Object.fromEntries(
    CAPABILITIES.map((c) => [c.key, c.defaultEnabled]),
  ) as Record<CapabilityKey, boolean>;
}

/** Estimate total step overhead from enabled capabilities */
export function estimateStepOverhead(enabled: Record<string, boolean>): number {
  const cost = { low: 1, medium: 3, high: 6 };
  return CAPABILITIES
    .filter((c) => enabled[c.key])
    .reduce((sum, c) => sum + cost[c.stepCost], 0);
}
