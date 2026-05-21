# Console error detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **High** |
| Category | Console Error |
| Reproducibility | medium |
| URL | https://us.staging.epcastingportal.com/my/profiles |
| Session ID | castingportal-dashboard-1779280593937-1779280748159 |
| Step | Unknown |

## Environment & Browser

| Field | Value |
| --- | --- |
| Environment | us-staging |
| Browser | chromium |
| Viewport | [object Object] |
| Persona | us_artist_amy |

## Timestamps

| Event | Time |
| --- | --- |
| Session started | 2026-05-20T12:39:08.159Z |
| Issue discovered | 2026-05-20T12:39:08.159Z |

## Summary

Failed to load resource: net::ERR_FAILED

## Steps To Reproduce

1. Open https://us.staging.epcastingportal.com/my/profiles
2. Check browser console output.

## Expected Result

Expected result was not recorded.

## Actual Result

Failed to load resource: net::ERR_FAILED

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/.playwright-artifacts-0/page@894932876858e34d5a838204e2a0816b.webm)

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

https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0




## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0 |
| Impacted functionality | General user journey continuity |
| Reproduction stability | high |
| Suspected ownership | frontend |

Review https://us.staging.epcastingportal.com/my/profiles with focus on console-error. Reproduce in browser with DOM/state inspection and component ownership mapping.

## Generated Playwright Tests

- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/generated-tests/castingportal-dashboard-1779280593937-01-bug-network-failure-blocked-request-https--us.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/generated-tests/castingportal-dashboard-1779280593937-02-bug-explorer-https--us.staging.epcastingportal.com-m.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/generated-tests/castingportal-dashboard-1779280593937-03-bug-network-failure-unexpected-redirect-https--us.st.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/generated-tests/castingportal-dashboard-1779280593937-04-bug-network-failure-polling-loop-https--us.staging.e.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/generated-tests/castingportal-dashboard-1779280593937-05-bug-flow-failure-step-002-navigation-did-not-change.generated.spec.ts (draft, confidence: high)
