# Repeated polling loop detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **Medium** |
| Category | Network Error |
| Reproducibility | high |
| URL | https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fcan-uat-maple.ca.uat.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D47 |
| Session ID | castingportal-castingportal-1779285466299-1779285473011 |
| Step | #2 |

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
| Session started | 2026-05-20T13:57:53.011Z |
| Issue discovered | 2026-05-20T13:58:03.465Z |

## Summary

Repeated requests detected for GET:https://fonts.googleapis.com/css2.

## Steps To Reproduce

1. Open https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fcan-uat-maple.ca.uat.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D47
2. Reproduce the user interaction that triggered the request.
3. Observe GET https://fonts.googleapis.com/css2?family=Mulish:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400;1,500;1,600;1,700&display=swap.

## Expected Result

API and network requests complete successfully within acceptable latency.

## Actual Result

Repeated requests detected for GET:https://fonts.googleapis.com/css2.

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285466299/.playwright-artifacts-0/page@88dc9f0bdf8b8bd4f6410e9aedcca114.webm)

> Video captures the entire session from start to the point where this issue was discovered.

## Screenshots

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285466299/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
  ![Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285466299/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285466299/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
  ![Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285466299/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285466299/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
  ![After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285466299/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)

## Evidence

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285466299/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png) `screenshot`
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285466299/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png) `screenshot`
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285466299/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png) `screenshot`

## Console Logs

- `DEBUG` apiRoot=https://auth-uat.ep.com was provided  
  *at https://assets.pingone.com/davinci/latest/davinci.js:5*  
  *2026-05-20T13:57:56.327Z*
- `DEBUG` Set daVinciBaseUrl=https://auth-uat.ep.com/davinci  
  *at https://assets.pingone.com/davinci/latest/davinci.js:5*  
  *2026-05-20T13:57:56.327Z*
- `DEBUG` Fetching apiPath=https://auth-uat.ep.com/davinci/policy/77b0448beb2db00fecd830eb9dc3a3df/start  
  *at https://assets.pingone.com/davinci/latest/davinci.js:5*  
  *2026-05-20T13:57:56.327Z*
- `INFO` [LaunchDarkly] LaunchDarkly client initialized  
  *at https://assets.pingone.com/davinci/latest/davinci.js:5*  
  *2026-05-20T13:57:56.412Z*
- `INFO` [LaunchDarkly] Opening stream connection to https://clientstream.launchdarkly.com/eval/5e73beba6edcf0076d131eb2/eyJrZXkiOiI4YjUxMjU3OC04ZWM5LTQxYTEtYjEwOS01NWQwZDBkZjg5MGQifQ  
  *at https://assets.pingone.com/davinci/latest/davinci.js:5*  
  *2026-05-20T13:57:56.412Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tw-animate-css:0*  
  *2026-05-20T13:57:57.771Z*
- `WARNING` WARNING: Too many active WebGL contexts. Oldest context will be lost.  
  *at https://apps.pingone.com/signals/web-sdk/latest/signals-sdk.js:14*  
  *2026-05-20T13:57:58.470Z*
- `WARNING` WARNING: Too many active WebGL contexts. Oldest context will be lost.  
  *at https://apps.pingone.com/signals/web-sdk/latest/signals-sdk.js:14*  
  *2026-05-20T13:57:58.477Z*
- `WARNING` WARNING: Too many active WebGL contexts. Oldest context will be lost.  
  *at https://apps.pingone.com/signals/web-sdk/latest/signals-sdk.js:14*  
  *2026-05-20T13:57:58.481Z*
- `WARNING` WARNING: Too many active WebGL contexts. Oldest context will be lost.  
  *at https://apps.pingone.com/signals/web-sdk/latest/signals-sdk.js:14*  
  *2026-05-20T13:57:58.485Z*
- `ERROR` Access to XMLHttpRequest at 'https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2' from origin 'https://auth-uat.ep.com' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.  
  *at https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fcan-uat-maple.ca.uat.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D47:0*  
  *2026-05-20T13:57:59.569Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T13:57:59.569Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2:0*  
  *2026-05-20T13:57:59.570Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tw-animate-css:0*  
  *2026-05-20T13:57:59.770Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tailwindcss:0*  
  *2026-05-20T13:57:59.880Z*
- `ERROR` Access to XMLHttpRequest at 'https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2' from origin 'https://auth-uat.ep.com' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.  
  *at https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fcan-uat-maple.ca.uat.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D47:0*  
  *2026-05-20T13:58:01.611Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T13:58:01.611Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2:0*  
  *2026-05-20T13:58:01.611Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tailwindcss:0*  
  *2026-05-20T13:58:01.769Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tw-animate-css:0*  
  *2026-05-20T13:58:01.786Z*

## Failed Network Requests

