# Keyboard trap detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **High** |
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

Tab navigation appears to cycle within the same controls without escape.

## Steps To Reproduce

1. Open https://uk.staging.epcastingportal.com/login
2. Review the affected control with assistive technology or keyboard-only navigation.

## Expected Result

The control meets WCAG expectations for name, role, value, keyboard access, and visual presentation.

## Actual Result

Tab navigation appears to cycle within the same controls without escape.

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

Ensure users can tab out of all components, especially modals and widgets.



## Accessibility Details

| Field | Value |
| --- | --- |
| WCAG reference | WCAG 2.2 2.1.2 No Keyboard Trap |
| Issue type | keyboard-trap |
| Affected selector |  |
| Affected role |  |
| Affected name |  |

### Recommendation

Ensure users can tab out of all components, especially modals and widgets.

## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | Accessible name, role, label, or keyboard semantics are likely incomplete. |
| Impacted functionality | Inclusive access to core UI workflows |
| Reproduction stability | high |
| Suspected ownership | frontend |

Review https://uk.staging.epcastingportal.com/login with focus on accessibility. Reproduce in browser with DOM/state inspection and component ownership mapping. Suggested fix direction: Ensure users can tab out of all components, especially modals and widgets.

## Generated Playwright Tests

- None recorded.
