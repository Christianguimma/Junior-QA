import type { PersonaProfile } from './types';

export const personaProfiles: Record<string, PersonaProfile> = {
  'first-time-user': {
    id: 'first-time-user',
    name: 'First-time user',
    description: 'New visitor exploring onboarding, signup, and introductory flows.',
    explorationPriorities: ['navigation', 'authentication', 'forms', 'search', 'accessibility'],
    riskProfile: 'conservative',
    preferredFlows: ['signup', 'register', 'welcome', 'onboarding', 'tutorial', 'get started'],
    permissions: ['read', 'signup'],
    restrictedFlows: ['admin', 'billing', 'delete', 'settings-change'],
    accessibilitySettings: { auditEnabled: true, keyboardCheckEnabled: true },
    navigationStyle: 'breadth-first',
  },
  'returning-user': {
    id: 'returning-user',
    name: 'Returning user',
    description: 'Authenticated user revisiting dashboard, orders, and saved content.',
    explorationPriorities: ['navigation', 'search', 'forms', 'state-persistence', 'filters'],
    riskProfile: 'balanced',
    preferredFlows: ['dashboard', 'orders', 'profile', 'recent', 'saved', 'history'],
    permissions: ['read', 'write'],
    restrictedFlows: ['admin', 'delete'],
    accessibilitySettings: { auditEnabled: true, keyboardCheckEnabled: false },
    navigationStyle: 'task-focused',
  },
  admin: {
    id: 'admin',
    name: 'Admin',
    description: 'Privileged operator exploring management, settings, and configuration areas.',
    explorationPriorities: ['settings', 'navigation', 'forms', 'create-edit-delete', 'filters'],
    riskProfile: 'balanced',
    preferredFlows: ['settings', 'admin', 'manage', 'users', 'roles', 'configuration', 'audit'],
    permissions: ['read', 'write', 'admin'],
    restrictedFlows: [],
    accessibilitySettings: { auditEnabled: true, keyboardCheckEnabled: true },
    navigationStyle: 'depth-first',
  },
  'readonly-user': {
    id: 'readonly-user',
    name: 'Read-only user',
    description: 'Viewer with read access only; edit and mutation flows should be avoided.',
    explorationPriorities: ['navigation', 'search', 'filters', 'accessibility', 'console-network'],
    riskProfile: 'conservative',
    preferredFlows: ['view', 'report', 'dashboard', 'search', 'export'],
    permissions: ['read'],
    allowedActions: ['navigate', 'click', 'search', 'select', 'goBack', 'wait', 'waitForLoadState', 'screenshot', 'noop', 'stop'],
    restrictedFlows: ['edit', 'save', 'delete', 'update', 'submit', 'create', 'upload', 'settings-change'],
    accessibilitySettings: { auditEnabled: true, keyboardCheckEnabled: true },
    navigationStyle: 'breadth-first',
  },
  'premium-user': {
    id: 'premium-user',
    name: 'Premium user',
    description: 'Paid subscriber exploring premium-only features and upgrade paths.',
    explorationPriorities: ['navigation', 'forms', 'search', 'settings', 'state-persistence'],
    riskProfile: 'balanced',
    preferredFlows: ['premium', 'upgrade', 'subscription', 'billing', 'pro', 'exclusive'],
    permissions: ['read', 'write', 'premium'],
    restrictedFlows: ['admin', 'delete'],
    accessibilitySettings: { auditEnabled: true, keyboardCheckEnabled: false },
    navigationStyle: 'task-focused',
  },
  'mobile-only-user': {
    id: 'mobile-only-user',
    name: 'Mobile-only user',
    description: 'Mobile-first visitor; responsive layout and compact navigation are prioritized.',
    explorationPriorities: ['responsiveness', 'navigation', 'search', 'forms', 'accessibility'],
    riskProfile: 'conservative',
    preferredFlows: ['menu', 'hamburger', 'mobile', 'app', 'touch'],
    permissions: ['read', 'write'],
    restrictedFlows: [],
    accessibilitySettings: { auditEnabled: true, keyboardCheckEnabled: true },
    navigationStyle: 'breadth-first',
    viewport: { width: 390, height: 844 },
  },
  'accessibility-user': {
    id: 'accessibility-user',
    name: 'Accessibility user',
    description: 'Assistive-technology user prioritizing keyboard, contrast, and screen-reader paths.',
    explorationPriorities: ['accessibility', 'navigation', 'forms', 'search'],
    riskProfile: 'conservative',
    preferredFlows: ['accessibility', 'contrast', 'keyboard', 'skip', 'screen reader', 'aria'],
    permissions: ['read'],
    restrictedFlows: ['checkout', 'payment'],
    accessibilitySettings: { auditEnabled: true, keyboardCheckEnabled: true },
    navigationStyle: 'breadth-first',
  },
  'anonymous-visitor': {
    id: 'anonymous-visitor',
    name: 'Anonymous visitor',
    description: 'Unauthenticated guest exploring marketing, signup, login, and paywall flows.',
    explorationPriorities: ['authentication', 'navigation', 'search', 'forms', 'accessibility'],
    riskProfile: 'conservative',
    preferredFlows: ['sign in', 'log in', 'register', 'pricing', 'paywall', 'trial', 'demo'],
    permissions: ['read', 'signup'],
    restrictedFlows: ['admin', 'settings', 'delete', 'billing'],
    accessibilitySettings: { auditEnabled: true, keyboardCheckEnabled: true },
    navigationStyle: 'breadth-first',
  },
};

