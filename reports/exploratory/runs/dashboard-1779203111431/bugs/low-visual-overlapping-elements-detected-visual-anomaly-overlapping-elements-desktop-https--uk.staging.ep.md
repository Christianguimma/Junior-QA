# Overlapping elements detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **Low** |
| Category | Visual |
| Reproducibility | high |
| URL | https://uk.staging.epcastingportal.com/login |
| Session ID | castingportal-dashboard-1779203111431-1779203137387 |
| Step | Unknown |

## Environment & Browser

| Field | Value |
| --- | --- |
| Environment | local |
| Browser | chromium |
| Viewport | desktop |
| Persona | uk_artist_matthew |

## Timestamps

| Event | Time |
| --- | --- |
| Session started | 2026-05-19T15:05:37.387Z |
| Issue discovered | 2026-05-19T15:05:37.387Z |

## Summary

Elements html and body overlap in the desktop layout.

## Steps To Reproduce

1. Open https://uk.staging.epcastingportal.com/login
2. Review layout at desktop viewport.
3. Inspect html.

## Expected Result

Layout renders cleanly without overlap, clipping, or viewport overflow.

## Actual Result

Elements html and body overlap in the desktop layout.

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203111431/.playwright-artifacts-0/page@c17384d96dbe205a32c3c97bfb7e8257.webm)

> Video captures the entire session from start to the point where this issue was discovered.

## Screenshots

- [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203111431/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png)
  ![Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203111431/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png)

## Evidence

- [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203111431/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png) `screenshot`

## Console Logs

- None captured.

## Failed Network Requests

- None captured.

## Suspected Cause

Elements html and body overlap in the desktop layout.


## Visual Details

| Field | Value |
| --- | --- |
| Viewport | desktop |
| Issue type | overlapping-elements |
| Affected selector | html |
| Visual diff ratio | n/a |

### Recommendation

Adjust spacing, z-index, or responsive layout rules to prevent overlap.


## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | Layout or responsive rendering likely regressed on the active viewport. |
| Impacted functionality | Visual layout and responsive presentation |
| Reproduction stability | high |
| Suspected ownership | frontend |

Review https://uk.staging.epcastingportal.com/login with focus on visual. Reproduce in browser with DOM/state inspection and component ownership mapping. Suggested fix direction: Adjust spacing, z-index, or responsive layout rules to prevent overlap.

## Generated Playwright Tests

- None recorded.
