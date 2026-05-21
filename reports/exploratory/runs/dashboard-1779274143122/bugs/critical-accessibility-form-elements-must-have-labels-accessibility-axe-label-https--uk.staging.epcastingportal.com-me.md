# Form elements must have labels

## Overview

| Field | Value |
| --- | --- |
| Severity | **Critical** |
| Category | Accessibility |
| Reproducibility | high |
| URL | https://uk.staging.epcastingportal.com/messages |
| Session ID | castingportal-dashboard-1779274143122-1779274310164 |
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
| Session started | 2026-05-20T10:51:50.164Z |
| Issue discovered | 2026-05-20T10:51:50.794Z |

## Summary

Fix any of the following:
  Element does not have an implicit (wrapped) <label>
  Element does not have an explicit <label>
  aria-label attribute does not exist or is empty
  aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
  Element has no title attribute
  Element has no placeholder attribute
  Element's default semantics were not overridden with role="none" or role="presentation"

## Steps To Reproduce

1. Open https://uk.staging.epcastingportal.com/messages
2. Inspect input.

## Expected Result

The control meets WCAG expectations for name, role, value, keyboard access, and visual presentation.

## Actual Result

Fix any of the following:
  Element does not have an implicit (wrapped) <label>
  Element does not have an explicit <label>
  aria-label attribute does not exist or is empty
  aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
  Element has no title attribute
  Element has no placeholder attribute
  Element's default semantics were not overridden with role="none" or role="presentation"

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/.playwright-artifacts-0/page@ff2fed1dc994fce524eed2424bd96bb8.webm)

> Video captures the entire session from start to the point where this issue was discovered.

## Screenshots

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png)
  ![Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png)
  ![Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
  ![After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)

## Evidence

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) `screenshot`
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) `screenshot`
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) `screenshot`

## Console Logs

- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T10:51:50.440Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css:0*  
  *2026-05-20T10:51:50.440Z*

## Failed Network Requests

- `GET` https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css → net::ERR_FAILED

## All Network Activity (Step Context)

| Method | URL | Status |
| --- | --- | --- |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css | net::ERR_FAILED |
| GET | https://uk.staging.epcastingportal.com/my/profiles | 200 (108ms) |
| GET | https://www.google-analytics.com/analytics.js | 200 (1ms) |
| GET | https://js.sentry-cdn.com/e3467ef5969f43819a562b48df716530.min.js | 200 (2ms) |
| GET | https://css.epcastingportal.com/1.0.14/index.css | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/theme/pop/main.css | 200 |
| GET | https://css.epcastingportal.com/basscss/basscss.min.css | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/theme/entertainment-partners/styleGuideOverrides.css | 200 |
| GET | https://css.epcastingportal.com/fonts/Roboto/index.css | 200 |
| GET | https://css.epcastingportal.com/fonts/Mulish/index.css | 200 |
| GET | https://css.epcastingportal.com/MaterialIcons/MaterialIcons.css | 200 (1ms) |
| GET | https://css.epcastingportal.com/font-awesome/v5.6.3/all.css | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/main.css | 200 |
| GET | https://static.uk.staging.epcastingportal.com/uk/pop/images/logo.png | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/main.js | 200 |
| GET | https://css.epcastingportal.com/fonts/Mulish/1Ptvg83HX_SGhgqk3wotYKNnBQ.woff2 | 200 (1ms) |
| GET | https://css.epcastingportal.com/font-awesome/webfonts/fa-solid-900.woff2 | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/vendors-node_modules_react-redux_dist_react-redux_mjs.js | 200 (1ms) |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/vendors-node_modules_reduxjs_toolkit_dist_redux-toolkit_modern_mjs.js | 200 (1ms) |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/vendors-node_modules_redux-devtools-extension_index_js-node_modules_redux-saga_dist_redux-sag-376652.js | 200 |

## Suspected Cause

Form elements must have labels



## Accessibility Details

| Field | Value |
| --- | --- |
| WCAG reference | wcag2a |
| Issue type | axe-label |
| Affected selector | input |
| Affected role |  |
| Affected name |  |

### Recommendation

Form elements must have labels

## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | Accessible name, role, label, or keyboard semantics are likely incomplete. |
| Impacted functionality | Inclusive access to core UI workflows |
| Reproduction stability | high |
| Suspected ownership | frontend |

Review https://uk.staging.epcastingportal.com/messages with focus on accessibility. Reproduce in browser with DOM/state inspection and component ownership mapping. Suggested fix direction: Form elements must have labels

## Generated Playwright Tests

- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-01-successful-flow.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-02-navigation-path.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-03-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-04-bug-explorer-https--uk.staging.epcastingportal.com-m.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-05-bug-console-error-step-001-new-console-error-after-a.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-06-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274143122/generated-tests/castingportal-dashboard-1779274143122-07-bug-network-failure-polling-loop-https--uk.staging.e.generated.spec.ts (draft, confidence: high)
