# Console error detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **High** |
| Category | Console Error |
| Reproducibility | medium |
| URL | https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fcan-uat-maple.ca.uat.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D47 |
| Session ID | castingportal-castingportal-1779285355417-1779285364080 |
| Step | Unknown |

## Environment & Browser

| Field | Value |
| --- | --- |
| Environment | staging |
| Browser | chromium |
| Viewport | [object Object] |
| Persona | anonymous-visitor |

## Timestamps

| Event | Time |
| --- | --- |
| Session started | 2026-05-20T13:56:04.080Z |
| Issue discovered | 2026-05-20T13:56:04.080Z |

## Summary

Access to XMLHttpRequest at 'https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2' from origin 'https://auth-uat.ep.com' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.

## Steps To Reproduce

1. Open https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fcan-uat-maple.ca.uat.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D47
2. Check browser console output.

## Expected Result

Expected result was not recorded.

## Actual Result

Access to XMLHttpRequest at 'https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2' from origin 'https://auth-uat.ep.com' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285355417/.playwright-artifacts-0/page@9a6c8adc3199b7cd64982680ee8ac62c.webm)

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

https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fcan-uat-maple.ca.uat.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D47:0




## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fcan-uat-maple.ca.uat.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D47:0 |
| Impacted functionality | General user journey continuity |
| Reproduction stability | high |
| Suspected ownership | frontend |

Review https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fcan-uat-maple.ca.uat.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D47 with focus on console-error. Reproduce in browser with DOM/state inspection and component ownership mapping.

## Generated Playwright Tests

- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285355417/generated-tests/castingportal-castingportal-1779285355417-01-bug-network-failure-performance-degradation-https--a.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285355417/generated-tests/castingportal-castingportal-1779285355417-02-bug-network-failure-blocked-request-https--auth-uat..generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285355417/generated-tests/castingportal-castingportal-1779285355417-03-bug-explorer-https--auth-uat.ep.com-as-authorize-cli.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285355417/generated-tests/castingportal-castingportal-1779285355417-04-bug-console-error-step-001-new-console-error-after-a.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285355417/generated-tests/castingportal-castingportal-1779285355417-05-bug-network-failure-auth-session-issue-https--auth-u.generated.spec.ts (draft, confidence: high)
