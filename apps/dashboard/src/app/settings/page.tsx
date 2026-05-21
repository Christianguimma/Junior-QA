'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/ui/page-header';
import { SettingsSection, StatusPill } from '@/components/settings/settings-section';
import { CLUSTERS } from '@/lib/clusters';
import { PERSONAS, ROLE_LABELS, type PersonaRole } from '@/lib/personas';
import { fetchJson, postJson } from '@/lib/api';
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Save,
  Server,
  ShieldAlert,
  User,
  XCircle,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ─── Types ────────────────────────────────────────────────────────────────────
interface CredStatus {
  configured: boolean;
  email: string;
}

interface CredField {
  passKey: string;
  clusterId: string;
  email: string;
  password: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
/** The key used in the status map returned by /api/credentials
 *  It strips _EMAIL from CRED_UK_ARTIST_MATTHEW_EMAIL → CRED_UK_ARTIST_MATTHEW */
function statusKey(passKey: string): string {
  return `CRED_${passKey.toUpperCase()}`;
}

// Section and StatusPill are imported from @/components/settings/settings-section
// Alias for backward-compat within this file:
const Section = SettingsSection;

// ─── Role group (collapsible) ─────────────────────────────────────────────────
function RoleGroup({
  role, personas, fields, status, showPass, saving, saved,
  onUpdate, onSave, onTogglePass,
}: {
  role: PersonaRole;
  personas: typeof PERSONAS;
  fields: CredField[];
  status: Record<string, CredStatus>;
  showPass: Record<string, boolean>;
  saving: Record<string, boolean>;
  saved: Record<string, boolean>;
  onUpdate: (passKey: string, patch: Partial<CredField>) => void;
  onSave: (f: CredField) => void;
  onTogglePass: (passKey: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const configuredCount = personas.filter((p) => status[statusKey(p.passKey)]?.configured).length;

  return (
    <div className="rounded-md border border-border">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-3 py-2.5 text-left hover:bg-muted/40 transition-colors"
      >
        <div className="flex items-center gap-2">
          {open ? <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" /> : <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />}
          <span className="text-xs font-medium text-foreground">{ROLE_LABELS[role]}</span>
          <span className="text-[11px] text-muted-foreground">({personas.length})</span>
        </div>
        <span className={`text-[11px] font-medium ${configuredCount === personas.length ? 'text-emerald-400' : 'text-muted-foreground'}`}>
          {configuredCount}/{personas.length} configured
        </span>
      </button>

      {open && (
        <div className="divide-y divide-border border-t border-border">
          {personas.map((persona) => {
            const f = fields.find((x) => x.passKey === persona.passKey);
            if (!f) return null;
            const isConfigured = status[statusKey(persona.passKey)]?.configured ?? null;

            return (
              <div key={persona.passKey} className="px-3 py-3">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <User className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs font-medium text-foreground">{persona.name}</span>
                    <span className="font-mono text-[10px] text-muted-foreground/60">{persona.passKey}</span>
                  </div>
                  <StatusPill ok={isConfigured} />
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <label className="space-y-1">
                    <span className="text-[11px] text-muted-foreground">Email</span>
                    <Input
                      type="email"
                      placeholder="user@example.com"
                      value={f.email}
                      onChange={(e) => onUpdate(persona.passKey, { email: e.target.value })}
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-[11px] text-muted-foreground">Password</span>
                    <div className="relative">
                      <Input
                        type={showPass[persona.passKey] ? 'text' : 'password'}
                        placeholder={isConfigured ? '••••••••' : 'Enter password'}
                        value={f.password}
                        onChange={(e) => onUpdate(persona.passKey, { password: e.target.value })}
                        className="pr-8"
                      />
                      <button
                        type="button"
                        onClick={() => onTogglePass(persona.passKey)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPass[persona.passKey] ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </label>
                </div>
                <div className="mt-2 flex justify-end">
                  <Button
                    size="sm"
                    onClick={() => onSave(f)}
                    disabled={saving[persona.passKey] || (!f.email && !f.password)}
                  >
                    {saving[persona.passKey]
                      ? <Loader2 className="h-3 w-3 animate-spin" />
                      : saved[persona.passKey]
                        ? <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                        : <Save className="h-3 w-3" />}
                    {saved[persona.passKey] ? 'Saved!' : 'Save'}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Credentials section ─────────────────────────────────────────────────────
function CredentialsSection() {
  const [fields, setFields] = useState<CredField[]>([]);
  const [status, setStatus] = useState<Record<string, CredStatus>>({});
  const [showPass, setShowPass] = useState<Record<string, boolean>>({});
  const [saving, setSaving] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetchJson<{ credentials: Record<string, CredStatus> }>('/api/credentials')
      .then((d) => {
        setStatus(d.credentials || {});
        setFields(
          PERSONAS.map((p) => ({
            passKey: p.passKey,
            clusterId: `${p.cluster}-staging`,
            email: d.credentials[statusKey(p.passKey)]?.email || p.email,
            password: '',
          })),
        );
      })
      .catch(console.error);
  }, []);

  function update(passKey: string, patch: Partial<CredField>) {
    setFields((prev) => prev.map((f) => f.passKey === passKey ? { ...f, ...patch } : f));
  }

  function togglePass(passKey: string) {
    setShowPass((s) => ({ ...s, [passKey]: !s[passKey] }));
  }

  async function save(f: CredField) {
    setSaving((s) => ({ ...s, [f.passKey]: true }));
    try {
      await postJson('/api/credentials', {
        cluster: f.clusterId,
        persona: f.passKey,
        email: f.email,
        password: f.password,
      });
      setSaved((s) => ({ ...s, [f.passKey]: true }));
      setStatus((prev) => ({
        ...prev,
        [statusKey(f.passKey)]: { configured: Boolean(f.email && f.password), email: f.email },
      }));
      setTimeout(() => setSaved((s) => ({ ...s, [f.passKey]: false })), 2000);
    } catch (e) {
      alert(`Failed to save: ${e}`);
    } finally {
      setSaving((s) => ({ ...s, [f.passKey]: false }));
    }
  }

  const totalConfigured = PERSONAS.filter((p) => status[statusKey(p.passKey)]?.configured).length;

  return (
    <Section icon={Lock} title="Test credentials" description={`${totalConfigured}/${PERSONAS.length} personas configured — stored in .env.local`}>
      <div className="rounded-md border border-amber-500/20 bg-amber-500/5 px-3 py-2.5 text-xs text-amber-300">
        <ShieldAlert className="mr-1.5 inline h-3.5 w-3.5" />
        Credentials are saved to <code className="font-mono">.env.local</code> and used only for automated login.
        Never commit this file to version control.
      </div>

      {CLUSTERS.map((cluster) => {
        const clusterPersonas = PERSONAS.filter((p) => p.cluster === cluster.shortName.toLowerCase());
        const configuredCount = clusterPersonas.filter((p) => status[statusKey(p.passKey)]?.configured).length;

        // Group personas by role
        const byRole = clusterPersonas.reduce<Partial<Record<PersonaRole, typeof PERSONAS>>>((acc, p) => {
          if (!acc[p.role]) acc[p.role] = [];
          acc[p.role]!.push(p);
          return acc;
        }, {});

        return (
          <div key={cluster.id} className="space-y-2">
            <div className="flex items-center gap-2 pb-1">
              <span className="text-base">{cluster.flag}</span>
              <span className="text-sm font-semibold text-foreground">{cluster.name}</span>
              <span className="font-mono text-xs text-muted-foreground">{cluster.url.replace('https://', '')}</span>
              <span className={`ml-auto text-[11px] font-medium ${configuredCount === clusterPersonas.length ? 'text-emerald-400' : 'text-muted-foreground'}`}>
                {configuredCount}/{clusterPersonas.length}
              </span>
            </div>

            <div className="space-y-1 pl-4">
              {(Object.entries(byRole) as [PersonaRole, typeof PERSONAS][]).map(([role, rolePersonas]) => (
                <RoleGroup
                  key={role}
                  role={role}
                  personas={rolePersonas}
                  fields={fields}
                  status={status}
                  showPass={showPass}
                  saving={saving}
                  saved={saved}
                  onUpdate={update}
                  onSave={save}
                  onTogglePass={togglePass}
                />
              ))}
            </div>
          </div>
        );
      })}
    </Section>
  );
}

// ─── AI Provider Section ──────────────────────────────────────────────────────

type ProviderId = 'gemini' | 'openai' | 'claude' | 'azure-openai' | 'ollama' | 'openrouter' | 'cursor';

interface ProviderMeta {
  id: ProviderId;
  name: string;
  tagline: string;
  emoji: string;
  docsUrl: string;
  docsLabel: string;
  keyPlaceholder?: string;
  keyLabel?: string;
  models: string[];
  localOnly?: boolean;
  needsEndpoint?: boolean;
  needsDeployment?: boolean;
  isCursor?: boolean;
}

const PROVIDERS: ProviderMeta[] = [
  {
    id: 'gemini',
    name: 'Gemini',
    tagline: 'Google AI Studio · free tier available',
    emoji: '✦',
    docsUrl: 'https://aistudio.google.com/apikey',
    docsLabel: 'aistudio.google.com',
    keyPlaceholder: 'AIzaSy…',
    models: ['gemini-2.0-flash', 'gemini-2.0-flash-lite', 'gemini-1.5-pro', 'gemini-1.5-flash'],
  },
  {
    id: 'openai',
    name: 'OpenAI',
    tagline: 'GPT-4o, o1 and o3 series',
    emoji: '◆',
    docsUrl: 'https://platform.openai.com/api-keys',
    docsLabel: 'platform.openai.com',
    keyPlaceholder: 'sk-…',
    models: ['gpt-4o-mini', 'gpt-4o', 'o1-mini', 'o3-mini', 'gpt-3.5-turbo'],
  },
  {
    id: 'claude',
    name: 'Claude',
    tagline: 'Anthropic · strong reasoning',
    emoji: '◈',
    docsUrl: 'https://console.anthropic.com/',
    docsLabel: 'console.anthropic.com',
    keyPlaceholder: 'sk-ant-…',
    models: ['claude-3-5-haiku-latest', 'claude-3-5-sonnet-latest', 'claude-3-opus-latest'],
  },
  {
    id: 'azure-openai',
    name: 'Azure OpenAI',
    tagline: 'Enterprise · your Azure subscription',
    emoji: '⬡',
    docsUrl: 'https://portal.azure.com',
    docsLabel: 'portal.azure.com',
    keyPlaceholder: 'Azure resource key…',
    models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo'],
    needsEndpoint: true,
    needsDeployment: true,
  },
  {
    id: 'ollama',
    name: 'Ollama',
    tagline: 'Local · fully private, no key needed',
    emoji: '⬤',
    docsUrl: 'https://ollama.com',
    docsLabel: 'ollama.com',
    models: ['llama3', 'llama3.1', 'mistral', 'phi3', 'gemma2', 'qwen2.5-coder'],
    localOnly: true,
    needsEndpoint: true,
  },
  {
    id: 'openrouter',
    name: 'OpenRouter',
    tagline: 'One key · 100+ models',
    emoji: '⇄',
    docsUrl: 'https://openrouter.ai/keys',
    docsLabel: 'openrouter.ai',
    keyPlaceholder: 'sk-or-…',
    models: ['openai/gpt-4o-mini', 'anthropic/claude-3.5-haiku', 'google/gemini-2.0-flash', 'meta-llama/llama-3.1-8b-instruct:free'],
  },
  {
    id: 'cursor',
    name: 'Cursor AI',
    tagline: 'Use your Cursor IDE AI — no external API key',
    emoji: '◎',
    docsUrl: 'https://cursor.com/dashboard/cloud-agents',
    docsLabel: 'cursor.com/dashboard',
    keyPlaceholder: 'cursor_…',
    keyLabel: 'Cursor API Key',
    models: ['claude-sonnet-4-5', 'claude-opus-4-5', 'gpt-4o', 'auto'],
    isCursor: true,
  },
];

interface ProviderState {
  configured: boolean;
  model: string;
  hasKey: boolean;
  baseUrl?: string;
  deploymentName?: string;
  apiVersion?: string;
}

function AIProviderSection() {
  const [activeProvider, setActiveProvider] = useState<ProviderId>('gemini');
  const [selectedTab, setSelectedTab] = useState<ProviderId>('gemini');
  const [states, setStates] = useState<Record<ProviderId, ProviderState>>({
    gemini:         { configured: false, model: 'gemini-2.0-flash',        hasKey: false },
    openai:         { configured: false, model: 'gpt-4o-mini',             hasKey: false },
    claude:         { configured: false, model: 'claude-3-5-haiku-latest', hasKey: false },
    'azure-openai': { configured: false, model: 'gpt-4o',                  hasKey: false },
    ollama:         { configured: true,  model: 'llama3',                  hasKey: true  },
    openrouter:     { configured: false, model: 'openai/gpt-4o-mini',      hasKey: false },
    cursor:         { configured: false, model: 'claude-sonnet-4-5',       hasKey: false },
  });

  // Per-tab form state
  const [apiKey, setApiKey] = useState('');
  const [model, setModel] = useState('');
  const [baseUrl, setBaseUrl] = useState('');
  const [deploymentName, setDeploymentName] = useState('');
  const [apiVersion, setApiVersion] = useState('2024-02-01');
  const [showKey, setShowKey] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [settingActive, setSettingActive] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; message?: string } | null>(null);

  useEffect(() => {
    fetchJson<{
      activeProvider: string;
      activeModel: string;
      providers: Record<string, ProviderState>;
    }>('/api/ai-provider')
      .then((d) => {
        const ap = (d.activeProvider || 'gemini') as ProviderId;
        setActiveProvider(ap);
        setSelectedTab(ap);
        if (d.providers) {
          setStates((prev) => ({ ...prev, ...(d.providers as Record<ProviderId, ProviderState>) }));
        }
      })
      .catch(console.error);
  }, []);

  // Sync form fields when tab changes
  useEffect(() => {
    const s = states[selectedTab];
    setModel(s?.model || PROVIDERS.find((p) => p.id === selectedTab)?.models[0] || '');
    setBaseUrl(s?.baseUrl || '');
    setDeploymentName(s?.deploymentName || '');
    setApiVersion(s?.apiVersion || '2024-02-01');
    setApiKey('');
    setShowKey(false);
    setTestResult(null);
    setSaved(false);
  }, [selectedTab]); // eslint-disable-line react-hooks/exhaustive-deps

  const meta = PROVIDERS.find((p) => p.id === selectedTab)!;
  const state = states[selectedTab] || { configured: false, model: '', hasKey: false };

  async function save() {
    setSaving(true);
    try {
      await postJson('/api/ai-provider', {
        provider: {
          id: selectedTab,
          // For cursor, pass cursorApiKey so it goes to CURSOR_API_KEY env var
          ...(selectedTab === 'cursor'
            ? { cursorApiKey: apiKey || undefined }
            : { apiKey: apiKey || undefined }),
          model: model || undefined,
          baseUrl: baseUrl || undefined,
          deploymentName: deploymentName || undefined,
          apiVersion: apiVersion || undefined,
        },
      });
      setSaved(true);
      setApiKey('');
      // Update local configured state
      setStates((prev) => ({
        ...prev,
        [selectedTab]: { ...prev[selectedTab], model, hasKey: apiKey ? true : prev[selectedTab].hasKey, configured: apiKey ? true : prev[selectedTab].configured, baseUrl, deploymentName, apiVersion },
      }));
      setTimeout(() => setSaved(false), 2500);
    } catch (e) {
      alert(`Save failed: ${e}`);
    } finally {
      setSaving(false);
    }
  }

  async function makeActive() {
    setSettingActive(true);
    try {
      await postJson('/api/ai-provider', { activeProvider: selectedTab, activeModel: model });
      setActiveProvider(selectedTab);
    } catch (e) {
      alert(`Failed: ${e}`);
    } finally {
      setSettingActive(false);
    }
  }

  async function testConnection() {
    setTesting(true);
    setTestResult(null);
    try {
      const res = await fetch('/api/ai-provider/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ providerId: selectedTab }),
      });
      const data = await res.json() as { ok: boolean; error?: string };
      setTestResult({ ok: data.ok, message: data.error });
    } catch (e) {
      setTestResult({ ok: false, message: String(e) });
    } finally {
      setTesting(false);
    }
  }

  const isActive = activeProvider === selectedTab;
  const activeMeta = PROVIDERS.find((p) => p.id === activeProvider);
  const activeState = states[activeProvider];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10">
              <Zap className="h-3.5 w-3.5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-sm">AI Provider</CardTitle>
              <p className="text-xs text-muted-foreground">Powers agent planning, reasoning, and strategy</p>
            </div>
          </div>

          {/* Active indicator — top-right */}
          <div className="flex shrink-0 items-center gap-2 rounded-md border border-border bg-muted/40 px-3 py-1.5">
            <span className="text-sm font-mono text-muted-foreground">{activeMeta?.emoji}</span>
            <div className="text-right">
              <p className="text-xs font-medium text-foreground leading-none">{activeMeta?.name || activeProvider}</p>
              <p className="text-[10px] text-muted-foreground leading-none mt-0.5">{activeState?.model || '—'}</p>
            </div>
            <span className={cn(
              'ml-1 h-2 w-2 rounded-full',
              activeState?.configured ? 'bg-emerald-400' : 'bg-amber-400',
            )} />
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        {/* Provider tab strip */}
        <div className="flex flex-wrap gap-1.5">
          {PROVIDERS.map((p) => {
            const s = states[p.id];
            const isSelected = selectedTab === p.id;
            const isCurrentActive = activeProvider === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedTab(p.id)}
                className={cn(
                  'group relative flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-all',
                  isSelected
                    ? 'border-primary/50 bg-primary/10 text-primary shadow-sm'
                    : 'border-border bg-muted/20 text-muted-foreground hover:border-border/80 hover:bg-muted/50 hover:text-foreground',
                )}
              >
                <span className="font-mono text-[13px]">{p.emoji}</span>
                <span>{p.name}</span>
                {/* Status dot */}
                <span className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  s?.configured ? 'bg-emerald-400' : 'bg-muted-foreground/30',
                )} />
                {/* Active crown */}
                {isCurrentActive && (
                  <span className="absolute -top-1.5 -right-1 rounded-full bg-primary px-1 py-px text-[9px] font-bold uppercase leading-none tracking-wider text-primary-foreground">
                    on
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Config panel */}
        <div className="rounded-lg border border-border bg-muted/10 p-4 space-y-4">
          {/* Panel header */}
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-base">{meta.emoji}</span>
                <span className="text-sm font-semibold text-foreground">{meta.name}</span>
                {isActive && (
                  <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                    Active
                  </span>
                )}
                {state.configured && !isActive && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                    <CheckCircle2 className="h-2.5 w-2.5" /> Configured
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{meta.tagline}</p>
            </div>

            {!isActive && (
              <Button size="sm" variant="outline" onClick={makeActive} disabled={settingActive || (!state.configured && !meta.localOnly)}>
                {settingActive ? <Loader2 className="h-3 w-3 animate-spin" /> : null}
                Use this provider
              </Button>
            )}
          </div>

          <div className="h-px bg-border" />

          <div className="grid gap-3">
            {/* Cursor AI special info banner */}
            {meta.isCursor && (
              <div className="rounded-md border border-primary/20 bg-primary/5 px-3 py-3 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-lg">◎</span>
                  <div>
                    <p className="text-xs font-semibold text-foreground">Run tests using your Cursor IDE AI</p>
                    <p className="text-[10px] text-muted-foreground">No Gemini / OpenAI key needed. Uses the same Claude model that powers your Cursor chat.</p>
                  </div>
                </div>
                <div className="space-y-1 text-[10px] text-muted-foreground">
                  <p className="font-medium text-foreground/80">How it works:</p>
                  <ol className="list-decimal list-inside space-y-0.5 pl-1">
                    <li>A Cursor agent is launched locally on your machine</li>
                    <li>It uses the <code className="font-mono">@playwright/mcp</code> browser tool to control the browser</li>
                    <li>It navigates, logs in, and explores the site autonomously</li>
                    <li>Findings stream back to this dashboard in real time</li>
                  </ol>
                </div>
              </div>
            )}

            {/* API Key */}
            {!meta.localOnly && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-foreground">{meta.keyLabel || 'API Key'}</label>
                  <a href={meta.docsUrl} target="_blank" rel="noreferrer" className="text-[10px] text-primary hover:underline">
                    {meta.isCursor ? 'Generate key →' : 'Get key →'} {meta.docsLabel}
                  </a>
                </div>
                <div className="relative">
                  <Input
                    type={showKey ? 'text' : 'password'}
                    placeholder={state.hasKey ? '••••••••  (saved — enter to replace)' : meta.keyPlaceholder || 'API key…'}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="pr-9 font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey((s) => !s)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                </div>
                {meta.isCursor && (
                  <p className="text-[10px] text-muted-foreground">
                    Your Cursor API key starts with <code className="font-mono">cursor_</code>. It stays local — never leaves your machine.
                  </p>
                )}
              </div>
            )}

            {/* Endpoint (Ollama / Azure) */}
            {meta.needsEndpoint && (
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">
                  {meta.id === 'azure-openai' ? 'Endpoint URL' : 'Server URL'}
                </label>
                <Input
                  type="url"
                  placeholder={meta.id === 'ollama' ? 'http://localhost:11434/v1' : 'https://<resource>.openai.azure.com'}
                  value={baseUrl}
                  onChange={(e) => setBaseUrl(e.target.value)}
                  className="font-mono text-xs"
                />
                {meta.id === 'ollama' && (
                  <p className="text-[10px] text-muted-foreground">Start with <code className="font-mono">ollama serve</code> · default port 11434</p>
                )}
              </div>
            )}

            {/* Deployment name (Azure only) */}
            {meta.needsDeployment && (
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">Deployment name</label>
                <Input
                  placeholder="my-gpt4o-deployment"
                  value={deploymentName}
                  onChange={(e) => setDeploymentName(e.target.value)}
                  className="font-mono text-xs"
                />
              </div>
            )}

            {/* Model */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-foreground">Model</label>
              <div className="flex gap-2">
                <Input
                  list={`models-${meta.id}`}
                  placeholder={meta.models[0]}
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="font-mono text-xs"
                />
                <datalist id={`models-${meta.id}`}>
                  {meta.models.map((m) => <option key={m} value={m} />)}
                </datalist>
              </div>
              <p className="text-[10px] text-muted-foreground">
                {meta.id === 'openrouter'
                  ? 'Any model slug from openrouter.ai/models, e.g. openai/gpt-4o-mini'
                  : `Options: ${meta.models.join(' · ')}`}
              </p>
            </div>
          </div>

          {/* Test result */}
          {testResult !== null && (
            <div className={cn(
              'flex items-start gap-2 rounded-md border px-3 py-2.5 text-xs',
              testResult.ok
                ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-300'
                : 'border-red-500/20 bg-red-500/5 text-red-300',
            )}>
              {testResult.ok
                ? <CheckCircle2 className="mt-px h-3.5 w-3.5 shrink-0" />
                : <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0" />}
              <span>{testResult.ok ? `Connected to ${meta.name} successfully.` : (testResult.message || 'Connection failed.')}</span>
            </div>
          )}

          {/* Action row */}
          <div className="flex items-center justify-between pt-1">
            <Button
              variant="outline"
              size="sm"
              onClick={testConnection}
              disabled={testing || (!state.hasKey && !meta.localOnly && !apiKey)}
            >
              {testing
                ? <><Loader2 className="h-3 w-3 animate-spin" /> Testing…</>
                : testResult?.ok
                  ? <><CheckCircle2 className="h-3 w-3 text-emerald-400" /> Test again</>
                  : <><Zap className="h-3 w-3" /> Test connection</>}
            </Button>

            <Button
              size="sm"
              onClick={save}
              disabled={saving || (!apiKey && !model && !baseUrl && !deploymentName)}
            >
              {saving
                ? <><Loader2 className="h-3 w-3 animate-spin" /> Saving…</>
                : saved
                  ? <><CheckCircle2 className="h-3 w-3 text-emerald-400" /> Saved</>
                  : <><Save className="h-3 w-3" /> Save</>}
            </Button>
          </div>
        </div>

        <p className="text-[11px] text-muted-foreground">
          Saved to <code className="font-mono">.env.local</code> — never committed.
          Switch the active provider any time without restarting.
        </p>
      </CardContent>
    </Card>
  );
}

// ─── System info ─────────────────────────────────────────────────────────────
function SystemSection() {
  return (
    <Section icon={Server} title="System" description="Local environment information">
      <div className="space-y-2 text-xs">
        {[
          ['Dashboard', 'Next.js 15 (local)'],
          ['Playwright MCP', 'v0.0.75'],
          ['Config file', '.env.local in ai_agent/'],
          ['Total personas', String(PERSONAS.length)],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center gap-2">
            <span className="w-36 shrink-0 text-muted-foreground">{k}</span>
            <span className="font-mono text-foreground">{v}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─── Notifications section ────────────────────────────────────────────────────

function NotificationsSection() {
  const [webhookUrl, setWebhookUrl] = useState('');
  const [saved, setSaved] = useState(false);
  const [testing, setTesting] = useState(false);

  useEffect(() => {
    fetchJson<{ value: string }>('/api/ai-provider?key=WEBHOOK_URL')
      .then((d) => setWebhookUrl(d.value || ''))
      .catch(() => {});
  }, []);

  async function save() {
    await postJson('/api/ai-provider', { key: 'WEBHOOK_URL', value: webhookUrl });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  async function testWebhook() {
    if (!webhookUrl) return;
    setTesting(true);
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'test', message: 'Webhook test from EP Junior QA Dashboard', ts: new Date().toISOString() }),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch { /* ignore */ }
    setTesting(false);
  }

  return (
    <Section icon={Bell} title="Notifications" description="Send a webhook when a pipeline completes (Slack, Discord, Teams, or any HTTP endpoint)">
      <div className="space-y-3">
        <label className="block space-y-1">
          <span className="text-[11px] font-medium text-muted-foreground">Webhook URL</span>
          <Input
            value={webhookUrl}
            onChange={(e) => setWebhookUrl(e.target.value)}
            placeholder="https://hooks.slack.com/services/... or any POST endpoint"
          />
          <p className="text-[11px] text-muted-foreground/60">
            Receives a JSON payload with pipeline status, spec files, and a link to the report.
          </p>
        </label>
        <div className="flex items-center gap-2">
          <button
            onClick={save}
            className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            {saved ? '✓ Saved' : 'Save'}
          </button>
          {webhookUrl && (
            <button
              onClick={testWebhook}
              disabled={testing}
              className="rounded-md border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-accent transition-colors disabled:opacity-50"
            >
              {testing ? 'Sending…' : 'Send test ping'}
            </button>
          )}
        </div>
      </div>
    </Section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="Settings"
        description="Configure AI providers, credentials, and local defaults."
      />
      <AIProviderSection />
      <NotificationsSection />
      <CredentialsSection />
      <SystemSection />
    </div>
  );
}
