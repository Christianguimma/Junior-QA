# Blocked network request detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **Medium** |
| Category | Network Error |
| Reproducibility | high |
| URL | https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1 |
| Session ID | castingportal-dashboard-1779203965788-1779204054029 |
| Step | #1 |

## Environment & Browser

| Field | Value |
| --- | --- |
| Environment | local |
| Browser | chromium |
| Viewport | [object Object] |
| Persona | uk_artist_matthew |

## Timestamps

| Event | Time |
| --- | --- |
| Session started | 2026-05-19T15:20:54.028Z |
| Issue discovered | 2026-05-19T15:20:54.798Z |

## Summary

GET https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 (net::ERR_FAILED, unknown duration).

## Steps To Reproduce

1. Open https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1
2. Reproduce the user interaction that triggered the request.
3. Observe GET https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2.

## Expected Result

API and network requests complete successfully within acceptable latency.

## Actual Result

GET https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 (net::ERR_FAILED, unknown duration).

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203965788/.playwright-artifacts-0/page@c365fbf735190d2c88c1e56ae111fe7e.webm)

> Video captures the entire session from start to the point where this issue was discovered.

## Screenshots

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203965788/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
  ![Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203965788/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203965788/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
  ![Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203965788/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203965788/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)
  ![After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203965788/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png)

## Evidence

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203965788/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png) `screenshot`
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203965788/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png) `screenshot`
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203965788/evidence/visual/https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c-desktop-current.png) `screenshot`

## Console Logs

- `ERROR` Access to XMLHttpRequest at 'https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2' from origin 'https://auth-uat.ep.com' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.  
  *at https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1:0*  
  *2026-05-19T15:20:54.489Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-19T15:20:54.490Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2:0*  
  *2026-05-19T15:20:54.490Z*
- `DEBUG` apiRoot=https://auth-uat.ep.com was provided  
  *at https://assets.pingone.com/davinci/latest/davinci.js:5*  
  *2026-05-19T15:20:54.851Z*
- `DEBUG` Set daVinciBaseUrl=https://auth-uat.ep.com/davinci  
  *at https://assets.pingone.com/davinci/latest/davinci.js:5*  
  *2026-05-19T15:20:54.851Z*
- `DEBUG` Fetching apiPath=https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate  
  *at https://assets.pingone.com/davinci/latest/davinci.js:5*  
  *2026-05-19T15:20:54.852Z*

## Failed Network Requests

- `GET` https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 → net::ERR_FAILED

## All Network Activity (Step Context)

| Method | URL | Status |
| --- | --- | --- |
| GET | https://fonts.googleapis.com/css2?family=Mulish:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400;1,500;1,600;1,700&display=swap | 200 (110ms) |
| GET | https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 | net::ERR_FAILED |
| POST | https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate | ? |

## Suspected Cause

net::ERR_FAILED

## Network Details

| Field | Value |
| --- | --- |
| Classification | blocked-request |
| Request | `GET https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2` |
| Response time | unknown |

### Recommendation

Check browser extensions, CSP, mixed content, and network policies.



## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | A network request failed or returned an unexpected response during exploration. |
| Impacted functionality | Data retrieval or mutation through API calls |
| Reproduction stability | high |
| Suspected ownership | backend |

Review https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1 with focus on network-error. Capture failing request/response payloads and correlate with server logs. Suggested fix direction: Check browser extensions, CSP, mixed content, and network policies.

## Generated Playwright Tests

- None recorded.
