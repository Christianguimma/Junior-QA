# Form validation message visible after action

## Overview

| Field | Value |
| --- | --- |
| Severity | **Medium** |
| Category | Usability |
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

Help © 2025 Entertainment Partners. All rights reserved. Enter your password Welcome back, ukcasting+user1234@ep-uk.testinator.com Password Invalid credentials Forgot password? Sign in Back

## Steps To Reproduce

1. Open https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1
2. Execute fill on Enter Password.
3. Compare the before and after observations.

## Expected Result

The form field accepts safe test data without submitting irreversible changes.

## Actual Result

fill executed by MCP client.

## Video Recording

- No video recording available for this session.
  Enable **Screenshot capture** in the Command Center → Advanced Settings to record sessions.

## Screenshots

- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-uk-artist-1779203753917/evidence/002-standalone-https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c.png)
  ![Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-uk-artist-1779203753917/evidence/002-standalone-https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-uk-artist-1779203753917/evidence/002-standalone-https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c.png)
  ![After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-uk-artist-1779203753917/evidence/002-standalone-https-auth-uat.ep.com-as-authorize-client-id-17004965-b0bd-40cb-83b7-78f29e8e83c.png)

## Evidence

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

Not yet isolated.





## Generated Playwright Tests

- None recorded.