- `GET` https://auth-uat.ep.com/as/tailwindcss → **403** — 292ms
- `GET` https://auth-uat.ep.com/as/tw-animate-css → **403** — 292ms
- `GET` https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 → net::ERR_FAILED
- `GET` https://auth-uat.ep.com/as/tailwindcss → **403** — 313ms
- `GET` https://auth-uat.ep.com/as/tw-animate-css → **403** — 204ms
- `GET` https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 → net::ERR_FAILED
- `GET` https://auth-uat.ep.com/as/tailwindcss → **403** — 159ms
- `GET` https://auth-uat.ep.com/as/tw-animate-css → **403** — 175ms

## All Network Activity (Step Context)

| Method | URL | Status |
| --- | --- | --- |
| GET | https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fcan-uat-maple.ca.uat.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D47 | 200 (594ms) |
| GET | https://auth-uat.ep.com/davinci/flows/a2559e94e80280a49ab4e090bab25f7d/css | 200 (251ms) |
| GET | https://assets.pingone.com/ux/end-user-nano/0.1.0-alpha.1/end-user-nano.css | 200 (85ms) |
| GET | https://assets.pingone.com/ux/astro-nano/0.1.0-alpha.7/icons.css | 200 (80ms) |
| GET | https://images.adc.ep.com/pingcloudsso/ping_global.css | 200 (51ms) |
| GET | https://images.adc.ep.com/pingcloudsso/end-user-nano.css | 200 (45ms) |
| GET | https://assets.pingone.com/davinci/latest/jquery.min.js | 200 (82ms) |
| GET | https://assets.pingone.com/davinci/latest/davinci.js | 200 (212ms) |
| GET | https://images.adc.ep.com/pingcloudsso/ping_login.js | 200 (50ms) |
| GET | https://fonts.googleapis.com/css2?family=Mulish:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400;1,500;1,600;1,700&display=swap | 200 (65ms) |
| POST | https://auth-uat.ep.com/davinci/policy/77b0448beb2db00fecd830eb9dc3a3df/start | 200 (1112ms) |
| GET | https://auth-uat.ep.com/.well-known/ping-endpoints.json | 200 (20ms) |
| GET | https://www.ep.com/favicon-32x32.png?v=355786dfdd3ccafbba13e0b014d466b0 | 200 (122ms) |
| GET | https://app.launchdarkly.com/sdk/goals/5e73beba6edcf0076d131eb2 | 200 (51ms) |
| POST | https://events.launchdarkly.com/events/diagnostic/5e73beba6edcf0076d131eb2 | 202 (382ms) |
| GET | https://app.launchdarkly.com/sdk/evalx/5e73beba6edcf0076d131eb2/contexts/eyJrZXkiOiI4YjUxMjU3OC04ZWM5LTQxYTEtYjEwOS01NWQwZDBkZjg5MGQifQ | 200 (52ms) |
| GET | https://clientstream.launchdarkly.com/eval/5e73beba6edcf0076d131eb2/eyJrZXkiOiI4YjUxMjU3OC04ZWM5LTQxYTEtYjEwOS01NWQwZDBkZjg5MGQifQ | 200 (88ms) |
| GET | https://auth-uat.ep.com/as/tailwindcss | 403 (292ms) |
| GET | https://auth-uat.ep.com/as/tw-animate-css | 403 (292ms) |
| GET | https://apps.pingone.com/signals/web-sdk/latest/signals-sdk.js | 200 (78ms) |

## Suspected Cause

Client polling interval may be too aggressive.

## Network Details

| Field | Value |
| --- | --- |
| Classification | polling-loop |
| Request | `GET https://fonts.googleapis.com/css2?family=Mulish:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400;1,500;1,600;1,700&display=swap` |
| Response time | 65ms |

### Recommendation

Reduce polling frequency or use push updates.



## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | A network request failed or returned an unexpected response during exploration. |
| Impacted functionality | Data retrieval or mutation through API calls |
| Reproduction stability | high |
| Suspected ownership | backend |

Review https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fcan-uat-maple.ca.uat.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D47 with focus on network-error. Capture failing request/response payloads and correlate with server logs. Suggested fix direction: Reduce polling frequency or use push updates.

## Generated Playwright Tests

- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285466299/generated-tests/castingportal-castingportal-1779285466299-01-bug-network-failure-performance-degradation-https--a.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285466299/generated-tests/castingportal-castingportal-1779285466299-02-bug-network-failure-blocked-request-https--auth-uat..generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285466299/generated-tests/castingportal-castingportal-1779285466299-03-bug-explorer-https--auth-uat.ep.com-as-authorize-cli.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285466299/generated-tests/castingportal-castingportal-1779285466299-04-bug-console-error-step-001-new-console-error-after-a.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779285466299/generated-tests/castingportal-castingportal-1779285466299-05-bug-network-failure-auth-session-issue-https--auth-u.generated.spec.ts (draft, confidence: high)
