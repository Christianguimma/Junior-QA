/**
 * Canonical persona registry — sourced from the Playwright framework's
 * testdata/resources/ JSON files (local_credentials.json, bg_artist.json,
 * casting_admin.json, onset_prod_acc.json, onset_prod_ad.json, etc.).
 *
 * Each Persona has:
 *  - passKey   : the key used in local_credentials.json (becomes the persona ID)
 *  - name      : human-readable display name
 *  - email     : login email address
 *  - role      : role category for grouping in UI
 *  - cluster   : territory shortname (uk / us / ca / cc)
 *  - envEmail  : .env.local key  →  CRED_{PASSKEY_UPPER}_EMAIL
 *  - envPassword: .env.local key →  CRED_{PASSKEY_UPPER}_PASSWORD
 */

export type PersonaRole =
  | 'artist'
  | 'casting-admin'
  | 'prod-accountant'
  | 'prod-ad'
  | 'forms';

export type PersonaCluster = 'uk' | 'us' | 'ca' | 'cc';

export interface Persona {
  passKey: string;
  name: string;
  email: string;
  role: PersonaRole;
  cluster: PersonaCluster;
  /** .env.local key for email — CRED_{PASSKEY_UPPER}_EMAIL */
  envEmail: string;
  /** .env.local key for password — CRED_{PASSKEY_UPPER}_PASSWORD */
  envPassword: string;
}

function cred(passKey: string, name: string, email: string, role: PersonaRole, cluster: PersonaCluster): Persona {
  const upper = passKey.toUpperCase();
  return {
    passKey,
    name,
    email,
    role,
    cluster,
    envEmail: `CRED_${upper}_EMAIL`,
    envPassword: `CRED_${upper}_PASSWORD`,
  };
}