// ── Casting Portal persona profiles ──────────────────────────────────────────
// Dashboard persona IDs follow the pattern: {cluster}_{role}_{name}
// e.g. uk_artist_matthew, us_agent_james, ca_cd_sarah
// Map these to the closest generic agent persona profile.

const castingPortalPersonaProfiles: Record<string, PersonaProfile> = {
  artist: {
    id: 'artist',
    name: 'Artist',
    description: 'Talent / performer exploring diary, payments, schedule, contracts, and inbox.',
    explorationPriorities: ['navigation', 'forms', 'state-persistence', 'accessibility'],
    riskProfile: 'conservative',
    preferredFlows: ['diary', 'payments', 'schedule', 'contracts', 'inbox', 'profile', 'applications'],
    permissions: ['read', 'write'],
    restrictedFlows: ['admin', 'delete', 'billing', 'user-management'],
    accessibilitySettings: { auditEnabled: true, keyboardCheckEnabled: true },
    navigationStyle: 'task-focused',
  },
  agent: {
    id: 'agent',
    name: 'Agent',
    description: 'Talent agent managing clients, submissions, and bookings.',
    explorationPriorities: ['navigation', 'forms', 'search', 'filters', 'state-persistence'],
    riskProfile: 'balanced',
    preferredFlows: ['clients', 'submissions', 'bookings', 'roster', 'contacts', 'inbox', 'reports'],
    permissions: ['read', 'write'],
    restrictedFlows: ['admin', 'delete', 'billing'],
    accessibilitySettings: { auditEnabled: true, keyboardCheckEnabled: false },
    navigationStyle: 'task-focused',
  },
  cd: {
    id: 'cd',
    name: 'Casting Director',
    description: 'Casting director creating projects, reviewing talent, and managing breakdowns.',
    explorationPriorities: ['navigation', 'search', 'forms', 'filters', 'state-persistence'],
    riskProfile: 'balanced',
    preferredFlows: ['projects', 'breakdowns', 'talent', 'shortlists', 'sessions', 'inbox'],
    permissions: ['read', 'write'],
    restrictedFlows: ['admin', 'delete'],
    accessibilitySettings: { auditEnabled: true, keyboardCheckEnabled: false },
    navigationStyle: 'task-focused',
  },
  admin: {
    id: 'cp-admin',
    name: 'Platform Admin',
    description: 'Platform administrator managing users, permissions, and system configuration.',
    explorationPriorities: ['navigation', 'forms', 'search', 'filters', 'error-guessing'],
    riskProfile: 'aggressive',
    preferredFlows: ['users', 'permissions', 'settings', 'reports', 'audit-log'],
    permissions: ['read', 'write', 'admin'],
    restrictedFlows: [],
    accessibilitySettings: { auditEnabled: true, keyboardCheckEnabled: false },
    navigationStyle: 'depth-first',
  },
};

function inferCastingPortalRole(id: string): PersonaProfile | undefined {
  // Pattern: {cluster}_{role}_{name}  e.g. uk_artist_matthew
  const lower = id.toLowerCase();
  for (const role of ['artist', 'agent', 'cd', 'admin'] as const) {
    if (lower.includes(`_${role}_`) || lower.startsWith(`${role}_`) || lower.endsWith(`_${role}`)) {
      const profile = castingPortalPersonaProfiles[role];
      // Return a copy with the original passKey as the id so reports show the real persona
      return { ...profile, id };
    }
  }
  return undefined;
}

export function getPersonaProfile(id: string) {
  if (!id) return personaProfiles['anonymous-visitor'];
  // Direct match in generic profiles
  if (personaProfiles[id]) return personaProfiles[id];
  // Infer from Casting Portal passKey convention
  const inferred = inferCastingPortalRole(id);
  if (inferred) return inferred;
  // Final fallback
  return personaProfiles['anonymous-visitor'];
}
