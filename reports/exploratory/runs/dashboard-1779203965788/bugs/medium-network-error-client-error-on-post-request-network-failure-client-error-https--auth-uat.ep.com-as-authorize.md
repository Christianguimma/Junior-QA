# Client error on POST request

## Overview

| Field | Value |
| --- | --- |
| Severity | **Medium** |
| Category | Network Error |
| Reproducibility | high |
| URL | https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1 |
| Session ID | castingportal-dashboard-1779203965788-1779204054029 |
| Step | #2 |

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
| Issue discovered | 2026-05-19T15:20:55.829Z |

## Summary

POST https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate (status 400, 832ms).

## Steps To Reproduce

1. Open https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1
2. Reproduce the user interaction that triggered the request.
3. Observe POST https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate.

## Expected Result

API and network requests complete successfully within acceptable latency.

## Actual Result

POST https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate (status 400, 832ms).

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
- `ERROR` Access to XMLHttpRequest at 'https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2' from origin 'https://auth-uat.ep.com' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.  
  *at https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1:0*  
  *2026-05-19T15:20:55.020Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-19T15:20:55.020Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2:0*  
  *2026-05-19T15:20:55.020Z*
- `ERROR` Access to XMLHttpRequest at 'https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2' from origin 'https://auth-uat.ep.com' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.  
  *at https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1:0*  
  *2026-05-19T15:20:55.504Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-19T15:20:55.505Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2:0*  
  *2026-05-19T15:20:55.505Z*
- `ERROR` Failed to load resource: the server responded with a status of 400 ()  
  *at https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate:0*  
  *2026-05-19T15:20:55.691Z*

## Failed Network Requests

- `GET` https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 → net::ERR_FAILED
- `GET` https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 → net::ERR_FAILED
- `POST` https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate → **400** — 832ms
- `GET` https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 → net::ERR_FAILED

## All Network Activity (Step Context)

| Method | URL | Status |
| --- | --- | --- |
| GET | https://fonts.googleapis.com/css2?family=Mulish:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400;1,500;1,600;1,700&display=swap | 200 (110ms) |
| GET | https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 | net::ERR_FAILED |
| POST | https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate | ? |
| GET | https://fonts.googleapis.com/css2?family=Mulish:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400;1,500;1,600;1,700&display=swap | 200 (2ms) |
| GET | https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 | net::ERR_FAILED |
| POST | https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate | 400 (832ms) |
| GET | https://fonts.googleapis.com/css2?family=Mulish:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400;1,500;1,600;1,700&display=swap | 200 (1ms) |
| GET | https://apps.pingone.com/signals/sdk/pong.css?body=H0kaJgZiVxYYAC0DFghGOyAMKhlhICBEFChmYS0kJ289eHMnLiENIXB3NklFYB1YUxANBjAAFghGJgghJFpGAQdLPw%3D%3D&e=2 | net::ERR_FAILED |

## Suspected Cause

{"interactionId":"00f6db9c-20f6-4e70-93c2-baef2652fb7e","companyId":"8b512578-8ec9-41a1-b109-55d0d0df890d","connectionId":"de650ca45593b82c49064ead10b9fe17","connectorId":"functionsConnector","id":"d5q8phpjgb","capabilityName":"AEqualsB","c

## Network Details

| Field | Value |
| --- | --- |
| Classification | client-error |
| Request | `POST https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate` |
| Response time | 832ms |

### Recommendation

Verify request payload, route, and client-side error handling.



## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | A network request failed or returned an unexpected response during exploration. |
| Impacted functionality | Data retrieval or mutation through API calls |
| Reproduction stability | high |
| Suspected ownership | backend |

Review https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1 with focus on network-error. Capture failing request/response payloads and correlate with server logs. Suggested fix direction: Verify request payload, route, and client-side error handling.

## Generated Playwright Tests

- None recorded.
