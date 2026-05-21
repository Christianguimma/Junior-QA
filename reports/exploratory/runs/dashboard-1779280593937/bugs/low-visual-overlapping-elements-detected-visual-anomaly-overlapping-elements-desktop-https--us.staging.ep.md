# Overlapping elements detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **Low** |
| Category | Visual |
| Reproducibility | high |
| URL | https://us.staging.epcastingportal.com/my/profiles |
| Session ID | castingportal-dashboard-1779280593937-1779280748159 |
| Step | #1 |

## Environment & Browser

| Field | Value |
| --- | --- |
| Environment | us-staging |
| Browser | chromium |
| Viewport | desktop |
| Persona | us_artist_amy |

## Timestamps

| Event | Time |
| --- | --- |
| Session started | 2026-05-20T12:39:08.159Z |
| Issue discovered | 2026-05-20T12:39:08.589Z |

## Summary

Elements html and body overlap in the desktop layout.

## Steps To Reproduce

1. Open https://us.staging.epcastingportal.com/my/profiles
2. Review layout at desktop viewport.
3. Inspect html.

## Expected Result

Layout renders cleanly without overlap, clipping, or viewport overflow.

## Actual Result

Elements html and body overlap in the desktop layout.

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/.playwright-artifacts-0/page@894932876858e34d5a838204e2a0816b.webm)

> Video captures the entire session from start to the point where this issue was discovered.

## Screenshots

- [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-profiles-desktop-current.png)
  ![Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-profiles-desktop-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-application-hub-desktop-current.png)
  ![Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-application-hub-desktop-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-profiles-desktop-current.png)
  ![After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-profiles-desktop-current.png)

## Evidence

- [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-profiles-desktop-current.png) `screenshot`
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-application-hub-desktop-current.png) `screenshot`
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-profiles-desktop-current.png) `screenshot`

## Console Logs

- None captured.

## Failed Network Requests

- None captured.

## All Network Activity (Step Context)

| Method | URL | Status |
| --- | --- | --- |
| GET | https://us.staging.epcastingportal.com/my/profiles | 200 (130ms) |
| GET | https://www.google-analytics.com/analytics.js | 200 (1ms) |
| GET | https://js.sentry-cdn.com/e3467ef5969f43819a562b48df716530.min.js | 200 |
| GET | https://css.epcastingportal.com/1.0.14/index.css | 200 (1ms) |
| GET | https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/theme/pop/main.css | 200 |
| GET | https://css.epcastingportal.com/basscss/basscss.min.css | 200 |
| GET | https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/theme/entertainment-partners/styleGuideOverrides.css | 200 |
| GET | https://css.epcastingportal.com/fonts/Roboto/index.css | 200 (1ms) |
| GET | https://css.epcastingportal.com/fonts/Mulish/index.css | 200 |
| GET | https://css.epcastingportal.com/MaterialIcons/MaterialIcons.css | 200 |
| GET | https://css.epcastingportal.com/font-awesome/v5.6.3/all.css | 200 |
| GET | https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/main.css | 200 |
| GET | https://static.us.staging.epcastingportal.com/us/pop/images/logo.png | 200 |
| GET | https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/main.js | 200 |
| GET | https://css.epcastingportal.com/fonts/Mulish/1Ptvg83HX_SGhgqk3wotYKNnBQ.woff2 | 200 |
| GET | https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/vendors-node_modules_react-redux_dist_react-redux_mjs.js | 200 (4ms) |
| GET | https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/vendors-node_modules_reduxjs_toolkit_dist_redux-toolkit_modern_mjs.js | 200 (9ms) |
| GET | https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/vendors-node_modules_redux-devtools-extension_index_js-node_modules_redux-saga_dist_redux-sag-376652.js | 200 (11ms) |
| GET | https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/modules_crud_reducers_index_js.js | 200 (9ms) |
| GET | https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/store_index_js.js | 200 (10ms) |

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

Review https://us.staging.epcastingportal.com/my/profiles with focus on visual. Reproduce in browser with DOM/state inspection and component ownership mapping. Suggested fix direction: Adjust spacing, z-index, or responsive layout rules to prevent overlap.

## Generated Playwright Tests

- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/generated-tests/castingportal-dashboard-1779280593937-01-bug-network-failure-blocked-request-https--us.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/generated-tests/castingportal-dashboard-1779280593937-02-bug-explorer-https--us.staging.epcastingportal.com-m.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/generated-tests/castingportal-dashboard-1779280593937-03-bug-network-failure-unexpected-redirect-https--us.st.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/generated-tests/castingportal-dashboard-1779280593937-04-bug-network-failure-polling-loop-https--us.staging.e.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/generated-tests/castingportal-dashboard-1779280593937-05-bug-flow-failure-step-002-navigation-did-not-change.generated.spec.ts (draft, confidence: high)
