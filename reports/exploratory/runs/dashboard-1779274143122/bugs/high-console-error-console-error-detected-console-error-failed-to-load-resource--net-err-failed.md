# Console error detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **High** |
| Category | Console Error |
| Reproducibility | medium |
| URL | https://uk.staging.epcastingportal.com/my/profiles |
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

Failed to load resource: net::ERR_FAILED

## Steps To Reproduce

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Check browser console output.

## Expected Result

Expected result was not recorded.

## Actual Result

Failed to load resource: net::ERR_FAILED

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

https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css:0




## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css:0 |
| Impacted functionality | General user journey continuity |
| Reproduction stability | high |
| Suspected ownership | frontend |

Review https://uk.staging.epcastingportal.com/my/profiles with focus on console-error. Reproduce in browser with DOM/state inspection and component ownership mapping.

## Generated Playwright Tests

- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-01-successful-flow.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-02-navigation-path.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-03-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-04-bug-explorer-https--uk.staging.epcastingportal.com-m.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-05-bug-console-error-step-001-new-console-error-after-a.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-06-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-07-bug-network-failure-polling-loop-https--uk.staging.e.generated.spec.ts (draft, confidence: high)
