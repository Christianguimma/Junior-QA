# Authentication or session issue detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **Medium** |
| Category | Network Error |
| Reproducibility | high |
| URL | https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1%26came_from%3D%252Fmy%252Fdiary |
| Session ID | castingportal-dashboard-1779297864159-1779298025054 |
| Step | #2 |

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
| Session started | 2026-05-20T17:27:05.054Z |
| Issue discovered | 2026-05-20T17:27:59.312Z |

## Summary

GET https://auth-uat.ep.com/as/tailwindcss (status 403, 2451ms).

## Steps To Reproduce

1. Open https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1%26came_from%3D%252Fmy%252Fdiary
2. Reproduce the user interaction that triggered the request.
3. Observe GET https://auth-uat.ep.com/as/tailwindcss.

## Expected Result

API and network requests complete successfully within acceptable latency.

## Actual Result

GET https://auth-uat.ep.com/as/tailwindcss (status 403, 2451ms).

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297864159/.playwright-artifacts-0/page@e86dd4f7081a7441bb3b2fa57714aa07.webm)

> Video captures the entire session from start to the point where this issue was discovered.

## Screenshots

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297864159/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
  ![Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297864159/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297864159/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
  ![Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297864159/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297864159/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
  ![After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297864159/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)

## Evidence

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297864159/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png) `screenshot`
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297864159/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png) `screenshot`
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297864159/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png) `screenshot`

## Console Logs

- `DEBUG` apiRoot=https://auth-uat.ep.com was provided  
  *at https://assets.pingone.com/davinci/latest/davinci.js:5*  
  *2026-05-20T17:27:34.263Z*
- `DEBUG` Set daVinciBaseUrl=https://auth-uat.ep.com/davinci  
  *at https://assets.pingone.com/davinci/latest/davinci.js:5*  
  *2026-05-20T17:27:34.270Z*
- `DEBUG` Fetching apiPath=https://auth-uat.ep.com/davinci/policy/77b0448beb2db00fecd830eb9dc3a3df/start  
  *at https://assets.pingone.com/davinci/latest/davinci.js:5*  
  *2026-05-20T17:27:34.274Z*
- `INFO` [LaunchDarkly] LaunchDarkly client initialized  
  *at https://assets.pingone.com/davinci/latest/davinci.js:5*  
  *2026-05-20T17:27:34.828Z*
- `INFO` [LaunchDarkly] Opening stream connection to https://clientstream.launchdarkly.com/eval/5e73beba6edcf0076d131eb2/eyJrZXkiOiI4YjUxMjU3OC04ZWM5LTQxYTEtYjEwOS01NWQwZDBkZjg5MGQifQ  
  *at https://assets.pingone.com/davinci/latest/davinci.js:5*  
  *2026-05-20T17:27:34.832Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tailwindcss:0*  
  *2026-05-20T17:27:38.123Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tw-animate-css:0*  
  *2026-05-20T17:27:47.028Z*
- `WARNING` WARNING: Too many active WebGL contexts. Oldest context will be lost.  
  *at https://apps.pingone.com/signals/web-sdk/latest/signals-sdk.js:14*  
  *2026-05-20T17:27:48.455Z*
- `WARNING` WARNING: Too many active WebGL contexts. Oldest context will be lost.  
  *at https://apps.pingone.com/signals/web-sdk/latest/signals-sdk.js:14*  
  *2026-05-20T17:27:48.480Z*
- `WARNING` WARNING: Too many active WebGL contexts. Oldest context will be lost.  
  *at https://apps.pingone.com/signals/web-sdk/latest/signals-sdk.js:14*  
  *2026-05-20T17:27:48.519Z*
- `WARNING` [.WebGL-0x1040050c000]GL Driver Message (OpenGL, Performance, GL_CLOSE_PATH_NV, High): GPU stall due to ReadPixels (this message will no longer repeat)  
  *at https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1%26came_from%3D%252Fmy%252Fdiary:0*  
  *2026-05-20T17:27:48.618Z*
- `WARNING` WARNING: Too many active WebGL contexts. Oldest context will be lost.  
  *at https://apps.pingone.com/signals/web-sdk/latest/signals-sdk.js:5*  
  *2026-05-20T17:27:48.875Z*
- `ERROR` Access to XMLHttpRequest at 'https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2' from origin 'https://auth-uat.ep.com' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.  
  *at https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1%26came_from%3D%252Fmy%252Fdiary:0*  
  *2026-05-20T17:27:51.088Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T17:27:51.103Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2:0*  
  *2026-05-20T17:27:51.109Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tw-animate-css:0*  
  *2026-05-20T17:27:53.532Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tailwindcss:0*  
  *2026-05-20T17:27:53.538Z*
