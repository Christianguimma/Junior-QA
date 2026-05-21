'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { PageHeader } from '@/components/ui/page-header';
import { Kbd } from '@/components/ui/kbd';
import { StatusDot } from '@/components/ui/status-dot';
import { fetchJson, postJson } from '@/lib/api';
import { CLUSTERS, DEFAULT_CLUSTER, type Cluster } from '@/lib/clusters';
import { ROLE_LABELS, type PersonaRole } from '@/lib/personas';
import {
  CAPABILITIES,
  CAPABILITY_GROUPS,
  getDefaultCapabilities,
  estimateStepOverhead,
  type CapabilityKey,
  type CapabilityMeta,
} from '@/lib/capabilities';
import type { ExplorationStartConfig, UserStory, AcceptanceCriterion } from '@/lib/types';
import { emptyStory, addCriterion, validateStory } from '@/lib/storyParser';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  FileText,
  FlaskConical,
  Globe,
  KeyRound,
  Loader2,
  Play,
  Plus,
  Settings,
  Sparkles,
  Square,
  StopCircle,
  Terminal,
  Trash2,
  XCircle,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LiveStatus {
  logs: string[];
  status: string;
  currentUrl?: string;
  currentAction?: string;
  findingsCount: number;
  generatedTestsCount: number;
  stepCount?: number;
  latestScreenshot?: string;
}

// ── Compact cluster picker row ───────────────────────────────────────────────
function ClusterRow({
  cluster,
  selected,
  disabled,
  onSelect,
}: {
  cluster: Cluster;
  selected: boolean;
  disabled: boolean;
  onSelect: (c: Cluster) => void;
}) {
  return (
    <button
      onClick={() => onSelect(cluster)}
      disabled={disabled}
      className={cn(
        'flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50',
        selected
          ? `${cluster.borderColor} ${cluster.bgColor}`
          : 'border-border bg-card hover:bg-accent',
      )}
    >
      <span className="text-xl leading-none">{cluster.flag}</span>
      <div className="min-w-0 flex-1">
        <p className={cn('text-[13px] font-semibold', selected ? cluster.color : 'text-foreground')}>
          {cluster.name}
        </p>
        <p className="truncate font-mono text-[11px] text-muted-foreground">
          {cluster.url.replace('https://', '')}
        </p>
      </div>
      {selected ? (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
      ) : (
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/40" />
      )}
    </button>
  );
}

// ── Log line colouriser ──────────────────────────────────────────────────────
function logClass(line: string) {
  if (line.includes('[SELF-HEAL]'))                                      return 'text-violet-400';
  if (line.includes('[PLAN]') || line.includes('[GOAL]'))               return 'text-cyan-400';
  if (line.includes('[CAPABILITIES]'))                                   return 'text-indigo-400 font-medium';
  if (line.includes('[CLUSTER]'))                                        return 'text-yellow-400';
  if (/error|Error|failed|\[stderr\]/i.test(line))                      return 'text-red-400';
  if (/finding|FINDING/i.test(line))                                     return 'text-orange-400';
  if (/CURRENT_ACTION|^Step /i.test(line))                              return 'text-sky-300';
  if (/complete|success|\[RUNNER\]/i.test(line))                        return 'text-emerald-400';
  return 'text-zinc-400';
}

