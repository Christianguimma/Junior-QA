# Casting Portal AI Agent Explainer

Generated: 20 May 2026

## Purpose

The `ai_agent` project is an automated exploratory testing system for the Casting Portal Playwright framework. It uses browser automation, specialist testing agents, safety rules, session memory, and optional LLM reasoning to explore the application, identify risks, produce bug reports, and generate Playwright test drafts.

It is designed to run beside the existing Casting Portal regression suite without changing the main framework tests, page objects, or root Playwright configuration.

## What The Agent Does

The agent starts from a testing goal, opens a browser, observes the current page, chooses a safe next action, executes it, records what happened, and repeats until it reaches a step limit, time limit, stop condition, or blocked flow.

During a run it can:

- Explore login and navigation flows using non-destructive actions.
- Detect functional, accessibility, visual, console, network, and security-smoke issues.
- Capture observations, screenshots, video, session memory, and bug markdown files.
- Coordinate multiple specialist agents over the same browser session.
- Generate Playwright tests from verified interactions.
- Display session health, findings, coverage, and generated tests in the dashboard.

## Main Runtime Flow

1. A run is started from an npm script, dashboard action, or CI job.
2. `scripts/run-exploration.mjs` loads environment variables from the Casting Portal root and the `ai_agent` folder.
3. The script resolves the target URL from `EXPLORATORY_BASE_URL`, `AI_BASE_URL`, territory/environment variables, or the TodoMVC fallback.
4. A run config is written to the session output directory.
5. Playwright executes the live exploration harness.
6. The orchestrator observes the page, updates memory, runs heuristics and specialist agents, plans the next action, applies safety policy, executes the action, validates the result, and records evidence.
7. Reporters write session markdown, bug files, generated tests, and `session-memory.json`.
8. The dashboard reads those artifacts and presents them as a test intelligence UI.

## Architecture At A Glance

```text
CLI / Dashboard / CI
        |
        v
Playwright Harness
        |
        v
ExploratoryOrchestrator
        |
        +--> Planner: risk-based or reasoning-assisted next action
        +--> Executor: direct Playwright or Playwright MCP
        +--> Observer: DOM, text, network, console, screenshots
        +--> Memory: visited areas, loops, duplicates, coverage, notes
        +--> Specialist Agents: accessibility, network, visual, security, report, test generator
        +--> Recovery: blocked-flow detection and self-healing strategies
        +--> Reporting: markdown session reports, bug files, generated tests
        |
        v
Dashboard / Reports / Playwright Specs
```

## Key Folders

| Path | Purpose |
| --- | --- |
| `src/orchestrator/` | Owns the exploration loop and session lifecycle. |
| `src/planner/` | Chooses the next action using risk-based or reasoning-assisted planning. |
| `src/executor/` | Executes browser actions through Playwright or MCP. |
| `src/observer/` | Captures page state, DOM, text, console, network, and screenshots. |
| `src/roles/` | Specialist agents for explorer, accessibility, network, visual, security, report, and test generation work. |
| `src/memory/` | Tracks session memory, duplicate detection, coverage, loops, and stop conditions. |
| `src/recovery/` | Detects blocked flows and applies recovery strategies. |
| `src/test-generator/` | Converts verified interactions into Playwright test source. |
| `src/reporting/` | Writes markdown reports and bug artifacts. |
| `apps/dashboard/` | Next.js dashboard for viewing runs, findings, coverage, generated tests, and pipeline state. |
| `.github/agents/` | GitHub/Copilot-style agent definitions for generating and healing Playwright tests. |
| `config/mcp.json.example` | Example MCP client configuration for Playwright MCP. |

## AI Agents In This Project

An AI agent is a role with instructions, tools, and decision rules. In this repository there are two complementary agent styles.

### Runtime Exploration Agents

These live in `src/roles/` and run as part of the exploration engine:

| Agent | Responsibility |
| --- | --- |
| Explorer agent | Looks for useful next areas to inspect and broad functional risks. |
| Accessibility agent | Reviews accessibility signals, keyboard behavior, and axe-style findings. |
| Network agent | Watches requests, failures, status codes, and suspicious backend behavior. |
| Visual agent | Uses screenshots and visual comparison signals to detect layout or rendering issues. |
| Security smoke agent | Looks for basic unsafe behavior without performing destructive or invasive testing. |
| Report agent | Helps normalize observations into findings and report-ready summaries. |
| Test generator agent | Maps stable interactions into Playwright test drafts. |

These agents do not replace the orchestrator. The orchestrator owns the run loop, while specialists contribute focused analysis.

### GitHub Agent Definitions

The files under `.github/agents/` describe tool-enabled coding agents for test maintenance:

- `playwright-test-generator.agent.md` creates robust Playwright tests from a test plan. It uses browser tools to execute each step, reads the generator log, then writes one test file with comments matching the plan steps.
- `playwright-test-healer.agent.md` debugs failing Playwright tests. It runs tests, opens debug context, inspects selectors, network, console, and snapshots, edits the test, and reruns until the test passes or is marked with `test.fixme()` when the app behavior appears genuinely blocked.

These are useful for authoring and repairing tests, while the runtime exploration engine is useful for discovering what should be tested.

## What MCP Means Here

MCP stands for Model Context Protocol. It is a standard way for an AI client to call external tools. In this project, MCP is mainly used to expose browser actions through Playwright.