- `ERROR` Access to XMLHttpRequest at 'https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2' from origin 'https://auth-uat.ep.com' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.  
  *at https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1%26came_from%3D%252Fmy%252Fdiary:0*  
  *2026-05-20T17:27:56.442Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T17:27:56.442Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2:0*  
  *2026-05-20T17:27:56.442Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tailwindcss:0*  
  *2026-05-20T17:27:56.875Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tw-animate-css:0*  
  *2026-05-20T17:27:56.878Z*

## Failed Network Requests

- `GET` https://auth-uat.ep.com/as/tailwindcss → **403** — 88ms
- `GET` https://auth-uat.ep.com/as/tw-animate-css → **403** — 8994ms
- `GET` https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 → net::ERR_FAILED
- `GET` https://auth-uat.ep.com/as/tailwindcss → **403** — 2451ms
- `GET` https://auth-uat.ep.com/as/tw-animate-css → **403** — 2444ms
- `GET` https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 → net::ERR_FAILED
- `GET` https://auth-uat.ep.com/as/tailwindcss → **403** — 500ms
- `GET` https://auth-uat.ep.com/as/tw-animate-css → **403** — 508ms

## All Network Activity (Step Context)

| Method | URL | Status |
| --- | --- | --- |
| GET | https://www.google-analytics.com/analytics.js | 200 (450ms) |
| GET | https://js.sentry-cdn.com/e3467ef5969f43819a562b48df716530.min.js | 200 (499ms) |
| GET | https://css.epcastingportal.com/1.0.14/index.css | 200 (389ms) |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/theme/pop/main.css | 200 (414ms) |
| GET | https://css.epcastingportal.com/basscss/basscss.min.css | 200 (414ms) |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/theme/entertainment-partners/styleGuideOverrides.css | 200 (411ms) |
| GET | https://css.epcastingportal.com/fonts/Roboto/index.css | 200 (481ms) |
| GET | https://css.epcastingportal.com/fonts/Mulish/index.css | 200 (480ms) |
| GET | https://css.epcastingportal.com/MaterialIcons/MaterialIcons.css | 200 (480ms) |
| GET | https://css.epcastingportal.com/font-awesome/v5.6.3/all.css | 200 (468ms) |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/main.css | 200 (465ms) |
| GET | https://static.uk.staging.epcastingportal.com/uk/pop/images/logo.png | 200 (315ms) |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/main.js | 200 (844ms) |
| GET | https://css.epcastingportal.com/fonts/Mulish/1Ptvg83HX_SGhgqk3wotYKNnBQ.woff2 | 200 |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/views_login_index_js.js | 200 (863ms) |
| GET | https://css.epcastingportal.com/1.0.14/e5b3d04c.woff2 | 200 (265ms) |
| GET | https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1%26came_from%3D%252Fmy%252Fdiary | 200 (1098ms) |
| GET | https://auth-uat.ep.com/davinci/flows/a2559e94e80280a49ab4e090bab25f7d/css | 200 (751ms) |
| GET | https://assets.pingone.com/ux/end-user-nano/0.1.0-alpha.1/end-user-nano.css | 200 (72ms) |
| GET | https://assets.pingone.com/ux/astro-nano/0.1.0-alpha.7/icons.css | 200 (1ms) |

## Suspected Cause

{"message":"Missing Authentication Token"}

## Network Details

| Field | Value |
| --- | --- |
| Classification | auth-session-issue |
| Request | `GET https://auth-uat.ep.com/as/tailwindcss` |
| Response time | 2451ms |

### Recommendation

Confirm credentials, session cookies, and token refresh behavior.



## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | A network request failed or returned an unexpected response during exploration. |
| Impacted functionality | Data retrieval or mutation through API calls |
| Reproduction stability | high |
| Suspected ownership | backend |

Review https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1%26came_from%3D%252Fmy%252Fdiary with focus on network-error. Capture failing request/response payloads and correlate with server logs. Suggested fix direction: Confirm credentials, session cookies, and token refresh behavior.

## Generated Playwright Tests

- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297864159/generated-tests/castingportal-dashboard-1779297864159-01-bug-network-failure-performance-degradation-https--a.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297864159/generated-tests/castingportal-dashboard-1779297864159-02-bug-network-failure-blocked-request-https--auth-uat..generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297864159/generated-tests/castingportal-dashboard-1779297864159-03-bug-explorer-https--auth-uat.ep.com-as-authorize-cli.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297864159/generated-tests/castingportal-dashboard-1779297864159-04-bug-console-error-step-001-new-console-error-after-a.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779297864159/generated-tests/castingportal-dashboard-1779297864159-05-bug-network-failure-auth-session-issue-https--auth-u.generated.spec.ts (draft, confidence: high)
