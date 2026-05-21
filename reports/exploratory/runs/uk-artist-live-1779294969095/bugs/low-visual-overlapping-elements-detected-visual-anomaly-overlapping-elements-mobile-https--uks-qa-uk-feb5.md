# Overlapping elements detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **Low** |
| Category | Visual |
| Reproducibility | high |
| URL | https://uks-qa-uk-feb5th.preprod.wegotpop.com/messages |
| Session ID | castingportal-uk-artist-live-1779294969095-1779295065814 |
| Step | #1 |

## Environment & Browser

| Field | Value |
| --- | --- |
| Environment | uk-staging |
| Browser | chromium |
| Viewport | mobile |
| Persona | uk_artist_matthew |

## Timestamps

| Event | Time |
| --- | --- |
| Session started | 2026-05-20T16:37:45.803Z |
| Issue discovered | 2026-05-20T16:37:48.610Z |

## Summary

Elements html and body overlap in the mobile layout.

## Steps To Reproduce

1. Open https://uks-qa-uk-feb5th.preprod.wegotpop.com/messages
2. Review layout at mobile viewport.
3. Inspect html.

## Expected Result

Layout renders cleanly without overlap, clipping, or viewport overflow.

## Actual Result

Elements html and body overlap in the mobile layout.

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/.playwright-artifacts-0/page@2b5f4ea3d3c972f2de05f3a80165254a.webm)

> Video captures the entire session from start to the point where this issue was discovered.

## Screenshots

- [Screenshot (mobile)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png)
  ![Screenshot (mobile)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png)
  ![Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png)
  ![After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png)

## Evidence

- [Screenshot (mobile)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png) `screenshot`
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png) `screenshot`
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-artist-live-1779294969095/evidence/visual/https-uks-qa-uk-feb5th.preprod.wegotpop.com-messages-mobile-current.png) `screenshot`

## Console Logs

- None captured.

## Failed Network Requests

- None captured.

## Suspected Cause

Elements html and body overlap in the mobile layout.


## Visual Details

| Field | Value |
| --- | --- |
| Viewport | mobile |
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

Review https://uks-qa-uk-feb5th.preprod.wegotpop.com/messages with focus on visual. Reproduce in browser with DOM/state inspection and component ownership mapping. Suggested fix direction: Adjust spacing, z-index, or responsive layout rules to prevent overlap.

## Generated Playwright Tests

- None recorded.
