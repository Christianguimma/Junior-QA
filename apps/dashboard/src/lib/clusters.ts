/**
 * Staging cluster definitions.
 * All testing runs against these environments only.
 *
 * Persona IDs match the passKeys in local_credentials.json and personas.ts
 * so credential resolution works without any name mapping.
 */

import { PERSONAS, type PersonaRole, type Persona } from './personas';

export interface PersonaEntry {
  id: string;
  label: string;
  role: PersonaRole;
  email: string;
}

export interface Cluster {
  id: string;
  name: string;
  shortName: string;
  flag: string;
  url: string;
  loginUrl: string;
  /** All personas available for this cluster, sourced from personas.ts */
  personas: PersonaEntry[];
  /** Cluster-specific quick test presets */
  presets: Array<{ label: string; goal: string; persona?: string }>;
  allowedDomains: string[];
  color: string;
  bgColor: string;
  borderColor: string;
}

function personasFor(clusterShort: string): PersonaEntry[] {
  return PERSONAS.filter((p: Persona) => p.cluster === clusterShort).map((p: Persona) => ({
    id: p.passKey,
    label: p.name,
    role: p.role,
    email: p.email,
  }));
}

export const CLUSTERS: Cluster[] = [
  {
    id: 'uk-staging',
    name: 'United Kingdom',
    shortName: 'UK',
    flag: '🇬🇧',
    url: 'https://uk.staging.epcastingportal.com',
    loginUrl: 'https://uk.staging.epcastingportal.com/login',
    personas: personasFor('uk'),
    presets: [
      {
        label: 'UK artist full flow',
        goal: 'Log in as a UK artist and explore all navigation sections — Diary, Payments, Schedule, Contracts, Inbox — checking for errors, broken links, and permission issues.',
        persona: 'uk_artist_matthew',
      },
      {
        label: 'Login & auth checks',
        goal: 'Test the login flow including success, invalid credentials, and password reset. Check session persistence across page reloads.',
        persona: 'uk_artist_matthew',
      },
      {
        label: 'Contracts & payments',
        goal: 'Navigate to the Contracts and Payments sections as a UK artist. Verify all tables load, pagination works, and no console errors appear.',
        persona: 'uk_artist_matthew',
      },
      {
        label: 'Casting admin exploration',
        goal: 'Log in as the UK casting admin and explore the admin dashboard, project list, and artist management screens for any errors or usability issues.',
        persona: 'uk_castingadmin_01',
      },
    ],
    allowedDomains: ['uk.staging.epcastingportal.com', 'auth-uat.ep.com', 'auth.ep.com'],
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/40',
  },
  {
    id: 'us-staging',
    name: 'United States',
    shortName: 'US',
    flag: '🇺🇸',
    url: 'https://us.staging.epcastingportal.com',
    loginUrl: 'https://us.staging.epcastingportal.com/login',
    personas: personasFor('us'),
    presets: [
      {
        label: 'US artist full flow',
        goal: 'Log in as a US artist and explore all navigation sections. Check the Diary, Schedule, Contracts, and Inbox for errors and broken interactions.',
        persona: 'us_artist_amy',
      },
      {
        label: 'Casting admin exploration',
        goal: 'Log in as the US casting manager and explore the admin panel, project list, and voucher screens.',
        persona: 'us_castingadmin_mgr01',
      },
      {
        label: 'Production accountant flow',
        goal: 'Log in as the US production accountant. Explore the voucher processing, reports, and billing screens for errors.',
        persona: 'us_prodacc_01',
      },
      {
        label: 'Network & API monitoring',
        goal: 'Browse the US portal while monitoring all network requests. Flag any 4xx/5xx errors, slow API responses, or failed asset loads.',
        persona: 'us_artist_john',
      },
    ],
    allowedDomains: ['us.staging.epcastingportal.com', 'auth-uat.ep.com', 'auth.ep.com'],
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/40',
  },
  {
    id: 'ca-staging',
    name: 'Canada',
    shortName: 'CA',
    flag: '🇨🇦',
    url: 'https://ca.staging.epcastingportal.com',
    loginUrl: 'https://ca.staging.epcastingportal.com/login',
    personas: personasFor('ca'),
    presets: [
      {
        label: 'CA artist full flow',
        goal: 'Log in as a CA artist and explore all navigation sections. Verify Diary, Payments, Schedule, Contracts, and Inbox load without errors.',
        persona: 'ca_artist_wardrobe',
      },
      {
        label: 'UBCP casting admin',
        goal: 'Log in as the CA UBCP manager and review the UBCP project setup, rate configuration, and artist management.',
        persona: 'ca_casting_ubcp',
      },
      {
        label: 'Production accountant flow',
        goal: 'Log in as the CA production accountant and explore voucher processing, GL codes, and report exports.',
        persona: 'ca_prodacc_01',
      },
      {
        label: 'Prod AD onset screens',
        goal: 'Log in as a CA production AD and test the onset check-in/check-out flow, day notifications, and meal break tracking.',
        persona: 'ca_prodad_01',
      },
    ],
    allowedDomains: ['ca.staging.epcastingportal.com', 'auth-uat.ep.com', 'auth.ep.com'],
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/40',
  },
  {
    id: 'cc-staging',
    name: 'Central Casting',
    shortName: 'CC',
    flag: '🌐',
    url: 'https://cc.staging.epcastingportal.com',
    loginUrl: 'https://cc.staging.epcastingportal.com/login',
    personas: personasFor('cc'),
    presets: [
      {
        label: 'CC artist exploration',
        goal: 'Log in as a Central Casting artist and explore the full dashboard — check all sections for errors, broken links, and permission gaps.',
        persona: 'cc_artist_mr',
      },
      {
        label: 'SmartVoucher2 admin',
        goal: 'Log in as the Central Casting PM and explore the SmartVoucher2 project, voucher list, and report screens.',
        persona: 'cc_castingadmin_pm08',
      },
      {
        label: 'CC tax forms flow',
        goal: 'Log in as the Central Casting forms user and walk through the tax form submission and history screens for issues.',
        persona: 'cc_forms01',
      },
      {
        label: 'CC prod accountant',
        goal: 'Log in as the Central Casting production accountant and verify the SmartVoucher2 billing and GL export screens.',
        persona: 'cc_prodacc_01',
      },
    ],
    allowedDomains: ['cc.staging.epcastingportal.com', 'auth-uat.ep.com', 'auth.ep.com'],
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/40',
  },
];

export const DEFAULT_CLUSTER = CLUSTERS[0];

export function getClusterById(id: string): Cluster | undefined {
  return CLUSTERS.find((c) => c.id === id);
}

export function getClusterByUrl(url: string): Cluster | undefined {
  return CLUSTERS.find((c) => url.startsWith(c.url));
}
