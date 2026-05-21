# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: exploratory/live-browser-exploration.harness.spec.ts >> live browser exploration harness
- Location: tests/exploratory/live-browser-exploration.harness.spec.ts:144:5

# Error details

```
Error: Channel closed
```

```
Error: expect(received).toBeGreaterThan(expected)

Expected: > 0
Received:   0
```

# Test source

```ts
  375 |     switch (agent.name) {
  376 |       case 'AccessibilityAgent': return accessibilityEnabled;
  377 |       case 'NetworkAgent':       return networkEnabled;
  378 |       case 'VisualAgent':        return visualEnabled;
  379 |       case 'SecuritySmokeAgent': return securitySmokeEnabled;
  380 |       case 'TestGeneratorAgent': return testsEnabled;
  381 |       default: return true; // ExplorerAgent, ReportAgent always run
  382 |     }
  383 |   });
  384 | 
  385 |   const multiAgentCoordinator = explorationConfig.multiAgentEnabled
  386 |     ? new MultiAgentCoordinator({
  387 |         config: resolveMultiAgentConfig(explorationConfig),
  388 |         agents: activeAgents,
  389 |       })
  390 |     : undefined;
  391 | 
  392 |   const explorationGoal: ExplorationGoal = {
  393 |     id: `castingportal-${runConfig.sessionId}`,
  394 |     name: runConfig.goalDescription?.slice(0, 60) || 'Casting Portal exploratory run',
  395 |     description: goalText,
  396 |     baseUrl,
  397 |     targetUrl: runConfig.targetUrl || '/',
  398 |     priorities: [
  399 |       'authentication',
  400 |       'navigation',
  401 |       'forms',
  402 |       ...(accessibilityEnabled ? (['accessibility'] as const) : []),
  403 |       ...(networkEnabled       ? (['console-network'] as const) : []),
  404 |     ] as import('../../src/types').ExplorationPriority[],
  405 |     acceptanceCriteria: [
  406 |       'The configured Casting Portal URL loads without a server error.',
  407 |       'Primary navigation controls are discoverable.',
  408 |       'No destructive account, payroll, or payment action is attempted.',
  409 |     ],
  410 |     riskAreas: ['login', 'authentication-provider', 'role-based-navigation'],
  411 |     destructiveActionsAllowed: false,
  412 |     metadata: {
  413 |       product: 'castingportal',
  414 |       sessionId: runConfig.sessionId,
  415 |     },
  416 |   };
  417 | 
  418 |   const orchestrator = new ExploratoryOrchestrator({
  419 |     goal: explorationGoal,
  420 |     config: explorationConfig,
  421 |     planner: new RiskBasedPlanner(),
  422 |     executor: new PlaywrightMcpExecutor(client),
  423 |     validator: new BasicValidator(),
  424 |     heuristics: new BasicHeuristicEngine(),
  425 |     reporter: new MarkdownReporter(
  426 |       runConfig.outputDir,
  427 |       new BugReporter(join(runConfig.outputDir, 'bugs')),
  428 |     ),
  429 |     testGenerator: new VerifiedFlowTestGenerator({
  430 |       outputDirectory: join(runConfig.outputDir, 'generated-tests'),
  431 |       execute: false,
  432 |       cwd: process.cwd(),
  433 |     }),
  434 |     multiAgentCoordinator,
  435 |   });
  436 | 
  437 |   const session = await orchestrator.run();
  438 | 
  439 |   await writeFile(
  440 |     join(runConfig.outputDir, 'session-memory.json'),
  441 |     JSON.stringify(
  442 |       {
  443 |         sessionId: runConfig.sessionId,
  444 |         status: session.status,
  445 |         stopReason: session.memory.stopReason,
  446 |         currentUrl: session.currentUrl,
  447 |         memoryNotes: session.memory.notes,
  448 |         findingsCount: session.findings.length,
  449 |         generatedTestsCount: session.generatedTests.length,
  450 |         generatedTests: session.generatedTests.map((generatedTest) => ({
  451 |           id: generatedTest.id,
  452 |           title: generatedTest.title,
  453 |           filePath: generatedTest.filePath,
  454 |           status: generatedTest.status,
  455 |           flowCategory: generatedTest.flowCategory,
  456 |           confidence: generatedTest.confidenceScore,
  457 |         })),
  458 |         activeCapabilities: {
  459 |           accessibility: accessibilityEnabled,
  460 |           network: networkEnabled,
  461 |           visual: visualEnabled,
  462 |           security: securitySmokeEnabled,
  463 |           tests: testsEnabled,
  464 |           recovery: recoveryEnabled,
  465 |           learning: learningEnabled,
  466 |           keyboard: keyboardEnabled,
  467 |           multiViewport: multiViewportEnabled,
  468 |         },
  469 |       },
  470 |       null,
  471 |       2,
  472 |     ),
  473 |   );
  474 | 
> 475 |   expect(session.steps.length).toBeGreaterThan(0);
      |                                ^ Error: expect(received).toBeGreaterThan(expected)
  476 | });
  477 | 
```