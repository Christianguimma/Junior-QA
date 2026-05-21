# Console error detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **Medium** |
| Category | Console Error |
| Reproducibility | medium |
| URL | https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1%26came_from%3D%252Fmy%252Fdiary |
| Session ID | castingportal-dashboard-1779297848013-1779298022720 |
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
| Session started | 2026-05-20T17:27:02.716Z |
| Issue discovered | 2026-05-20T17:27:02.716Z |

## Summary

Failed to load resource: the server responded with a status of 403 ()

## Steps To Reproduce

1. Open https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1%26came_from%3D%252Fmy%252Fdiary
2. Check browser console output.

## Expected Result

Expected result was not recorded.

## Actual Result

Failed to load resource: the server responded with a status of 403 ()

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297848013/.playwright-artifacts-0/page@1b07eab649818ec1cb09a7ca78c2d839.webm)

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

https://auth-uat.ep.com/as/tailwindcss:0




## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | https://auth-uat.ep.com/as/tailwindcss:0 |
| Impacted functionality | General user journey continuity |
| Reproduction stability | medium |
| Suspected ownership | frontend |

Review https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1%26came_from%3D%252Fmy%252Fdiary with focus on console-error. Reproduce in browser with DOM/state inspection and component ownership mapping.

## Generated Playwright Tests

- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297848013/generated-tests/castingportal-dashboard-1779297848013-01-bug-network-failure-performance-degradation-https--a.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297848013/generated-tests/castingportal-dashboard-1779297848013-02-bug-network-failure-blocked-request-https--auth-uat..generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297848013/generated-tests/castingportal-dashboard-1779297848013-03-bug-explorer-https--auth-uat.ep.com-as-authorize-cli.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297848013/generated-tests/castingportal-dashboard-1779297848013-04-bug-console-error-step-001-new-console-error-after-a.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297848013/generated-tests/castingportal-dashboard-1779297848013-05-bug-network-failure-auth-session-issue-https--auth-u.generated.spec.ts (draft, confidence: high)
