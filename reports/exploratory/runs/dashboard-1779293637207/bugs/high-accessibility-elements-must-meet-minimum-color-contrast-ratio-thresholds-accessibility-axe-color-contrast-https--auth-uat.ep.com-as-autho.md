# Elements must meet minimum color contrast ratio thresholds

## Overview

| Field | Value |
| --- | --- |
| Severity | **High** |
| Category | Accessibility |
| Reproducibility | high |
| URL | https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1 |
| Session ID | castingportal-dashboard-1779293637207-1779293770328 |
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
| Session started | 2026-05-20T16:16:10.327Z |
| Issue discovered | 2026-05-20T16:16:22.974Z |

## Summary

Fix any of the following:
  Element has insufficient color contrast of 3.82 (foreground color: #ffffff, background color: #1382f1, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

## Steps To Reproduce

1. Open https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1
2. Inspect #btnSignon > div.

## Expected Result

The control meets WCAG expectations for name, role, value, keyboard access, and visual presentation.

## Actual Result

Fix any of the following:
  Element has insufficient color contrast of 3.82 (foreground color: #ffffff, background color: #1382f1, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293637207/.playwright-artifacts-0/page@a50cf9d13ac767e0561283f127fe8593.webm)

> Video captures the entire session from start to the point where this issue was discovered.

## Screenshots

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293637207/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
  ![Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293637207/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293637207/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
  ![Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293637207/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293637207/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
  ![After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293637207/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)

## Evidence

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293637207/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png) `screenshot`
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293637207/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png) `screenshot`
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293637207/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png) `screenshot`

## Console Logs

- `ERROR` Access to XMLHttpRequest at 'https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2' from origin 'https://auth-uat.ep.com' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.  
  *at https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1:0*  
  *2026-05-20T16:16:13.059Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T16:16:13.060Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2:0*  
  *2026-05-20T16:16:13.061Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tailwindcss:0*  
  *2026-05-20T16:16:13.290Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tw-animate-css:0*  
  *2026-05-20T16:16:13.293Z*
- `ERROR` Access to XMLHttpRequest at 'https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2' from origin 'https://auth-uat.ep.com' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.  
  *at https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1:0*  
  *2026-05-20T16:16:16.549Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T16:16:16.549Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2:0*  
  *2026-05-20T16:16:16.549Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tailwindcss:0*  
  *2026-05-20T16:16:17.564Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tw-animate-css:0*  
  *2026-05-20T16:16:17.687Z*
- `ERROR` Access to XMLHttpRequest at 'https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2' from origin 'https://auth-uat.ep.com' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.  
  *at https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1:0*  
  *2026-05-20T16:16:21.602Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T16:16:21.602Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2:0*  
  *2026-05-20T16:16:21.602Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tw-animate-css:0*  
  *2026-05-20T16:16:21.811Z*
- `ERROR` Failed to load resource: the server responded with a status of 403 ()  
  *at https://auth-uat.ep.com/as/tailwindcss:0*  
  *2026-05-20T16:16:21.830Z*

## Failed Network Requests

- `GET` https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 → net::ERR_FAILED
- `GET` https://auth-uat.ep.com/as/tailwindcss → **403** — 247ms
- `GET` https://auth-uat.ep.com/as/tw-animate-css → **403** — 258ms
- `GET` https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 → net::ERR_FAILED
- `GET` https://auth-uat.ep.com/as/tailwindcss → **403** — 1086ms
- `GET` https://auth-uat.ep.com/as/tw-animate-css → **403** — 1088ms
- `GET` https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 → net::ERR_FAILED
- `GET` https://auth-uat.ep.com/as/tailwindcss → **403** — 381ms
- `GET` https://auth-uat.ep.com/as/tw-animate-css → **403** — 371ms

## All Network Activity (Step Context)

| Method | URL | Status |
| --- | --- | --- |
| GET | https://fonts.googleapis.com/css2?family=Mulish:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400;1,500;1,600;1,700&display=swap | 200 (247ms) |
| GET | https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 | net::ERR_FAILED |
| GET | https://auth-uat.ep.com/as/tailwindcss | 403 (247ms) |
| GET | https://auth-uat.ep.com/as/tw-animate-css | 403 (258ms) |
| GET | https://fonts.googleapis.com/css2?family=Mulish:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400;1,500;1,600;1,700&display=swap | 200 (64ms) |
| GET | https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 | net::ERR_FAILED |
| GET | https://auth-uat.ep.com/as/tailwindcss | 403 (1086ms) |
| GET | https://auth-uat.ep.com/as/tw-animate-css | 403 (1088ms) |
| GET | https://fonts.googleapis.com/css2?family=Mulish:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400;1,500;1,600;1,700&display=swap | 200 (151ms) |
| GET | https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 | net::ERR_FAILED |
| GET | https://auth-uat.ep.com/as/tailwindcss | 403 (381ms) |
| GET | https://auth-uat.ep.com/as/tw-animate-css | 403 (371ms) |
| GET | https://assets.pingone.com/ux/astro-nano/0.1.0-alpha.7/materialdesignicons-subset.woff2 | 200 (115ms) |

## Suspected Cause

Elements must meet minimum color contrast ratio thresholds



## Accessibility Details

| Field | Value |
| --- | --- |
| WCAG reference | wcag2aa |
| Issue type | axe-color-contrast |
| Affected selector | #btnSignon > div |
| Affected role |  |
| Affected name |  |

### Recommendation

Elements must meet minimum color contrast ratio thresholds

## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | Accessible name, role, label, or keyboard semantics are likely incomplete. |
| Impacted functionality | Inclusive access to core UI workflows |
| Reproduction stability | high |
| Suspected ownership | frontend |

Review https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1 with focus on accessibility. Reproduce in browser with DOM/state inspection and component ownership mapping. Suggested fix direction: Elements must meet minimum color contrast ratio thresholds

## Generated Playwright Tests

- None recorded.
