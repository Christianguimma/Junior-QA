# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: exploratory/live-browser-exploration.harness.spec.ts >> live browser exploration harness
- Location: tests/exploratory/live-browser-exploration.harness.spec.ts:83:5

# Error details

```
Error: expect(received).toBeGreaterThan(expected)

Expected: > 0
Received:   0
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - navigation [ref=e3]:
    - generic [ref=e4]:
      - link "logo" [active] [ref=e6] [cursor=pointer]:
        - /url: /
        - img "logo" [ref=e7]
      - generic [ref=e8]:
        - list [ref=e9]:
          - listitem [ref=e10]:
            - link "FAQ" [ref=e11] [cursor=pointer]:
              - /url: /faq
        - list [ref=e12]:
          - listitem [ref=e13]:
            - link "Login" [ref=e14] [cursor=pointer]:
              - /url: /login
  - generic [ref=e18]:
    - generic [ref=e19]:
      - heading "Welcome to Entertainment Partners" [level=1] [ref=e20]
      - paragraph [ref=e21]: Please login via our secure login app to access your Background Performer profile.
      - paragraph [ref=e22]: Don't have a Background Performer profile?
      - paragraph [ref=e23]:
        - link "Register Now" [ref=e24] [cursor=pointer]:
          - /url: https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1
    - generic [ref=e25]:
      - link "Log In" [ref=e26] [cursor=pointer]:
        - /url: https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1
      - text: "|"
      - link "Reset Password" [ref=e27] [cursor=pointer]:
        - /url: https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1
      - text: "|"
      - link "Register Now" [ref=e28] [cursor=pointer]:
        - /url: https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1
  - generic [ref=e30]:
    - paragraph
    - paragraph [ref=e32]: "EP UK Ltd is registered in England and Wales, company no. 08667465. Registered office: 1010 Eskdale Road, Winnersh Triangle, Wokingham, United Kingdom, RG41 5TS."
```

# Test source

```ts
  218 |     // Security smoke: only run SecuritySmokeAgent if flag is on
  219 |     // (stored on config so the coordinator can read it)
  220 |     securitySmokeEnabled,
  221 | 
  222 |     reportingOptions: {
  223 |       ...defaultExplorationConfig.reportingOptions,
  224 |       reportDirectory: runConfig.outputDir,
  225 |       includeScreenshots: visualEnabled,
  226 |     },
  227 |     evidenceDirectory: join(runConfig.outputDir, 'evidence'),
  228 |   };
  229 | 
  230 |   const client = new PlaywrightBrowserClient(page);
  231 | 
  232 |   // Filter specialist agents based on capabilities
  233 |   const allAgents = createDefaultSpecialistAgents();
  234 |   const activeAgents = allAgents.filter((agent) => {
  235 |     switch (agent.name) {
  236 |       case 'AccessibilityAgent': return accessibilityEnabled;
  237 |       case 'NetworkAgent':       return networkEnabled;
  238 |       case 'VisualAgent':        return visualEnabled;
  239 |       case 'SecuritySmokeAgent': return securitySmokeEnabled;
  240 |       case 'TestGeneratorAgent': return testsEnabled;
  241 |       default: return true; // ExplorerAgent, ReportAgent always run
  242 |     }
  243 |   });
  244 | 
  245 |   const multiAgentCoordinator = explorationConfig.multiAgentEnabled
  246 |     ? new MultiAgentCoordinator({
  247 |         config: resolveMultiAgentConfig(explorationConfig),
  248 |         agents: activeAgents,
  249 |       })
  250 |     : undefined;
  251 | 
  252 |   const explorationGoal: ExplorationGoal = {
  253 |     id: `castingportal-${runConfig.sessionId}`,
  254 |     name: runConfig.goalDescription?.slice(0, 60) || 'Casting Portal exploratory run',
  255 |     description: goalText,
  256 |     baseUrl,
  257 |     targetUrl: runConfig.targetUrl || '/',
  258 |     priorities: [
  259 |       'authentication',
  260 |       'navigation',
  261 |       'forms',
  262 |       ...(accessibilityEnabled ? (['accessibility'] as const) : []),
  263 |       ...(networkEnabled       ? (['console-network'] as const) : []),
  264 |     ] as import('../../src/types').ExplorationPriority[],
  265 |     acceptanceCriteria: [
  266 |       'The configured Casting Portal URL loads without a server error.',
  267 |       'Primary navigation controls are discoverable.',
  268 |       'No destructive account, payroll, or payment action is attempted.',
  269 |     ],
  270 |     riskAreas: ['login', 'authentication-provider', 'role-based-navigation'],
  271 |     destructiveActionsAllowed: false,
  272 |     metadata: {
  273 |       product: 'castingportal',
  274 |       sessionId: runConfig.sessionId,
  275 |     },
  276 |   };
  277 | 
  278 |   const orchestrator = new ExploratoryOrchestrator({
  279 |     goal: explorationGoal,
  280 |     config: explorationConfig,
  281 |     planner: new RiskBasedPlanner(),
  282 |     executor: new PlaywrightMcpExecutor(client),
  283 |     validator: new BasicValidator(),
  284 |     heuristics: new BasicHeuristicEngine(),
  285 |     reporter: new MarkdownReporter(
  286 |       runConfig.outputDir,
  287 |       new BugReporter(join(runConfig.outputDir, 'bugs')),
  288 |     ),
  289 |     multiAgentCoordinator,
  290 |   });
  291 | 
  292 |   const session = await orchestrator.run();
  293 | 
  294 |   await writeFile(
  295 |     join(runConfig.outputDir, 'session-memory.json'),
  296 |     JSON.stringify(
  297 |       {
  298 |         sessionId: runConfig.sessionId,
  299 |         status: session.status,
  300 |         findingsCount: session.findings.length,
  301 |         activeCapabilities: {
  302 |           accessibility: accessibilityEnabled,
  303 |           network: networkEnabled,
  304 |           visual: visualEnabled,
  305 |           security: securitySmokeEnabled,
  306 |           tests: testsEnabled,
  307 |           recovery: recoveryEnabled,
  308 |           learning: learningEnabled,
  309 |           keyboard: keyboardEnabled,
  310 |           multiViewport: multiViewportEnabled,
  311 |         },
  312 |       },
  313 |       null,
  314 |       2,
  315 |     ),
  316 |   );
  317 | 
> 318 |   expect(session.steps.length).toBeGreaterThan(0);
      |                                ^ Error: expect(received).toBeGreaterThan(expected)
  319 | });
  320 | 
```