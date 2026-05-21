# Flow degraded on https://uk.staging.epcastingportal.com/my/profiles#

## Overview

| Field | Value |
| --- | --- |
| Severity | **High** |
| Category | Functional |
| Reproducibility | medium |
| URL | https://uk.staging.epcastingportal.com/my/profiles# |
| Session ID | castingportal-dashboard-1779274143122-1779274310164 |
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
| Session started | 2026-05-20T10:51:50.164Z |
| Issue discovered | 2026-05-20T10:51:50.164Z |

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

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/.playwright-artifacts-0/page@ff2fed1dc994fce524eed2424bd96bb8.webm)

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

- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-01-successful-flow.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-02-navigation-path.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-03-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-04-bug-explorer-https--uk.staging.epcastingportal.com-m.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-05-bug-console-error-step-001-new-console-error-after-a.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-06-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-07-bug-network-failure-polling-loop-https--uk.staging.e.generated.spec.ts (draft, confidence: high)
