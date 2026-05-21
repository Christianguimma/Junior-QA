# Missing level 1 heading

## Overview

| Field | Value |
| --- | --- |
| Severity | **Medium** |
| Category | Accessibility |
| Reproducibility | high |
| URL | https://uks-qa-uk-feb5th.preprod.wegotpop.com/messages |
| Session ID | castingportal-uk-artist-live-1779294969095-1779295065814 |
| Step | #1 |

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
| Session started | 2026-05-20T16:37:45.803Z |
| Issue discovered | 2026-05-20T16:37:48.610Z |

## Summary

The page does not expose an h1 or aria-level="1" heading.

## Steps To Reproduce

1. Open https://uks-qa-uk-feb5th.preprod.wegotpop.com/messages
2. Review the affected control with assistive technology or keyboard-only navigation.

## Expected Result

The control meets WCAG expectations for name, role, value, keyboard access, and visual presentation.

## Actual Result

The page does not expose an h1 or aria-level="1" heading.

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/.playwright-artifacts-0/page@2b5f4ea3d3c972f2de05f3a80165254a.webm)

> Video captures the entire session from start to the point where this issue was discovered.

## Screenshots

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png)
  ![Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png)
  ![Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png)
  ![After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png)

## Evidence

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png) `screenshot`
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png) `screenshot`
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png) `screenshot`

## Console Logs

- None captured.

## Failed Network Requests

- None captured.

## Suspected Cause

Add a single descriptive h1 that identifies the main page topic.



## Accessibility Details

| Field | Value |
| --- | --- |
| WCAG reference | WCAG 2.2 1.3.1 Info and Relationships |
| Issue type | heading-structure |
| Affected selector |  |
| Affected role |  |
| Affected name |  |

### Recommendation

Add a single descriptive h1 that identifies the main page topic.

## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | Accessible name, role, label, or keyboard semantics are likely incomplete. |
| Impacted functionality | Inclusive access to core UI workflows |
| Reproduction stability | high |
| Suspected ownership | frontend |

Review https://uks-qa-uk-feb5th.preprod.wegotpop.com/messages with focus on accessibility. Reproduce in browser with DOM/state inspection and component ownership mapping. Suggested fix direction: Add a single descriptive h1 that identifies the main page topic.

## Generated Playwright Tests

- None recorded.
