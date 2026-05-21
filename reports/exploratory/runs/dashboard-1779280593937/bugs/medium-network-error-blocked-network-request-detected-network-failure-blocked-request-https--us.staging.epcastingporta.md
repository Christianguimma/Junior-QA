# Blocked network request detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **Medium** |
| Category | Network Error |
| Reproducibility | high |
| URL | https://us.staging.epcastingportal.com/my/profiles |
| Session ID | castingportal-dashboard-1779280593937-1779280748159 |
| Step | #2 |

## Environment & Browser

| Field | Value |
| --- | --- |
| Environment | us-staging |
| Browser | chromium |
| Viewport | [object Object] |
| Persona | us_artist_amy |

## Timestamps

| Event | Time |
| --- | --- |
| Session started | 2026-05-20T12:39:08.159Z |
| Issue discovered | 2026-05-20T12:39:09.815Z |

## Summary

GET https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css (net::ERR_FAILED, unknown duration).

## Steps To Reproduce

1. Open https://us.staging.epcastingportal.com/my/profiles
2. Reproduce the user interaction that triggered the request.
3. Observe GET https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css.

## Expected Result

API and network requests complete successfully within acceptable latency.

## Actual Result

GET https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css (net::ERR_FAILED, unknown duration).

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/.playwright-artifacts-0/page@894932876858e34d5a838204e2a0816b.webm)

> Video captures the entire session from start to the point where this issue was discovered.

## Screenshots

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-profiles-desktop-current.png)
  ![Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-profiles-desktop-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-profiles-desktop-current.png)
  ![Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-profiles-desktop-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-profiles-desktop-current.png)
  ![After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-profiles-desktop-current.png)

## Evidence

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-profiles-desktop-current.png) `screenshot`
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-profiles-desktop-current.png) `screenshot`
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/evidence/visual/https-us.staging.epcastingportal.com-my-profiles-desktop-current.png) `screenshot`

## Console Logs

- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T12:39:08.970Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0*  
  *2026-05-20T12:39:08.970Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T12:39:09.443Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0*  
  *2026-05-20T12:39:09.444Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/views_profile_containers_MyProfilesPage_tsx.css:0*  
  *2026-05-20T12:39:09.493Z*

## Failed Network Requests

- `GET` https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/views_profile_containers_MyProfilesPage_tsx.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/views_profile_containers_MyProfilesPage_tsx.css → net::ERR_FAILED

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

net::ERR_FAILED

## Network Details

| Field | Value |
| --- | --- |
| Classification | blocked-request |
| Request | `GET https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css` |
| Response time | unknown |

### Recommendation

Check browser extensions, CSP, mixed content, and network policies.



## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | A network request failed or returned an unexpected response during exploration. |
| Impacted functionality | Data retrieval or mutation through API calls |
| Reproduction stability | high |
| Suspected ownership | backend |

Review https://us.staging.epcastingportal.com/my/profiles with focus on network-error. Capture failing request/response payloads and correlate with server logs. Suggested fix direction: Check browser extensions, CSP, mixed content, and network policies.

## Generated Playwright Tests

- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/generated-tests/castingportal-dashboard-1779280593937-01-bug-network-failure-blocked-request-https--us.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/generated-tests/castingportal-dashboard-1779280593937-02-bug-explorer-https--us.staging.epcastingportal.com-m.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/generated-tests/castingportal-dashboard-1779280593937-03-bug-network-failure-unexpected-redirect-https--us.st.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/generated-tests/castingportal-dashboard-1779280593937-04-bug-network-failure-polling-loop-https--us.staging.e.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779280593937/generated-tests/castingportal-dashboard-1779280593937-05-bug-flow-failure-step-002-navigation-did-not-change.generated.spec.ts (draft, confidence: high)
