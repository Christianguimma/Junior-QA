# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: exploratory/live-browser-exploration.harness.spec.ts >> live browser exploration harness
- Location: tests/exploratory/live-browser-exploration.harness.spec.ts:149:5

# Error details

```
Error: Channel closed
```

```
Error: page.waitForTimeout: Test ended.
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
            - link "Inbox " [ref=e28] [cursor=pointer]:
              - /url: /messages
              - text: Inbox
              - generic [ref=e30]: 
              - text: 
          - listitem [ref=e31]:
            - link [ref=e32] [cursor=pointer]:
              - /url: "#"
              - text: 
  - generic [ref=e37]:
    - generic [ref=e38]:
      - heading "My Entertainment Partners Application" [level=1] [ref=e39]
      - generic [ref=e41]: Complete the sections below. If you need to finish a section later, jump directly to it from here at any time.
    - generic [ref=e42]:
      - navigation [ref=e43]:
        - list [ref=e44]:
          - listitem [ref=e45]:
            - link " Personal" [ref=e46] [cursor=pointer]:
              - /url: /my/application_hub/personal
              - generic "Personal uncompleted" [ref=e48]: 
              - text: Personal
          - listitem [ref=e49]:
            - link " Contact" [ref=e50] [cursor=pointer]:
              - /url: /my/application_hub/contact
              - generic "Contact uncompleted" [ref=e52]: 
              - text: Contact
          - listitem [ref=e53]:
            - link " Wardrobe" [ref=e54] [cursor=pointer]:
              - /url: /my/application_hub/wardrobe
              - generic "Wardrobe uncompleted" [ref=e56]: 
              - text: Wardrobe
          - listitem [ref=e57]:
            - link " Appearance" [ref=e58] [cursor=pointer]:
              - /url: /my/application_hub/appearance
              - generic "Appearance uncompleted" [ref=e60]: 
              - text: Appearance
          - listitem [ref=e61]:
            - link " Experience" [ref=e62] [cursor=pointer]:
              - /url: /my/application_hub/experience
              - generic "Experience completed" [ref=e64]: 
              - text: Experience
          - listitem [ref=e65]:
            - link " Photos" [ref=e66] [cursor=pointer]:
              - /url: /my/application_hub/photographs
              - generic "Photographs uncompleted" [ref=e68]: 
              - text: Photos
          - listitem [ref=e69]:
            - link " Documents" [ref=e70] [cursor=pointer]:
              - /url: /my/application_hub/documents
              - generic "Documents uncompleted" [ref=e72]: 
              - text: Documents
          - listitem [ref=e73]:
            - link " Summary" [ref=e74] [cursor=pointer]:
              - /url: /my/application_hub
              - generic "Summary completed" [ref=e76]: 
              - text: Summary
      - img [ref=e77]:
        - generic [ref=e80]: 14%
    - generic [ref=e82]:
      - heading "Application Summary" [level=3] [ref=e84]
      - generic [ref=e85]:
        - generic [ref=e86]:
          - generic [ref=e88]: 
          - generic [ref=e89]:
            - heading "Personal" [level=3] [ref=e90]
            - paragraph [ref=e91]:
              - link "5 Incomplete - Please update" [ref=e92] [cursor=pointer]:
                - /url: /my/application_hub/personal
        - generic [ref=e93]:
          - generic [ref=e95]: 
          - generic [ref=e96]:
            - heading "Contact" [level=3] [ref=e97]
            - paragraph [ref=e98]:
              - link "7 Incomplete - Please update" [ref=e99] [cursor=pointer]:
                - /url: /my/application_hub/contact
        - generic [ref=e100]:
          - generic [ref=e102]: 
          - generic [ref=e103]:
            - heading "Wardrobe" [level=3] [ref=e104]
            - paragraph [ref=e105]:
              - link "3 Incomplete - Please update" [ref=e106] [cursor=pointer]:
                - /url: /my/application_hub/wardrobe
        - generic [ref=e107]:
          - generic [ref=e109]: 
          - generic [ref=e110]:
            - heading "Appearance" [level=3] [ref=e111]
            - paragraph [ref=e112]:
              - link "3 Incomplete - Please update" [ref=e113] [cursor=pointer]:
                - /url: /my/application_hub/appearance
        - generic [ref=e114]:
          - generic [ref=e116]: 
          - generic [ref=e117]:
            - heading "Documents" [level=3] [ref=e118]
            - paragraph [ref=e119]:
              - link "3 Incomplete - Please update" [ref=e120] [cursor=pointer]:
                - /url: /my/application_hub/documents
        - generic [ref=e121]:
          - generic [ref=e123]: 
          - generic [ref=e124]:
            - heading "Photographs" [level=3] [ref=e125]
            - paragraph [ref=e126]:
              - link "2 Incomplete - Please update" [ref=e127] [cursor=pointer]:
                - /url: /my/application_hub/photographs
        - generic [ref=e128]:
          - link "Previous" [ref=e129] [cursor=pointer]:
            - /url: /my/application_hub/documents
            - button "Previous" [ref=e130]
          - button "Submit" [disabled] [ref=e131]
  - generic [ref=e133]:
    - paragraph
    - paragraph [ref=e135]: "EP UK Ltd is registered in England and Wales, company no. 08667465. Registered office: 1010 Eskdale Road, Winnersh Triangle, Wokingham, United Kingdom, RG41 5TS."
```

