# Console error detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **Medium** |
| Category | Console Error |
| Reproducibility | medium |
| URL | https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1 |
| Session ID | castingportal-debug-uk-artist-1779203753917-1779203835645 |
| Step | Unknown |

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
| Issue discovered | 2026-05-19T15:17:15.643Z |

## Summary

Failed to load resource: the server responded with a status of 400 ()

## Steps To Reproduce

1. Open https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1
2. Check browser console output.

## Expected Result

Expected result was not recorded.

## Actual Result

Failed to load resource: the server responded with a status of 400 ()

## Video Recording

- No video recording available for this session.
  Enable **Screenshot capture** in the Command Center → Advanced Settings to record sessions.

## Screenshots

- None captured.

## Evidence

- None captured.

## Console Logs

- None captured.

## Failed Network Requests

- None captured.

## Suspected Cause

https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate:0




## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | https://auth-uat.ep.com/davinci/connections/867ed4363b2bc21c860085ad2baa817d/capabilities/customHTMLTemplate:0 |
| Impacted functionality | General user journey continuity |
| Reproduction stability | medium |
| Suspected ownership | frontend |

Review https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1 with focus on console-error. Reproduce in browser with DOM/state inspection and component ownership mapping.

## Generated Playwright Tests

- None recorded.
