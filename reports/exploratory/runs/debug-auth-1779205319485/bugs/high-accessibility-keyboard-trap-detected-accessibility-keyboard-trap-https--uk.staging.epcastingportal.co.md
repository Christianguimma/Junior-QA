# Keyboard trap detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **High** |
| Category | Accessibility |
| Reproducibility | high |
| URL | https://uk.staging.epcastingportal.com/my/profiles |
| Session ID | castingportal-debug-auth-1779205319485-1779205408106 |
| Step | #1 |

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
| Session started | 2026-05-19T15:43:28.105Z |
| Issue discovered | 2026-05-19T15:43:29.659Z |

## Summary

Tab navigation appears to cycle within the same controls without escape.

## Steps To Reproduce

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Review the affected control with assistive technology or keyboard-only navigation.

## Expected Result

The control meets WCAG expectations for name, role, value, keyboard access, and visual presentation.

## Actual Result

Tab navigation appears to cycle within the same controls without escape.

## Video Recording

- No video recording available for this session.
  Enable **Screenshot capture** in the Command Center → Advanced Settings to record sessions.

## Screenshots

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-auth-1779205319485/evidence/001-standalone-https-uk.staging.epcastingportal.com-my-profiles.png)
  ![Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-auth-1779205319485/evidence/001-standalone-https-uk.staging.epcastingportal.com-my-profiles.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-auth-1779205319485/evidence/001-standalone-https-uk.staging.epcastingportal.com-my-application-hub.png)
  ![Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-auth-1779205319485/evidence/001-standalone-https-uk.staging.epcastingportal.com-my-application-hub.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-auth-1779205319485/evidence/001-standalone-https-uk.staging.epcastingportal.com-my-profiles.png)
  ![After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-auth-1779205319485/evidence/001-standalone-https-uk.staging.epcastingportal.com-my-profiles.png)

## Evidence

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-auth-1779205319485/evidence/001-standalone-https-uk.staging.epcastingportal.com-my-profiles.png) `screenshot`
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-auth-1779205319485/evidence/001-standalone-https-uk.staging.epcastingportal.com-my-application-hub.png) `screenshot`
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/debug-auth-1779205319485/evidence/001-standalone-https-uk.staging.epcastingportal.com-my-profiles.png) `screenshot`

## Console Logs

- None captured.

## Failed Network Requests

- None captured.

## All Network Activity (Step Context)

| Method | URL | Status |
| --- | --- | --- |
| GET | https://uk.staging.epcastingportal.com/my/profiles | 200 (141ms) |
| GET | https://www.google-analytics.com/analytics.js | 200 |
| GET | https://js.sentry-cdn.com/e3467ef5969f43819a562b48df716530.min.js | 200 |
| GET | https://css.epcastingportal.com/1.0.14/index.css | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/theme/pop/main.css | 200 |
| GET | https://css.epcastingportal.com/basscss/basscss.min.css | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/theme/entertainment-partners/styleGuideOverrides.css | 200 |
| GET | https://css.epcastingportal.com/fonts/Roboto/index.css | 200 |
| GET | https://css.epcastingportal.com/fonts/Mulish/index.css | 200 |
| GET | https://css.epcastingportal.com/MaterialIcons/MaterialIcons.css | 200 |
| GET | https://css.epcastingportal.com/font-awesome/v5.6.3/all.css | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/main.css | 200 |
| GET | https://static.uk.staging.epcastingportal.com/uk/pop/images/logo.png | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/main.js | 200 |
| GET | https://css.epcastingportal.com/fonts/Mulish/1Ptvg83HX_SGhgqk3wotYKNnBQ.woff2 | 200 |
| GET | https://css.epcastingportal.com/font-awesome/webfonts/fa-solid-900.woff2 | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/vendors-node_modules_react-redux_dist_react-redux_mjs.js | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/vendors-node_modules_reduxjs_toolkit_dist_redux-toolkit_modern_mjs.js | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/vendors-node_modules_redux-devtools-extension_index_js-node_modules_redux-saga_dist_redux-sag-376652.js | 200 (1ms) |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/modules_crud_reducers_index_js.js | 200 |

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


## Generated Playwright Tests

- None recorded.
