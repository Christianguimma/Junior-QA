# Flow degraded on https://uk.staging.epcastingportal.com/login?came_from=%2Fmy%2Fdiary

## Overview

| Field | Value |
| --- | --- |
| Severity | **High** |
| Category | Functional |
| Reproducibility | medium |
| URL | https://uk.staging.epcastingportal.com/login?came_from=%2Fmy%2Fdiary |
| Session ID | castingportal-dashboard-1779297858875-1779298024941 |
| Step | Unknown |

## Environment & Browser

| Field | Value |
| --- | --- |
| Environment | uk-staging |
| Browser | chromium |
| Viewport | [object Object] |
| Persona | uk_artist_matthew |

## Timestamps

| Event | Time |
| --- | --- |
| Session started | 2026-05-20T17:27:04.941Z |
| Issue discovered | 2026-05-20T17:27:04.941Z |

## Summary

ExplorerAgent reported flow as passed but NetworkAgent detected hidden API failures. Flow marked as degraded.

## Steps To Reproduce

1. Navigate to https://uk.staging.epcastingportal.com/login?came_from=%2Fmy%2Fdiary
2. Complete the user flow
3. Inspect network responses for hidden failures.

## Expected Result

Expected result was not recorded.

## Actual Result

ExplorerAgent reported flow as passed but NetworkAgent detected hidden API failures. Flow marked as degraded.

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297858875/.playwright-artifacts-0/page@d9718f0d1a97293c92d2bfe1cf7711ba.webm)

> Video captures the entire session from start to the point where this issue was discovered.

## Screenshots

- None captured.

## Evidence

- None captured.

## Console Logs

- None captured.

## Failed Network Requests

- None captured.

## Suspected Cause

Not yet isolated.





## Generated Playwright Tests

- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297858875/generated-tests/castingportal-dashboard-1779297858875-01-bug-network-failure-performance-degradation-https--u.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297858875/generated-tests/castingportal-dashboard-1779297858875-02-bug-network-failure-performance-degradation-https--a.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297858875/generated-tests/castingportal-dashboard-1779297858875-03-bug-network-failure-blocked-request-https--auth-uat..generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297858875/generated-tests/castingportal-dashboard-1779297858875-04-bug-explorer-https--auth-uat.ep.com-as-authorize-cli.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297858875/generated-tests/castingportal-dashboard-1779297858875-05-bug-console-error-step-001-new-console-error-after-a.generated.spec.ts (draft, confidence: high)
