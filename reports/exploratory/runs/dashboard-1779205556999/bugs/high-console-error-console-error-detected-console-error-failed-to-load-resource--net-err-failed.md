# Console error detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **High** |
| Category | Console Error |
| Reproducibility | medium |
| URL | https://uk.staging.epcastingportal.com/my/profiles |
| Session ID | castingportal-dashboard-1779205556999-1779205660739 |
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
| Session started | 2026-05-19T15:47:40.739Z |
| Issue discovered | 2026-05-19T15:47:40.739Z |

## Summary

Failed to load resource: net::ERR_FAILED

## Steps To Reproduce

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Check browser console output.

## Expected Result

Expected result was not recorded.

## Actual Result

Failed to load resource: net::ERR_FAILED

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779205556999/.playwright-artifacts-0/page@937e7b923a4ac08167ff80e6a74a3711.webm)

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

https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css:0




## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css:0 |
| Impacted functionality | General user journey continuity |
| Reproduction stability | high |
| Suspected ownership | frontend |

Review https://uk.staging.epcastingportal.com/my/profiles with focus on console-error. Reproduce in browser with DOM/state inspection and component ownership mapping.

## Generated Playwright Tests

- None recorded.