export const PERSONAS: Persona[] = [
  // ── UK ────────────────────────────────────────────────────────────────────
  cred('uk_artist_matthew',      'Matthew Preston',        'ukcasting+user1234@ep-uk.testinator.com',              'artist',          'uk'),
  cred('uk_castingadmin_01',     'UK Casting Admin',       'ukcasting+01@ep-uk.testinator.com',                    'casting-admin',   'uk'),

  // ── US ────────────────────────────────────────────────────────────────────
  cred('us_artist_amy',          'Amy Atmecs',             'uscasting+usartist-02@ep-uk.testinator.com',           'artist',          'us'),
  cred('us_artist_john',         'John Atmecs',            'uscasting+usartist-03@ep-uk.testinator.com',           'artist',          'us'),
  cred('us_artist_peter',        'Peter Atmecs',           'uscasting+usartist-04@ep-uk.testinator.com',           'artist',          'us'),
  cred('us_artist_stephen',      'Stephen Atmecs',         'uscasting+usartist-05@ep-uk.testinator.com',           'artist',          'us'),
  cred('us_artist_christopher',  'Christopher Nolan',      'uscasting+artist01@ep-uk.testinator.com',              'artist',          'us'),
  cred('us_castingadmin_mgr01',  'US Casting Manager',     'uscasting+manager-01@ep-uk.testinator.com',            'casting-admin',   'us'),
  cred('us_castingadmin_pm02',   'US Casting PM',          'uscasting+projectmanager_02@ep-uk.testinator.com',     'casting-admin',   'us'),
  cred('us_prodacc_01',          'US Prod Accountant',     'uscasting+onsetprodacc01@ep-uk.testinator.com',        'prod-accountant', 'us'),
  cred('us_prodad_01',           'US Prod AD',             'uscasting+onsetprodad01@ep-uk.testinator.com',         'prod-ad',         'us'),

  // ── CA — Artists ──────────────────────────────────────────────────────────
  cred('ca_artist_wardrobe',     'Wardrobe Stylist',       'cacasting+wardrobesytlist-01@ep-uk.testinator.com',    'artist',          'ca'),
  cred('ca_artist_comedian',     'BG Artist Comedian',     'cacasting+comedian-01@ep-uk.testinator.com',           'artist',          'ca'),
  cred('ca_artist_dancer',       'BG Artist Dancer',       'cacasting+dancer-01@ep-uk.testinator.com',             'artist',          'ca'),
  cred('ca_artist_police',       'BG Artist Police',       'cacasting+police-01@ep-uk.testinator.com',             'artist',          'ca'),
  cred('ca_artist_fighter',      'BG Artist Fighter',      'cacasting+fighter-01@ep-uk.testinator.com',            'artist',          'ca'),
  cred('ca_artist_cameraman',    'BG Artist Cameraman',    'cacasting+cameraman-01@ep-uk.testinator.com',          'artist',          'ca'),
  cred('ca_artist_singer',       'BG Artist Singer',       'cacasting+singer-01@ep-uk.testinator.com',             'artist',          'ca'),
  cred('ca_artist_designer',     'BG Artist Designer',     'cacasting+designer-01@ep-uk.testinator.com',           'artist',          'ca'),
  cred('ca_artist_mark',         'BG Artist Mark',         'cacasting+mark-01@ep-uk.testinator.com',               'artist',          'ca'),
  cred('ca_artist_david',        'David Walker',           'davidwalkerminor@ep-uk.testinator.com',                'artist',          'ca'),

  // ── CA — Casting admins / managers ────────────────────────────────────────
  cred('ca_castingadmin_pm01',   'CA Casting PM 01',       'cacasting+projectmanager01@ep-uk.testinator.com',      'casting-admin',   'ca'),
  cred('ca_castingadmin_pm02',   'CA Casting PM 02',       'cacasting+projectmanager2@ep-uk.testinator.com',       'casting-admin',   'ca'),
  cred('ca_castingadmin_pm03',   'CA Casting PM 03',       'cacasting+projectmanager3@ep-uk.testinator.com',       'casting-admin',   'ca'),
  cred('ca_casting_ubcp',        'CA UBCP Manager',        'cacasting+ubcpmanager@ep-uk.testinator.com',           'casting-admin',   'ca'),
  cred('ca_casting_ubcp01',      'CA UBCP Manager 01',     'cacasting+ubcp1manager@ep-uk.testinator.com',          'casting-admin',   'ca'),
  cred('ca_casting_ubcp02',      'CA UBCP Manager 02',     'cacasting+ubcp2manager@ep-uk.testinator.com',          'casting-admin',   'ca'),
  cred('ca_casting_actra01',     'CA ACTRA Manager 01',    'cacasting+actra1manager@ep-uk.testinator.com',         'casting-admin',   'ca'),
  cred('ca_casting_actra03',     'CA ACTRA Manager 03',    'cacasting+actra3manager@ep-uk.testinator.com',         'casting-admin',   'ca'),

  // ── CA — Prod accountants ─────────────────────────────────────────────────
  cred('ca_prodacc_01',          'CA Prod Accountant 01',  'cacasting+onsetprodacc01@ep-uk.testinator.com',        'prod-accountant', 'ca'),
  cred('ca_prodacc_02',          'CA Prod Accountant 02',  'cacasting+onsetprodacc2@ep-uk.testinator.com',         'prod-accountant', 'ca'),
  cred('ca_prodacc_03',          'CA Prod Accountant 03',  'cacasting+onsetprodacc3@ep-uk.testinator.com',         'prod-accountant', 'ca'),
  cred('ca_prodacc_04',          'CA Prod Accountant 04',  'cacasting+onsetprodacc4@ep-uk.testinator.com',         'prod-accountant', 'ca'),
  cred('ca_prodacc_ubcp_rates',  'CA UBCP Prod Accountant','cacasting+ubcpprodaccountant@ep-uk.testinator.com',    'prod-accountant', 'ca'),
  cred('ca_prodacc_ubcp01',      'CA UBCP Prod Acc 01',    'cacasting+ubcp1prodaccountant@ep-uk.testinator.com',   'prod-accountant', 'ca'),
  cred('ca_prodacc_ubcp02',      'CA UBCP Prod Acc 02',    'cacasting+ubcp2prodaccountant@ep-uk.testinator.com',   'prod-accountant', 'ca'),
  cred('ca_prodacc_actra03',     'CA ACTRA Prod Acc 03',   'cacasting+actra3prodaccountant@ep-uk.testinator.com',  'prod-accountant', 'ca'),

  // ── CA — Production ADs ───────────────────────────────────────────────────
  cred('ca_prodad_01',           'CA Prod AD 01',          'cacasting+onsetprodad01@ep-uk.testinator.com',         'prod-ad',         'ca'),
  cred('ca_prodad_02',           'CA Prod AD 02',          'cacasting+onsetprodad02@ep-uk.testinator.com',         'prod-ad',         'ca'),
  cred('ca_prodad_03',           'CA Prod AD 03',          'cacasting+onsetprodad03@ep-uk.testinator.com',         'prod-ad',         'ca'),
  cred('ca_prodad_04',           'CA Prod AD 04',          'cacasting+onsetprodad04@ep-uk.testinator.com',         'prod-ad',         'ca'),
  cred('ca_casting_ubcp_prod',   'CA UBCP Prod AD',        'cacasting+ubcpprodad@ep-uk.testinator.com',            'prod-ad',         'ca'),
  cred('ca_casting_ubcp_prod01', 'CA UBCP Prod AD 01',     'cacasting+ubcp1prodad@ep-uk.testinator.com',           'prod-ad',         'ca'),
  cred('ca_casting_ubcp_prod02', 'CA UBCP Prod AD 02',     'cacasting+ubcp2prodad@ep-uk.testinator.com',           'prod-ad',         'ca'),
  cred('ca_casting_actra_prod',  'CA ACTRA Prod AD',       'cacasting+actra3prodad@ep-uk.testinator.com',          'prod-ad',         'ca'),

  // ── CC ────────────────────────────────────────────────────────────────────
  cred('cc_artist_mr',           'Mr. Atmecs',             'cccasting+ccartist-04@ep-uk.testinator.com',           'artist',          'cc'),
  cred('cc_artist_sarah',        'Sarah CA',               'cccasting+artistsarah01@ep-uk.testinator.com',         'artist',          'cc'),
  cred('cc_castingadmin_pm03',   'CC Casting PM 03',       'uscasting+ccprojectmanager03@ep-uk.testinator.com',    'casting-admin',   'cc'),
  cred('cc_castingadmin_proj01', 'CC Casting Project 01',  'cccasting+project01@ep-uk.testinator.com',             'casting-admin',   'cc'),
  cred('cc_castingadmin_pm08',   'CC Casting PM 08',       'uscasting+ccprojectmanager08@ep-uk.testinator.com',    'casting-admin',   'cc'),
  cred('cc_prodacc_01',          'CC Prod Accountant',     'cccasting+productionaccount01@ep-uk.testinator.com',   'prod-accountant', 'cc'),
  cred('cc_prodad_01',           'CC Prod AD',             'cccasting+productionad01@ep-uk.testinator.com',        'prod-ad',         'cc'),
  cred('cc_forms01',             'CC Tax Forms User',      'uscasting+ccforms@ep-uk.testinator.com',               'forms',           'cc'),

];

/** Total: 53 personas matching local_credentials.json (GI guest-registration users excluded — they have no fixed email) */

export function getPersonaByPassKey(passKey: string): Persona | undefined {
  return PERSONAS.find((p) => p.passKey === passKey);
}

export function getPersonasForCluster(clusterId: string): Persona[] {
  const short = clusterId.replace(/-staging$/, '').toLowerCase() as PersonaCluster;
  return PERSONAS.filter((p) => p.cluster === short);
}

export function getPersonasByRole(role: PersonaRole): Persona[] {
  return PERSONAS.filter((p) => p.role === role);
}

export const ROLE_LABELS: Record<PersonaRole, string> = {
  'artist':          'Artists',
  'casting-admin':   'Casting Admin / Managers',
  'prod-accountant': 'Production Accountants',
  'prod-ad':         'Production ADs',
  'forms':           'Forms Users',
};
