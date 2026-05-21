# Flow degraded on https://uk.staging.epcastingportal.com/my/profiles#

## Overview

| Field | Value |
| --- | --- |
| Severity | **High** |
| Category | Functional |
| Reproducibility | medium |
| URL | https://uk.staging.epcastingportal.com/my/profiles# |
| Session ID | castingportal-uk-staging-artist-live-1779295115077-1779295258612 |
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
| Session started | 2026-05-20T16:40:58.604Z |
| Issue discovered | 2026-05-20T16:40:58.604Z |

## Summary

ExplorerAgent reported flow as passed but NetworkAgent detected hidden API failures. Flow marked as degraded.

## Steps To Reproduce

1. Navigate to https://uk.staging.epcastingportal.com/my/profiles#
2. Complete the user flow
3. Inspect network responses for hidden failures.

## Expected Result

Expected result was not recorded.

## Actual Result

ExplorerAgent reported flow as passed but NetworkAgent detected hidden API failures. Flow marked as degraded.

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/.playwright-artifacts-0/page@dcacc1593b61a75ab92265bb375f5c5a.webm)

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

- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/generated-tests/castingportal-uk-staging-artist-live-1779295115077-01-successful-flow.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/generated-tests/castingportal-uk-staging-artist-live-1779295115077-02-navigation-path.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/generated-tests/castingportal-uk-staging-artist-live-1779295115077-03-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/generated-tests/castingportal-uk-staging-artist-live-1779295115077-04-bug-explorer-https--uk.staging.epcastingportal.com-m.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/generated-tests/castingportal-uk-staging-artist-live-1779295115077-05-bug-console-error-step-001-new-console-error-after-a.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/generated-tests/castingportal-uk-staging-artist-live-1779295115077-06-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/generated-tests/castingportal-uk-staging-artist-live-1779295115077-07-bug-network-failure-polling-loop-https--uk.staging.e.generated.spec.ts (draft, confidence: high)
