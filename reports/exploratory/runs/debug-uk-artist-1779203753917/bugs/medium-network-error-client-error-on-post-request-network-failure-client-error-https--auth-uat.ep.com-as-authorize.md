# Client error on POST request

## Overview

| Field | Value |
| --- | --- |
| Severity | **Medium** |
| Category | Network Error |
| Reproducibility | high |
| URL | https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1 |
| Session ID | castingportal-debug-uk-artist-1779203753917-1779203835645 |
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
| Session started | 2026-05-19T15:17:15.643Z |
| Issue discovered | 2026-05-19T15:17:20.345Z |

## Summary

POST https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate (status 400, 542ms).

## Steps To Reproduce

1. Open https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1
2. Reproduce the user interaction that triggered the request.
3. Observe POST https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate.

## Expected Result

API and network requests complete successfully within acceptable latency.

## Actual Result

POST https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate (status 400, 542ms).

## Video Recording

- No video recording available for this session.
  Enable **Screenshot capture** in the Command Center → Advanced Settings to record sessions.

## Screenshots

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-uk-artist-1779203753917/evidence/002-standalone-https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c.png)
  ![Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-uk-artist-1779203753917/evidence/002-standalone-https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-uk-artist-1779203753917/evidence/002-standalone-https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c.png)
  ![Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-uk-artist-1779203753917/evidence/002-standalone-https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-uk-artist-1779203753917/evidence/002-standalone-https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c.png)
  ![After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-uk-artist-1779203753917/evidence/002-standalone-https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c.png)

## Evidence

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-uk-artist-1779203753917/evidence/002-standalone-https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c.png) `screenshot`
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-uk-artist-1779203753917/evidence/002-standalone-https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c.png) `screenshot`
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-uk-artist-1779203753917/evidence/002-standalone-https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c.png) `screenshot`

## Console Logs

- `DEBUG` apiRoot=https://auth-uat.ep.com was provided  
  *at https://assets.pingone.com/davinci/latest/davinci.js:5*  
  *2026-05-19T15:17:17.238Z*
- `DEBUG` Set daVinciBaseUrl=https://auth-uat.ep.com/davinci  
  *at https://assets.pingone.com/davinci/latest/davinci.js:5*  
  *2026-05-19T15:17:17.238Z*
- `DEBUG` Fetching apiPath=https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate  
  *at https://assets.pingone.com/davinci/latest/davinci.js:5*  
  *2026-05-19T15:17:17.238Z*
- `ERROR` Failed to load resource: the server responded with a status of 400 ()  
  *at https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate:0*  
  *2026-05-19T15:17:17.783Z*

## Failed Network Requests

- `POST` https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate → **400** — 542ms

## All Network Activity (Step Context)

| Method | URL | Status |
| --- | --- | --- |
| POST | https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate | 400 (542ms) |

## Suspected Cause

{"interactionId":"00bb2b47-63a7-455b-9f9e-966258ff692f","companyId":"8b512578-8ec9-41a1-b109-55d0d0df890d","connectionId":"de650ca45593b82c49064ead10b9fe17","connectorId":"functionsConnector","id":"d5q8phpjgb","capabilityName":"AEqualsB","c

## Network Details

| Field | Value |
| --- | --- |
| Classification | client-error |
| Request | `POST https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate` |
| Response time | 542ms |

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