The example config is:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"],
      "env": {}
    }
  }
}
```

This means an MCP-compatible client can start a Playwright MCP server and call browser tools such as navigate, click, fill, snapshot, evaluate, and screenshot.

The project also has `src/executor/mcpExecutor.ts`, which adapts high-level planned actions into MCP client calls. For example:

- `navigate` becomes `client.navigate(url)`.
- `click` becomes `client.click(target)`.
- `fill` becomes `client.fill(target, value)`.
- `search` fills a field and presses Enter if no dedicated search tool exists.
- `screenshot` captures evidence for reports.

MCP is useful because the agent can reason in terms of testing intentions while the MCP server owns the browser operation details.

## Safety Model

The system is built for controlled exploratory testing, especially against staging or production-like environments.

Safety controls include:

- Allowed domains so the browser cannot wander into unrelated sites.
- Forbidden actions for destructive flows such as checkout, payment, deletion, or risky admin operations.
- Personas such as anonymous visitor or production accountant to shape what actions are appropriate.
- Environment rules that make the agent more cautious on production-like targets.
- Step limits and duration limits so runs stop predictably.
- Stop conditions, loop detection, and blocked-flow recovery.

For Casting Portal runs, allowed domains can be derived from the selected base URL or supplied explicitly:

```bash
EXPLORATORY_ALLOWED_DOMAINS="atmecs.us.staging.epcastingportal.com,auth-uat.ep.com" npm run ai:workflow
```

## Running It In This Repo

From the Casting Portal root:

```bash
npm run ai:workflow
npm run ai:workflow:headed
npm run ai:ui
npm run ai:test
```

From inside `ai_agent`, the equivalent project scripts include:

```bash
npm run explore
npm run explore:headed
npm run explore:distributed:ci
npm run dashboard:dev
npm run test:unit
npm test
```

Useful run controls:

```bash
TERRITORY=UK npm run ai:workflow
RUN_ENV=PROD TERRITORY=US npm run ai:workflow
EXPLORATORY_GOAL="Explore login and non-destructive dashboard navigation" npm run ai:workflow:headed
EXPLORATORY_MAX_STEPS=12 npm run ai:workflow
```

## Outputs

A run typically writes artifacts under:

```text
ai_agent/reports/exploratory/runs/<session-id>/
```

Important files include:

| Artifact | Purpose |
| --- | --- |
| `run-config.json` | The resolved config used for the session. |
| `session-memory.json` | Session status, notes, current URL, findings count, and generated test references. |
| Markdown report files | Human-readable exploration summary. |
| Bug markdown files | Reproducible issue reports with evidence and severity. |
| Generated Playwright spec files | Draft tests produced from verified interactions. |
| Screenshots/video | Visual evidence for debugging and review. |

The dashboard reads these outputs and turns them into views for sessions, findings, generated tests, coverage, worker activity, and pipeline state.

## How Test Generation Works

The exploration engine records interactions and observations. The test generator maps those interactions to Playwright code, preferring stable selectors and readable assertions where possible.

The separate GitHub `playwright-test-generator` agent is more plan-driven:

1. It receives a test suite, test name, target file, seed file, and test body.
2. It sets up the page with `generator_setup_page`.
3. It manually executes each step using Playwright MCP tools.
4. It reads the generator log.
5. It writes a single Playwright test file with a matching `describe`, test title, seed comment, and step comments.

This gives the team two paths:

- Exploratory discovery first, then generate tests from real observed flows.
- Test-plan execution first, then generate tests from specified requirements.

## How Test Healing Works

The `playwright-test-healer` agent is designed for failing Playwright tests.

Its workflow is:

1. Run the tests to identify failures.
2. Debug each failing test.
3. Inspect page snapshot, console messages, network requests, generated locators, and error context.
4. Identify whether the issue is selector drift, timing, data dependency, assertion mismatch, or changed app behavior.
5. Edit the test with a maintainable fix.
6. Rerun the test.
7. Repeat until it passes.

If the test appears correct but the app is blocked or broken, it can mark the test with `test.fixme()` and add a comment explaining the observed behavior.

## Optional LLM Reasoning

The agent can run without live LLM access using mock reasoning. When an API key is configured, reasoning can help:

- Re-rank risky or high-value areas.
- Explain likely root causes for findings.
- Maintain hypotheses across steps.
- Suggest investigation notes and ownership hints.
- Replan after blocked flows.

The default README mentions Gemini support through `GEMINI_API_KEY`, with OpenAI and Anthropic provider support represented in the codebase.

## Dashboard

The dashboard in `apps/dashboard` is a Next.js app. It reads report directories and exposes:

- Overview and session status.
- Findings and severity.
- Generated tests.
- Coverage maps.
- Pipeline health and retry actions.
- Worker activity and live streams.
- Bug report views.

Run it with:

```bash
npm run dashboard:dev
```

The default local dashboard URL is:

```text
http://localhost:3100
```

## Mental Model

Think of the system as a supervised testing loop:

```text
Goal -> Observe -> Think -> Check safety -> Act -> Validate -> Remember -> Report -> Repeat
```

Playwright controls the browser. MCP exposes browser control to AI-capable clients. The orchestrator keeps the loop disciplined. Specialist agents inspect the page from different testing angles. Memory prevents repetition. Reporters make the work reviewable. The dashboard turns the raw artifacts into an operational view.

## Practical Recommendations

- Start with staging and short runs, for example 8 to 12 steps.
- Always set allowed domains for real Casting Portal environments.
- Use headed mode when validating a new goal because it is easier to see what the agent is doing.
- Keep goals narrow, such as "Explore login and non-destructive dashboard navigation".
- Review generated tests before merging because exploratory flows can include environment-specific data.
- Use the healer agent for maintenance of existing Playwright tests after application UI changes.
- Use the dashboard as the main review surface for sessions and findings.

## Quick Reference

| Need | Command or File |
| --- | --- |
| Run exploration | `npm run ai:workflow` |
| Run headed exploration | `npm run ai:workflow:headed` |
| Open dashboard | `npm run ai:ui` |
| Run agent tests | `npm run ai:test` |
| MCP config example | `ai_agent/config/mcp.json.example` |
| Architecture docs | `ai_agent/docs/architecture.md` |
| Test generator agent | `ai_agent/.github/agents/playwright-test-generator.agent.md` |
| Test healer agent | `ai_agent/.github/agents/playwright-test-healer.agent.md` |
| Main runtime script | `ai_agent/scripts/run-exploration.mjs` |