// ── Main page ────────────────────────────────────────────────────────────────
function CommandCenterPage() {
  const searchParams = useSearchParams();
  const logRef = useRef<HTMLDivElement>(null);
  const goalRef = useRef<HTMLTextAreaElement>(null);

  const [mode, setMode] = useState<'quick' | 'story'>('quick');
  const [goal, setGoal] = useState(searchParams.get('goal') ?? '');
  const [story, setStory] = useState<UserStory>(emptyStory());
  const [storyErrors, setStoryErrors] = useState<string[]>([]);
  const [pipelineId, setPipelineId] = useState<string | null>(null);
  const router = useRouter();
  const [cluster, setCluster] = useState<Cluster>(DEFAULT_CLUSTER);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [launching, setLaunching] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [live, setLive] = useState<LiveStatus | null>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [healthWarnings, setHealthWarnings] = useState<string[]>([]);
  const [credStatus, setCredStatus] = useState<{ configured: boolean; email?: string } | null>(null);

  const [advancedConfig, setAdvancedConfig] = useState({
    personaId: cluster.personas[0].id,
    browser: 'chromium' as 'chromium' | 'firefox' | 'webkit',
    viewport: 'desktop' as 'desktop' | 'tablet' | 'mobile',
    maxSteps: 20,
    maxDurationMinutes: 10,
    forbiddenActions: ['checkout', 'payment', 'delete'],
  });

  const [capabilities, setCapabilities] = useState<Record<CapabilityKey, boolean>>(
    getDefaultCapabilities(),
  );

  function toggleCap(key: CapabilityKey) {
    setCapabilities((c) => ({ ...c, [key]: !c[key] }));
  }

  const activeCapCount = Object.values(capabilities).filter(Boolean).length;
  const stepOverhead = estimateStepOverhead(capabilities);

  function selectCluster(c: Cluster) {
    setCluster(c);
    setAdvancedConfig((prev) => ({ ...prev, personaId: c.personas[0].id }));
  }

  // Check credential status when cluster/persona changes
  useEffect(() => {
    setCredStatus(null);
    fetchJson<{ configured: boolean; email: string }>(
      `/api/credentials?cluster=${cluster.id}&persona=${advancedConfig.personaId}`,
    )
      .then((d) => setCredStatus(d))
      .catch(() => setCredStatus({ configured: false }));
  }, [cluster.id, advancedConfig.personaId]);

  useEffect(() => {
    if (!sessionId) return;
    pollRef.current = setInterval(async () => {
      try {
        const data = await fetchJson<LiveStatus>(`/api/sessions/${sessionId}/logs`);
        // Parse step count from currentAction
        const stepMatch = data.currentAction?.match(/Step (\d+) of (\d+)/);
        if (stepMatch) data.stepCount = parseInt(stepMatch[1], 10);
        // Attach latest screenshot URL for live preview
        data.latestScreenshot = `/api/sessions/${sessionId}/snapshots?latest=1&t=${Date.now()}`;
        setLive(data);
        if (data.status !== 'running') clearInterval(pollRef.current!);
      } catch { /* ignore */ }
    }, 1500);
    return () => { if (pollRef.current) clearInterval(pollRef.current); };
  }, [sessionId]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [live?.logs]);

  async function launch() {
    if (!goal.trim()) { goalRef.current?.focus(); return; }
    setLaunching(true);
    setLive(null);
    try {
      const config: ExplorationStartConfig = {
        goalDescription: goal.trim(),
        baseUrl: cluster.url,
        environmentId: cluster.id,
        personaId: advancedConfig.personaId,
        browser: advancedConfig.browser,
        viewport: advancedConfig.viewport,
        maxSteps: advancedConfig.maxSteps ?? 25,
        maxDurationMinutes: advancedConfig.maxDurationMinutes ?? 15,
        forbiddenActions: advancedConfig.forbiddenActions,
        allowedDomains: cluster.allowedDomains,
        ...capabilities,
      };
      const result = await postJson<{ sessionId: string }>('/api/sessions/start', config);
      setSessionId(result.sessionId);
      setLive({
        logs: [
          `[CLUSTER] ${cluster.flag} ${cluster.name} — ${cluster.url}`,
          credStatus?.configured ? `[AUTH] ✓ Credentials configured for ${advancedConfig.personaId}` : '[AUTH] ✗ No credentials — agent will explore without login. Go to Settings to add them.',
          'Session started…',
        ],
        status: 'running',
        findingsCount: 0,
        generatedTestsCount: 0,
      });
    } catch (e) {
      const msg = String(e);
      const isPreflight = msg.includes('Pre-flight failed');
      setLive({
        logs: [isPreflight ? `[PRE-FLIGHT] ${msg}` : `[ERROR] ${msg}`],
        status: 'failed',
        findingsCount: 0,
        generatedTestsCount: 0,
      });
    } finally {
      setLaunching(false);
    }
  }

  async function killSession() {
    if (!sessionId) return;
    try {
      await postJson(`/api/sessions/${sessionId}/kill`, {});
      setLive((prev) => prev ? { ...prev, status: 'stopped', currentAction: 'Killed by user' } : prev);
    } catch { /* ignore */ }
  }

  async function launchPipeline() {
    const errors = validateStory(story);
    if (errors.length) { setStoryErrors(errors); return; }
    setStoryErrors([]);
    setHealthWarnings([]);
    setLaunching(true);

    // Non-blocking pre-flight health check
    postJson<{ ok: boolean; issues: string[] }>('/api/pipeline/health-check', {
      environmentId: cluster.id,
      personaId: advancedConfig.personaId,
    }).then((h) => {
      if (!h.ok) setHealthWarnings(h.issues);
    }).catch(() => {});
    try {
      const config: ExplorationStartConfig = {
        goalDescription: story.title,
        baseUrl: cluster.url,
        environmentId: cluster.id,
        personaId: advancedConfig.personaId,
        browser: advancedConfig.browser,
        viewport: advancedConfig.viewport,
        maxSteps: advancedConfig.maxSteps,
        maxDurationMinutes: advancedConfig.maxDurationMinutes,
        forbiddenActions: advancedConfig.forbiddenActions,
        ...capabilities,
      };
      const result = await postJson<{ pipelineId: string }>('/api/pipeline/start', {
        story,
        explorationConfig: config,
      });
      setPipelineId(result.pipelineId);
      router.push(`/pipeline/${result.pipelineId}`);
    } catch (e) {
      setStoryErrors([String(e)]);
    } finally {
      setLaunching(false);
    }
  }

  function updateAC(id: string, text: string) {
    setStory((s) => ({ ...s, acceptanceCriteria: s.acceptanceCriteria.map((c) => c.id === id ? { ...c, text } : c) }));
  }

  function removeAC(id: string) {
    setStory((s) => ({ ...s, acceptanceCriteria: s.acceptanceCriteria.filter((c) => c.id !== id) }));
  }

  const isRunning = live?.status === 'running';
  const isComplete = live?.status === 'completed';
  const isFailed = live?.status === 'failed';
  const canLaunch = !launching && !isRunning && goal.trim().length > 0;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <PageHeader
        title="Command center"
        description="Choose a cluster, describe the testing objective, and launch."
        action={
          <div className="flex items-center rounded-lg border border-border bg-card p-0.5">
            <button
              onClick={() => setMode('quick')}
              className={cn(
                'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors',
                mode === 'quick'
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <Zap className="h-3.5 w-3.5" />
              Quick explore
            </button>
            <button
              onClick={() => setMode('story')}
              className={cn(
                'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors',
                mode === 'story'
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <FileText className="h-3.5 w-3.5" />
              User story pipeline
            </button>
          </div>
        }
      />

      {/* ── Cluster picker ─────────────────────────────────────────────── */}
      <section>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Staging cluster
          </p>
          <a
            href={cluster.url}
            target="_blank"
            rel="noreferrer"
            className={cn('flex items-center gap-1 text-[11px] hover:underline', cluster.color)}
          >
            Open {cluster.shortName} <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          {CLUSTERS.map((c) => (
            <ClusterRow
              key={c.id}
              cluster={c}
              selected={cluster.id === c.id}
              disabled={isRunning}
              onSelect={selectCluster}
            />
          ))}
        </div>
      </section>

      {/* ── Testing objective (Quick / Story) ───────────────────────────── */}
      <section>
        {mode === 'quick' ? (
          <>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Testing objective
              </p>
              <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <Kbd>⌘</Kbd><Kbd>Enter</Kbd> to launch
              </span>
            </div>

            <div className={cn(
              'overflow-hidden rounded-lg border transition-colors',
              goal.trim() ? 'border-primary/40' : 'border-border',
            )}>
              <textarea
                ref={goalRef}
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) launch(); }}
                placeholder={`What should the agent test on ${cluster.name}?\n\nExamples:\n  Log in as a ${cluster.personas[0].label} and verify navigation\n  Audit the login page for accessibility violations\n  Monitor network calls during a typical user session`}
                disabled={isRunning}
                rows={5}
                className="w-full resize-y bg-card px-4 py-3 text-[13px] leading-relaxed text-foreground placeholder:text-muted-foreground/40 focus:outline-none disabled:opacity-50"
              />

              {/* Presets bar */}
              <div className="flex flex-wrap items-center gap-1.5 border-t border-border bg-muted/20 px-4 py-2">
                <span className="text-[11px] text-muted-foreground/60">Presets:</span>
                {cluster.presets.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => {
                      setGoal(p.goal);
                      if (p.persona) setAdvancedConfig((c) => ({ ...c, personaId: p.persona! }));
                    }}
                    disabled={isRunning}
                    className={cn(
                      'rounded border px-2 py-0.5 text-[11px] transition-colors hover:bg-primary/10 hover:text-primary disabled:opacity-40',
                      goal === p.goal
                        ? `${cluster.borderColor} ${cluster.color} ${cluster.bgColor}`
                        : 'border-border text-muted-foreground',
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* ── User story form ─────────────────────────────────────────── */
          <div className="rounded-lg border border-primary/30 bg-card overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-2 border-b border-border bg-primary/5 px-4 py-2.5">
              <FileText className="h-3.5 w-3.5 text-primary" />
              <span className="text-[12px] font-semibold text-primary">User story &amp; acceptance criteria</span>
              <span className="ml-auto text-[11px] text-muted-foreground">
                Runs all 5 pipeline steps: plan → explore → generate → execute → heal
              </span>
            </div>

            <div className="space-y-4 p-4">
              {/* Title */}
              <label className="block space-y-1">
                <span className="text-[11px] font-medium text-muted-foreground">Story title</span>
                <Input
                  value={story.title}
                  onChange={(e) => setStory((s) => ({ ...s, title: e.target.value }))}
                  placeholder="e.g. Artist login and profile navigation"
                  disabled={launching}
                />
              </label>

              {/* As a / I want / So that */}
              <div className="grid gap-3 sm:grid-cols-3">
                {([
                  { field: 'asA' as const,   label: 'As a…',        placeholder: 'registered artist' },
                  { field: 'iWant' as const,  label: 'I want…',      placeholder: 'to log in and view my profile' },
                  { field: 'soThat' as const, label: 'So that…',     placeholder: 'I can manage my account details' },
                ]).map(({ field, label, placeholder }) => (
                  <label key={field} className="block space-y-1">
                    <span className="text-[11px] font-medium text-muted-foreground">{label}</span>
                    <Input
                      value={story[field]}
                      onChange={(e) => setStory((s) => ({ ...s, [field]: e.target.value }))}
                      placeholder={placeholder}
                      disabled={launching}
                    />
                  </label>
                ))}
              </div>

              {/* Acceptance criteria */}
              <div className="space-y-2">
                <p className="text-[11px] font-medium text-muted-foreground">
                  Acceptance criteria
                  <span className="ml-1 text-muted-foreground/50">— each will be verified by the agent</span>
                </p>
                {story.acceptanceCriteria.map((ac, idx) => (
                  <div key={ac.id} className="flex items-center gap-2">
                    <span className="w-5 shrink-0 text-center text-[11px] text-muted-foreground/50">{idx + 1}.</span>
                    <Input
                      value={ac.text}
                      onChange={(e) => updateAC(ac.id, e.target.value)}
                      placeholder="e.g. User can log in with valid credentials"
                      disabled={launching}
                      className="flex-1"
                    />
                    {story.acceptanceCriteria.length > 1 && (
                      <button
                        onClick={() => removeAC(ac.id)}
                        disabled={launching}
                        className="text-muted-foreground/40 transition-colors hover:text-red-400 disabled:opacity-30"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  onClick={() => setStory(addCriterion)}
                  disabled={launching}
                  className="flex items-center gap-1.5 text-[12px] text-primary/70 transition-colors hover:text-primary disabled:opacity-30"
                >
                  <Plus className="h-3 w-3" /> Add criterion
                </button>
              </div>

              {/* Validation errors */}
              {storyErrors.length > 0 && (
                <div className="rounded-md border border-red-500/20 bg-red-500/5 px-3 py-2">
                  {storyErrors.map((e) => (
                    <p key={e} className="text-[12px] text-red-400">{e}</p>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Health warnings */}
        {healthWarnings.length > 0 && (
          <div className="rounded-md border border-amber-500/20 bg-amber-500/5 px-3 py-2 space-y-1">
            <p className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider">Health check warnings</p>
            {healthWarnings.map((w) => (
              <p key={w} className="text-[12px] text-amber-400/80">{w}</p>
            ))}
          </div>
        )}

        {/* Credential status + launch */}
        <div className="mt-2.5 space-y-2">
          {/* Credential pill */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 flex-1 items-center gap-2 truncate text-[11px] text-muted-foreground">
              <span className={cluster.color}>{cluster.flag} {cluster.shortName}</span>
              <span>·</span>
              <span>{cluster.personas.find((p) => p.id === advancedConfig.personaId)?.label ?? advancedConfig.personaId}</span>
              <span>·</span>
              <span className="capitalize">{advancedConfig.browser}</span>
              <span>·</span>
              <span className="text-primary">{activeCapCount} capabilities</span>
              {mode === 'story' && (
                <>
                  <span>·</span>
                  <span className="text-violet-400">5-step pipeline</span>
                </>
              )}
            </div>
            {credStatus !== null && (
              credStatus.configured ? (
                <span className="flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-400">
                  <KeyRound className="h-3 w-3" /> Auth ready
                </span>
              ) : (
                <Link href="/settings" className="flex shrink-0 items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[11px] text-amber-400 hover:bg-amber-500/20">
                  <KeyRound className="h-3 w-3" /> No credentials — set in Settings
                </Link>
              )
            )}
          </div>

          {/* Launch / Kill row */}
          <div className="flex items-center gap-2">
            {mode === 'quick' ? (
              !isRunning ? (
                <Button onClick={launch} disabled={!canLaunch} size="lg" className="flex-1">
                  {launching ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
                  {launching ? 'Launching…' : `Launch on ${cluster.shortName}`}
                </Button>
              ) : (
                <>
                  <Button variant="outline" size="lg" disabled className="flex-1 cursor-default border-blue-500/30 text-blue-400">
                    <Activity className="h-3.5 w-3.5 animate-pulse" />
                    Running…
                  </Button>
                  <Button variant="outline" size="lg" onClick={killSession} className="border-red-500/40 text-red-400 hover:bg-red-500/10">
                    <StopCircle className="h-3.5 w-3.5" /> Kill
                  </Button>
                </>
              )
            ) : (
              <Button
                onClick={launchPipeline}
                disabled={launching || isRunning}
                size="lg"
                className="flex-1 bg-violet-600 hover:bg-violet-500"
              >
                {launching
                  ? <><Loader2 className="h-3.5 w-3.5 animate-spin" /> Starting pipeline…</>
                  : <><Sparkles className="h-3.5 w-3.5" /> Run 5-step pipeline on {cluster.shortName}</>
                }
              </Button>
            )}
            {sessionId && (isComplete || live?.status === 'stopped') && mode === 'quick' && (
              <Link
                href={`/sessions/${sessionId}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-[13px] font-medium transition-colors hover:bg-accent"
              >
                View report <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── Advanced settings & capabilities ───────────────────────────── */}
      <section>
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className={cn(
            'flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-[13px] transition-colors',
            showAdvanced
              ? 'border-border bg-accent text-foreground'
              : 'border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground',
          )}
        >
          {showAdvanced ? (
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
          )}
          <span>Advanced settings &amp; capabilities</span>
          <span className="ml-1.5 rounded bg-primary/10 px-1.5 py-0.5 text-[11px] font-semibold text-primary">
            {activeCapCount} active
          </span>
          {stepOverhead > 0 && (
            <span className="rounded border border-border px-1.5 py-0.5 text-[11px] text-muted-foreground">
              ~{stepOverhead} extra steps
            </span>
          )}
        </button>

        {showAdvanced && (
          <Card className="mt-2">
            <CardContent className="space-y-5 px-4 py-4">

              {/* Run settings */}
              <div>
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60">
                  Run settings
                </p>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      label: 'Persona',
                      node: (
                        <Select value={advancedConfig.personaId} onChange={(e) => setAdvancedConfig({ ...advancedConfig, personaId: e.target.value })} disabled={isRunning}>
                          {(Object.entries(
                            cluster.personas.reduce<Partial<Record<PersonaRole, typeof cluster.personas>>>((acc, p) => {
                              const role = (p.role ?? 'artist') as PersonaRole;
                              if (!acc[role]) acc[role] = [];
                              acc[role]!.push(p);
                              return acc;
                            }, {}),
                          ) as [PersonaRole, typeof cluster.personas][]).map(([role, rPersonas]) => (
                            <optgroup key={role} label={ROLE_LABELS[role]}>
                              {rPersonas.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                            </optgroup>
                          ))}
                        </Select>
                      ),
                    },
                    {
                      label: 'Browser',
                      node: (
                        <Select value={advancedConfig.browser} onChange={(e) => setAdvancedConfig({ ...advancedConfig, browser: e.target.value as typeof advancedConfig.browser })} disabled={isRunning}>
                          <option value="chromium">Chromium</option>
                          <option value="firefox">Firefox</option>
                          <option value="webkit">WebKit</option>
                        </Select>
                      ),
                    },
                    {
                      label: 'Viewport',
                      node: (
                        <Select value={advancedConfig.viewport} onChange={(e) => setAdvancedConfig({ ...advancedConfig, viewport: e.target.value as typeof advancedConfig.viewport })} disabled={isRunning}>
                          <option value="desktop">Desktop 1440×900</option>
                          <option value="tablet">Tablet 768×1024</option>
                          <option value="mobile">Mobile 390×844</option>
                        </Select>
                      ),
                    },
                    {
                      label: 'Max steps',
                      node: <Input type="number" min={5} max={200} value={advancedConfig.maxSteps} onChange={(e) => setAdvancedConfig({ ...advancedConfig, maxSteps: Number(e.target.value) })} disabled={isRunning} />,
                    },
                    {
                      label: 'Max duration (min)',
                      node: <Input type="number" min={1} max={120} value={advancedConfig.maxDurationMinutes} onChange={(e) => setAdvancedConfig({ ...advancedConfig, maxDurationMinutes: Number(e.target.value) })} disabled={isRunning} />,
                    },
                    {
                      label: 'Forbidden actions',
                      node: <Input value={advancedConfig.forbiddenActions.join(', ')} onChange={(e) => setAdvancedConfig({ ...advancedConfig, forbiddenActions: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} disabled={isRunning} placeholder="checkout, payment…" />,
                    },
                  ].map(({ label, node }) => (
                    <label key={label} className="space-y-1">
                      <span className="text-[11px] font-medium text-muted-foreground">{label}</span>
                      {node}
                    </label>
                  ))}
                </div>
              </div>

              {/* Capabilities */}
              <div className="border-t border-border pt-4">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60">
                  Capabilities — {activeCapCount}/{Object.keys(capabilities).length} active
                </p>
                {(
                  Object.entries(CAPABILITY_GROUPS) as [
                    CapabilityMeta['group'],
                    (typeof CAPABILITY_GROUPS)[keyof typeof CAPABILITY_GROUPS],
                  ][]
                ).map(([group, meta]) => {
                  const groupCaps = CAPABILITIES.filter((c) => c.group === group);
                  return (
                    <div key={group} className="mb-4 last:mb-0">
                      <div className="mb-2 flex items-center gap-1.5">
                        <span className={cn('text-[11px] font-semibold uppercase tracking-wider', meta.color)}>
                          {meta.label}
                        </span>
                        <span className="text-[11px] text-muted-foreground/60">— {meta.description}</span>
                      </div>
                      <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
                        {groupCaps.map((cap) => {
                          const enabled = capabilities[cap.key];
                          return (
                            <button
                              key={cap.key}
                              onClick={() => !isRunning && toggleCap(cap.key)}
                              disabled={isRunning}
                              className={cn(
                                'flex flex-col gap-1 rounded-lg border p-2.5 text-left text-[13px] transition-colors disabled:cursor-not-allowed',
                                enabled
                                  ? 'border-primary/30 bg-primary/5'
                                  : 'border-border bg-card text-muted-foreground hover:border-border hover:bg-accent',
                              )}
                            >
                              <div className="flex w-full items-center justify-between">
                                <span className="text-base leading-none">{cap.icon}</span>
                                <span className={cn(
                                  'h-3.5 w-3.5 rounded-full border transition-colors',
                                  enabled ? 'border-primary bg-primary' : 'border-muted-foreground/30',
                                )} />
                              </div>
                              <span className={cn('font-medium leading-tight', enabled ? 'text-foreground' : '')}>
                                {cap.label}
                              </span>
                              <span className="text-[11px] leading-snug text-muted-foreground/70">
                                {cap.description}
                              </span>
                              <div className="mt-0.5 flex items-center gap-1">
                                <span className={cn(
                                  'rounded px-1 py-0.5 text-[10px] font-medium',
                                  cap.stepCost === 'high'   && 'bg-orange-500/10 text-orange-400',
                                  cap.stepCost === 'medium' && 'bg-yellow-500/10 text-yellow-400',
                                  cap.stepCost === 'low'    && 'bg-emerald-500/10 text-emerald-400',
                                )}>
                                  {cap.stepCost}
                                </span>
                                {cap.defaultEnabled && (
                                  <span className="rounded bg-primary/10 px-1 py-0.5 text-[10px] text-primary">
                                    default
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </section>

      {/* ── Live progress ──────────────────────────────────────────────── */}
      {live && (
        <section className="space-y-3">
          {/* Status bar */}
          <div className={cn(
            'space-y-2 rounded-lg border px-3 py-2.5',
            isRunning  && 'border-blue-500/20 bg-blue-500/5',
            isComplete && 'border-emerald-500/20 bg-emerald-500/5',
            isFailed   && 'border-red-500/20 bg-red-500/5',
            live?.status === 'stopped' && 'border-yellow-500/20 bg-yellow-500/5',
          )}>
            <div className="flex flex-wrap items-center gap-3">
              {isRunning  && <StatusDot status="running" pulse />}
              {isComplete && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />}
              {isFailed   && <XCircle className="h-4 w-4 shrink-0 text-red-400" />}
              {live?.status === 'stopped' && <XCircle className="h-4 w-4 shrink-0 text-yellow-400" />}
              <div className="min-w-0 flex-1">
                <p className={cn(
                  'text-[13px] font-semibold',
                  isRunning  && 'text-blue-400',
                  isComplete && 'text-emerald-400',
                  isFailed   && 'text-red-400',
                  live?.status === 'stopped' && 'text-yellow-400',
                )}>
                  {isRunning  ? `Running on ${cluster.flag} ${cluster.shortName}` :
                   isComplete ? `Complete — ${cluster.flag} ${cluster.shortName}` :
                   live?.status === 'stopped' ? `Stopped — ${cluster.flag} ${cluster.shortName}` :
                   'Session failed'}
                </p>
                {live.currentAction && (
                  <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Activity className="h-3 w-3" />
                    {live.currentAction}
                  </p>
                )}
              </div>
              {live.currentUrl && (
                <a href={live.currentUrl} target="_blank" rel="noreferrer"
                  className="flex items-center gap-1 text-[11px] text-primary hover:underline">
                  <Globe className="h-3 w-3" />
                  {live.currentUrl.replace('https://', '')}
                </a>
              )}
              <div className="flex items-center gap-3 text-[13px]">
                <span className="flex items-center gap-1">
                  <AlertTriangle className="h-3.5 w-3.5 text-orange-400" />
                  <strong>{live.findingsCount}</strong>
                </span>
                <span className="flex items-center gap-1">
                  <FlaskConical className="h-3.5 w-3.5 text-blue-400" />
                  <strong>{live.generatedTestsCount}</strong>
                </span>
              </div>
            </div>

            {/* Progress bar */}
            {isRunning && (
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>
                    {live.stepCount
                      ? `Step ${live.stepCount} of ${advancedConfig.maxSteps}`
                      : 'Initialising…'}
                  </span>
                  <span>{live.stepCount ? Math.round((live.stepCount / advancedConfig.maxSteps) * 100) : 0}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-blue-500/15">
                  <div
                    className="h-full rounded-full bg-blue-500 transition-all duration-700"
                    style={{ width: `${live.stepCount ? Math.min(100, (live.stepCount / advancedConfig.maxSteps) * 100) : 2}%` }}
                  />
                </div>
              </div>
            )}

            {/* Stopped/failed reason */}
            {(isFailed || live?.status === 'stopped') && (
              <div className={cn(
                'flex items-start gap-2 rounded-md px-3 py-2 text-xs',
                isFailed ? 'bg-red-500/8 text-red-300' : 'bg-yellow-500/8 text-yellow-300',
              )}>
                <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <div>
                  <p className="font-semibold">{isFailed ? 'Session failed' : 'Session stopped early'}</p>
                  <p className="mt-0.5 text-muted-foreground">
                    {live.logs.slice().reverse().find((l) => l.includes('[AUTH]') && l.includes('Invalid credentials'))
                      ? 'Invalid credentials returned by the identity provider. Update the selected persona password in Settings or ai_agent/.env.local.'
                      : live.logs.slice().reverse().find((l) => l.includes('[AUTH]') && l.includes('✗'))
                      ? 'Credentials are not configured — the agent got stuck on the login page. Go to Settings → Test credentials to add them.'
                      : live.logs.slice().reverse().find((l) => l.includes('PRE-FLIGHT'))
                        ? live.logs.slice().reverse().find((l) => l.includes('PRE-FLIGHT'))
                        : live.currentAction || 'Check the log below for details.'}
                  </p>
                  {!credStatus?.configured && (
                    <Link href="/settings" className="mt-1 inline-flex items-center gap-1 text-primary hover:underline">
                      <Settings className="h-3 w-3" /> Configure credentials →
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Live screenshot preview */}
          {isRunning && sessionId && (
            <div className="flex items-start gap-3 rounded-lg border border-border bg-card p-2">
              <Camera className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="mb-1.5 text-[11px] font-medium text-muted-foreground">Live view</p>
                <img
                  key={live.latestScreenshot}
                  src={`/api/sessions/${sessionId}/snapshots?latest=1&t=${Date.now()}`}
                  alt="Latest screenshot"
                  className="w-full rounded-md border border-border object-contain bg-black"
                  style={{ maxHeight: 200 }}
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              </div>
            </div>
          )}

          {/* Log terminal */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-muted-foreground">Agent log</span>
                {isRunning && <StatusDot status="running" pulse className="ml-1" />}
                {sessionId && (
                  <Badge variant="outline" className="ml-auto font-mono">{sessionId}</Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div
                ref={logRef}
                className="h-64 overflow-auto rounded-b-lg bg-[#0a0a0c] p-3 font-mono text-[12px] leading-relaxed"
              >
                {live.logs.length ? (
                  live.logs.map((line, i) => (
                    <div key={`${i}-${line.slice(0, 20)}`} className={cn('py-px', logClass(line))}>
                      {line}
                    </div>
                  ))
                ) : (
                  <span className="text-zinc-600">Waiting for output…</span>
                )}
                {isRunning && (
                  <div className="mt-1.5 flex items-center gap-1.5 text-zinc-600">
                    <Clock className="h-3 w-3 animate-pulse" />
                    <span>Processing…</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Completion CTA */}
          {isComplete && sessionId && (
            <div className="flex flex-wrap items-center gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <div className="flex-1">
                <p className="text-[13px] font-semibold text-emerald-400">Exploration complete</p>
                <p className="text-[11px] text-muted-foreground">
                  {live.findingsCount} findings · {live.generatedTestsCount} tests
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link href={`/sessions/${sessionId}`}
                  className="rounded-md border border-border px-2.5 py-1.5 text-[13px] font-medium hover:bg-accent">
                  View report
                </Link>
                <Link href="/findings/triage"
                  className={cn('rounded-md px-2.5 py-1.5 text-[13px] font-medium hover:opacity-80', cluster.bgColor, cluster.color, cluster.borderColor, 'border')}>
                  Triage findings →
                </Link>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default function CommandCenterPageWrapper() {
  return (
    <Suspense>
      <CommandCenterPage />
    </Suspense>
  );
}
