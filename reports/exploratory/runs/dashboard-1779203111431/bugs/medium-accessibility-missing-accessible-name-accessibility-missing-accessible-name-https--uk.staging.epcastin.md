# Missing accessible name

## Overview

| Field | Value |
| --- | --- |
| Severity | **Medium** |
| Category | Accessibility |
| Reproducibility | high |
| URL | https://uk.staging.epcastingportal.com/login |
| Session ID | castingportal-dashboard-1779203111431-1779203137387 |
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
| Session started | 2026-05-19T15:05:37.387Z |
| Issue discovered | 2026-05-19T15:05:37.387Z |

## Summary

Visible a has no meaningful accessible name.

## Steps To Reproduce

1. Open https://uk.staging.epcastingportal.com/login
2. Inspect a.

## Expected Result

The control meets WCAG expectations for name, role, value, keyboard access, and visual presentation.

## Actual Result

Visible a has no meaningful accessible name.

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203111431/.playwright-artifacts-0/page@c17384d96dbe205a32c3c97bfb7e8257.webm)

> Video captures the entire session from start to the point where this issue was discovered.

## Screenshots

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203111431/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png)
  ![Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203111431/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png)

## Evidence

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779203111431/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png) `screenshot`

## Console Logs

- None captured.

## Failed Network Requests

- None captured.

## Suspected Cause

Provide visible text, aria-label, aria-labelledby, or an associated label element.



## Accessibility Details

| Field | Value |
| --- | --- |
| WCAG reference | WCAG 2.2 4.1.2 Name, Role, Value |
| Issue type | missing-accessible-name |
| Affected selector | a |
| Affected role | a |
| Affected name |  |

### Recommendation

Provide visible text, aria-label, aria-labelledby, or an associated label element.

## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | Accessible name, role, label, or keyboard semantics are likely incomplete. |
| Impacted functionality | Inclusive access to core UI workflows |
| Reproduction stability | high |
| Suspected ownership | frontend |

Review https://uk.staging.epcastingportal.com/login with focus on accessibility. Reproduce in browser with DOM/state inspection and component ownership mapping. Suggested fix direction: Provide visible text, aria-label, aria-labelledby, or an associated label element.

## Generated Playwright Tests

- None recorded.
