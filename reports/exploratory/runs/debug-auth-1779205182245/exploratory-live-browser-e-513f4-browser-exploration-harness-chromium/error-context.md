# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: exploratory/live-browser-exploration.harness.spec.ts >> live browser exploration harness
- Location: tests/exploratory/live-browser-exploration.harness.spec.ts:143:5

# Error details

```
Error: expect(received).toBeGreaterThan(expected)

Expected: > 0
Received:   0
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e3]:
    - generic [ref=e4]:
      - link "logo" [ref=e6] [cursor=pointer]:
        - /url: /
        - img "logo" [ref=e7]
      - generic [ref=e8]:
        - list [ref=e9]:
          - listitem [ref=e10]:
            - link "Dashboard" [ref=e11] [cursor=pointer]:
              - /url: /my/profiles/dashboard
          - listitem [ref=e12]:
            - link "Profiles" [ref=e13] [cursor=pointer]:
              - /url: /my/profiles
          - listitem [ref=e14]:
            - link "Diary" [ref=e15] [cursor=pointer]:
              - /url: /my/diary
          - listitem [ref=e16]:
            - link "My Payments" [ref=e17] [cursor=pointer]:
              - /url: /my/payments
          - listitem [ref=e18]:
            - link "My Schedule" [ref=e19] [cursor=pointer]:
              - /url: /my/schedule
          - listitem [ref=e20]:
            - link "Contracts" [ref=e21] [cursor=pointer]:
              - /url: /my/contracts
          - listitem [ref=e22]:
            - link "Job Review" [ref=e23] [cursor=pointer]:
              - /url: /my/review
          - listitem [ref=e24]:
            - link "FAQ" [ref=e25] [cursor=pointer]:
              - /url: /faq
        - list [ref=e26]:
          - listitem [ref=e27]:
            - link "Inbox" [ref=e28] [cursor=pointer]:
              - /url: /messages
              - text: Inbox  
          - listitem [ref=e29]:
            - link [ref=e30] [cursor=pointer]:
              - /url: "#"
              - text: 
  - generic [ref=e34]:
    - paragraph
    - paragraph [ref=e36]: "EP UK Ltd is registered in England and Wales, company no. 08667465. Registered office: 1010 Eskdale Road, Winnersh Triangle, Wokingham, United Kingdom, RG41 5TS."
```

# Test source

```ts
  341 | 
  342 |     reportingOptions: {
  343 |       ...defaultExplorationConfig.reportingOptions,
  344 |       reportDirectory: runConfig.outputDir,
  345 |       includeScreenshots: visualEnabled,
  346 |     },
  347 |     evidenceDirectory: join(runConfig.outputDir, 'evidence'),
  348 |   };
  349 | 
  350 |   const client = new PlaywrightBrowserClient(page);
  351 | 
  352 |   // Filter specialist agents based on capabilities
  353 |   const allAgents = createDefaultSpecialistAgents();
  354 |   const activeAgents = allAgents.filter((agent) => {
  355 |     switch (agent.name) {
  356 |       case 'AccessibilityAgent': return accessibilityEnabled;
  357 |       case 'NetworkAgent':       return networkEnabled;
  358 |       case 'VisualAgent':        return visualEnabled;
  359 |       case 'SecuritySmokeAgent': return securitySmokeEnabled;
  360 |       case 'TestGeneratorAgent': return testsEnabled;
  361 |       default: return true; // ExplorerAgent, ReportAgent always run
  362 |     }
  363 |   });
  364 | 
  365 |   const multiAgentCoordinator = explorationConfig.multiAgentEnabled
  366 |     ? new MultiAgentCoordinator({
  367 |         config: resolveMultiAgentConfig(explorationConfig),
  368 |         agents: activeAgents,
  369 |       })
  370 |     : undefined;
  371 | 
  372 |   const explorationGoal: ExplorationGoal = {
  373 |     id: `castingportal-${runConfig.sessionId}`,
  374 |     name: runConfig.goalDescription?.slice(0, 60) || 'Casting Portal exploratory run',
  375 |     description: goalText,
  376 |     baseUrl,
  377 |     targetUrl: runConfig.targetUrl || '/',
  378 |     priorities: [
  379 |       'authentication',
  380 |       'navigation',
  381 |       'forms',
  382 |       ...(accessibilityEnabled ? (['accessibility'] as const) : []),
  383 |       ...(networkEnabled       ? (['console-network'] as const) : []),
  384 |     ] as import('../../src/types').ExplorationPriority[],
  385 |     acceptanceCriteria: [
  386 |       'The configured Casting Portal URL loads without a server error.',
  387 |       'Primary navigation controls are discoverable.',
  388 |       'No destructive account, payroll, or payment action is attempted.',
  389 |     ],
  390 |     riskAreas: ['login', 'authentication-provider', 'role-based-navigation'],
  391 |     destructiveActionsAllowed: false,
  392 |     metadata: {
  393 |       product: 'castingportal',
  394 |       sessionId: runConfig.sessionId,
  395 |     },
  396 |   };
  397 | 
  398 |   const orchestrator = new ExploratoryOrchestrator({
  399 |     goal: explorationGoal,
  400 |     config: explorationConfig,
  401 |     planner: new RiskBasedPlanner(),
  402 |     executor: new PlaywrightMcpExecutor(client),
  403 |     validator: new BasicValidator(),
  404 |     heuristics: new BasicHeuristicEngine(),
  405 |     reporter: new MarkdownReporter(
  406 |       runConfig.outputDir,
  407 |       new BugReporter(join(runConfig.outputDir, 'bugs')),
  408 |     ),
  409 |     multiAgentCoordinator,
  410 |   });
  411 | 
  412 |   const session = await orchestrator.run();
  413 | 
  414 |   await writeFile(
  415 |     join(runConfig.outputDir, 'session-memory.json'),
  416 |     JSON.stringify(
  417 |       {
  418 |         sessionId: runConfig.sessionId,
  419 |         status: session.status,
  420 |         stopReason: session.memory.stopReason,
  421 |         currentUrl: session.currentUrl,
  422 |         memoryNotes: session.memory.notes,
  423 |         findingsCount: session.findings.length,
  424 |         activeCapabilities: {
  425 |           accessibility: accessibilityEnabled,
  426 |           network: networkEnabled,
  427 |           visual: visualEnabled,
  428 |           security: securitySmokeEnabled,
  429 |           tests: testsEnabled,
  430 |           recovery: recoveryEnabled,
  431 |           learning: learningEnabled,
  432 |           keyboard: keyboardEnabled,
  433 |           multiViewport: multiViewportEnabled,
  434 |         },
  435 |       },
  436 |       null,
  437 |       2,
  438 |     ),
  439 |   );
  440 | 
> 441 |   expect(session.steps.length).toBeGreaterThan(0);
      |                                ^ Error: expect(received).toBeGreaterThan(expected)
  442 | });
  443 | 
```