# Test source

```ts
  209 |         'a:has-text("Login")',
  210 |         'a:has-text("Sign in")',
  211 |         'a[href*="auth-uat.ep.com"]',
  212 |         'a[href*="/as/authorize"]',
  213 |       ];
  214 | 
  215 |       // Try email field directly first (form-based login)
  216 |       let emailFilled = await fillFirstVisible(page, emailSelectors, runConfig.credentials.email);
  217 | 
  218 |       if (!emailFilled) {
  219 |         // SPA may need time to render login form — wait up to 5 s for any email input
  220 |         await page.waitForSelector(emailSelectors.join(', '), { timeout: 5000 }).catch(() => undefined);
  221 |         emailFilled = await fillFirstVisible(page, emailSelectors, runConfig.credentials.email);
  222 |       }
  223 | 
  224 |       if (!emailFilled) {
  225 |         // Try OAuth entry link (e.g. "Log In" button → auth-uat.ep.com)
  226 |         const openedAuth = await openAuthEntry(page, authEntrySelectors);
  227 |         if (openedAuth) {
  228 |           await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => undefined);
  229 |           await page.waitForTimeout(1500);
  230 |           console.log(`CURRENT_URL:${page.url()}`);
  231 |           emailFilled = await fillFirstVisible(page, emailSelectors, runConfig.credentials.email);
  232 |         }
  233 |       }
  234 | 
  235 |       if (emailFilled) {
  236 |         let passwordFilled = await fillFirstVisible(page, passwordSelectors, runConfig.credentials.password);
  237 | 
  238 |         if (!passwordFilled) {
  239 |           const advancedToPassword = await clickFirstVisible(page, submitSelectors);
  240 |           if (advancedToPassword) {
  241 |             await page.waitForLoadState('domcontentloaded', { timeout: 30000 }).catch(() => undefined);
  242 |             await page.waitForTimeout(1000);
  243 |             console.log(`CURRENT_URL:${page.url()}`);
  244 |             passwordFilled = await fillFirstVisible(page, passwordSelectors, runConfig.credentials.password);
  245 |           }
  246 |         }
  247 | 
  248 |         if (passwordFilled) {
  249 |           const submitted = await clickFirstVisible(page, submitSelectors);
  250 |           if (submitted) {
  251 |             await page.waitForLoadState('domcontentloaded', { timeout: 30000 }).catch(() => undefined);
  252 |             await page
  253 |               .waitForURL((url) => !url.hostname.includes('auth-uat.ep.com') && !url.hostname.includes('auth.ep.com'), {
  254 |                 timeout: 30000,
  255 |               })
  256 |               .catch(() => undefined);
  257 |           }
  258 |         } else {
  259 |           console.log('[AUTH] Password field not found after username step — proceeding without authenticated state');
  260 |         }
  261 | 
  262 |         // Wait a moment for auth to complete
  263 |         await page.waitForTimeout(2000);
  264 |         const intermediateText = await page.locator('body').innerText({ timeout: 5000 }).catch(() => '');
  265 |         if (/successfully signed in|manage authentication methods|set(?:ting)? up.+authentication/i.test(intermediateText)) {
  266 |           const continued = await clickFirstVisible(page, [
  267 |             'button:has-text("Continue")',
  268 |             'a:has-text("Continue")',
  269 |             '#btnSignon',
  270 |             'button[type="submit"]',
  271 |             'input[type="submit"]',
  272 |           ]);
  273 |           if (continued) {
  274 |             await page.waitForLoadState('domcontentloaded', { timeout: 30000 }).catch(() => undefined);
  275 |             await page
  276 |               .waitForURL((url) => !url.hostname.includes('auth-uat.ep.com') && !url.hostname.includes('auth.ep.com'), {
  277 |                 timeout: 30000,
  278 |               })
  279 |               .catch(() => undefined);
  280 |             await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => undefined);
  281 |           }
  282 |         }
  283 |         console.log(`CURRENT_URL:${page.url()}`);
  284 |         const postLoginText = await page.locator('body').innerText({ timeout: 5000 }).catch(() => '');
  285 |         if (/invalid credentials|invalid username|invalid password|try again|sign in failed/i.test(postLoginText)) {
  286 |           console.log('[AUTH] ✗ Invalid credentials returned by the identity provider');
  287 |           console.log('CURRENT_ACTION:Authentication failed — invalid credentials');
  288 |         } else {
  289 |           console.log(`CURRENT_ACTION:Login attempted — now at ${page.url()}`);
  290 |         }
  291 |       } else {
  292 |         console.log('[AUTH] Login form not found on this page — proceeding without authentication');
  293 |       }
  294 |     } catch (loginError) {
  295 |       console.log(`[AUTH] Login attempt failed: ${loginError instanceof Error ? loginError.message : String(loginError)}`);
  296 |       // Don't abort — let the agent try to explore anyway
  297 |     }
  298 |   } else {
  299 |     console.log('[AUTH] No credentials configured — exploring without login. Set credentials in Settings to enable authenticated testing.');
  300 |   }
  301 | 
  302 |   // ── Wait for page to stabilise before starting orchestrated exploration ─────
  303 |   // After login (or after the initial page load), React SPAs do further navigations
  304 |   // and re-renders.  Give the page time to settle so the first observation captures
  305 |   // real DOM content rather than an empty skeleton.
  306 |   console.log('CURRENT_ACTION:Waiting for page to stabilise…');
  307 |   await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => undefined);
  308 |   // Extra wait so client-side routing finishes
> 309 |   await page.waitForTimeout(2000);
      |              ^ Error: page.waitForTimeout: Test ended.
  310 |   console.log(`CURRENT_URL:${page.url()}`);
  311 |   console.log(`CURRENT_ACTION:Starting exploration at ${page.url()}`);
  312 | 
  313 |   // ── Resolve active AI provider from env / runConfig ────────────────────────
  314 |   const aiProvider = (runConfig.llmProvider as ReturnType<typeof resolveActiveLlmProvider> | undefined)
  315 |     ?? resolveActiveLlmProvider();
  316 |   const llmApiKey = runConfig.llmApiKey ?? resolveActiveLlmApiKeyForProvider(aiProvider);
  317 |   const llmModel = runConfig.llmModel ?? resolveActiveLlmModel(aiProvider);
  318 | 
  319 |   console.log(`[AI] Provider: ${aiProvider} — model: ${llmModel} — hasKey: ${Boolean(llmApiKey || aiProvider === 'ollama')}`);
  320 | 
  321 |   // ── Bridge all capability flags to the core ExplorationConfig ─────
  322 |   // Core flags that directly map (same name or corrected mapping)
  323 |   const accessibilityEnabled = runConfig.accessibilityAuditEnabled ?? defaultExplorationConfig.accessibilityAuditEnabled;
  324 |   const networkEnabled       = runConfig.networkIntelligenceEnabled ?? defaultExplorationConfig.networkIntelligenceEnabled;
  325 |   const visualEnabled        = runConfig.visualIntelligenceEnabled  ?? defaultExplorationConfig.visualIntelligenceEnabled;
  326 |   const testsEnabled         = runConfig.generateTests              ?? defaultExplorationConfig.generateTests;
  327 |   const recoveryEnabled      = runConfig.recoveryEnabled            ?? defaultExplorationConfig.recoveryEnabled;
  328 |   const learningEnabled      = runConfig.learningEnabled            ?? defaultExplorationConfig.learningEnabled;
  329 | 
  330 |   // Name-corrected mappings (dashboard name → core name)
  331 |   const keyboardEnabled      = runConfig.keyboardNavigationEnabled  ?? defaultExplorationConfig.keyboardNavigationCheckEnabled;
  332 |   const multiViewportEnabled = runConfig.multiViewportEnabled       ?? defaultExplorationConfig.multiViewportVisualMode;
  333 | 
  334 |   // Security smoke: controlled via securitySmokeEnabled flag
  335 |   const securitySmokeEnabled = runConfig.securitySmokeEnabled ?? true;
  336 | 
  337 |   // Screenshot mode: 'every-step' when visual capture is on, else default
  338 |   const screenshotMode = visualEnabled ? 'every-step' as const : 'on-failure' as const;
  339 | 
  340 |   // Build additional goal context from capability flags not in core types
  341 |   const capabilityNotes: string[] = [];
  342 |   if (runConfig.storageAuditEnabled)        capabilityNotes.push('Inspect localStorage, sessionStorage, and cookie security flags (HttpOnly, Secure, SameSite).');
  343 |   if (runConfig.authStateValidationEnabled) capabilityNotes.push('Validate auth tokens, protected route access, and session expiry behaviour.');
  344 |   if (runConfig.performanceMonitoringEnabled) capabilityNotes.push('Capture page load timing (Navigation Timing API) and flag pages taking > 3 seconds.');
  345 |   if (runConfig.brokenLinkDetectionEnabled) capabilityNotes.push('Check every <a href> link on visited pages for 4xx/5xx responses.');
  346 |   if (runConfig.formValidationEnabled)      capabilityNotes.push('Test all forms with empty, invalid, and boundary values; capture validation messages.');
  347 |   if (runConfig.consoleErrorCaptureEnabled) capabilityNotes.push('Capture all console.error, console.warn, and unhandled promise rejections.');
  348 |   if (runConfig.apiContractValidationEnabled) capabilityNotes.push('Monitor XHR/fetch responses and flag unexpected shapes, missing fields, or error codes.');
  349 | 
  350 |   // Append capability notes to goal description
  351 |   const goalText = [
  352 |     runConfig.goal || runConfig.goalDescription || 'Explore the Casting Portal with non-destructive actions.',
  353 |     ...(capabilityNotes.length > 0 ? ['\n\nAdditional capability instructions:', ...capabilityNotes.map((n, i) => `${i + 1}. ${n}`)] : []),
  354 |   ].join('\n');
  355 | 
  356 |   const explorationConfig = {
  357 |     ...defaultExplorationConfig,
  358 |     baseUrl,
  359 |     environmentId: (runConfig.environmentId || defaultExplorationConfig.environmentId) as typeof defaultExplorationConfig.environmentId,
  360 |     personaId: (runConfig.personaId || defaultExplorationConfig.personaId) as typeof defaultExplorationConfig.personaId,
  361 |     maxSteps: runConfig.maxSteps ?? 20,
  362 |     maxDurationMinutes: runConfig.maxDurationMinutes ?? 10,
  363 |     viewport: runConfig.viewportSize || defaultExplorationConfig.viewport,
  364 |     allowedDomains: runConfig.allowedDomains || [new URL(baseUrl).hostname],
  365 |     forbiddenActions: runConfig.forbiddenActions || defaultExplorationConfig.forbiddenActions,
  366 |     stopConditions: (runConfig.stopConditions || defaultExplorationConfig.stopConditions).filter(
  367 |       (condition) => condition !== 'criticalFinding',
  368 |     ),
  369 | 
  370 |     // LLM / reasoning — use the configured provider (provider-agnostic)
  371 |     reasoningEnabled: runConfig.reasoningEnabled ?? (Boolean(llmApiKey) || aiProvider === 'ollama'),
  372 |     llmProvider: (llmApiKey || aiProvider === 'ollama') ? aiProvider : 'mock',
  373 |     llmApiKey,
  374 |     llmModel,
  375 | 
  376 |     // Multi-agent
  377 |     multiAgentEnabled: runConfig.multiAgentEnabled ?? true,
  378 | 
  379 |     // ── All capability flags bridged ────────────────────────────────
  380 |     accessibilityAuditEnabled:      accessibilityEnabled,
  381 |     networkIntelligenceEnabled:     networkEnabled,
  382 |     visualIntelligenceEnabled:      visualEnabled,
  383 |     generateTests:                  testsEnabled,
  384 |     recoveryEnabled,
  385 |     learningEnabled,
  386 |     keyboardNavigationCheckEnabled: keyboardEnabled,
  387 |     multiViewportVisualMode:        multiViewportEnabled,
  388 |     screenshotMode,
  389 | 
  390 |     // Security smoke: only run SecuritySmokeAgent if flag is on
  391 |     // (stored on config so the coordinator can read it)
  392 |     securitySmokeEnabled,
  393 | 
  394 |     reportingOptions: {
  395 |       ...defaultExplorationConfig.reportingOptions,
  396 |       reportDirectory: runConfig.outputDir,
  397 |       includeScreenshots: visualEnabled,
  398 |     },
  399 |     evidenceDirectory: join(runConfig.outputDir, 'evidence'),
  400 |   };
  401 | 
  402 |   const client = new PlaywrightBrowserClient(page);
  403 | 
  404 |   // Filter specialist agents based on capabilities
  405 |   const allAgents = createDefaultSpecialistAgents();
  406 |   const activeAgents = allAgents.filter((agent) => {
  407 |     switch (agent.name) {
  408 |       case 'AccessibilityAgent': return accessibilityEnabled;
  409 |       case 'NetworkAgent':       return networkEnabled;
```