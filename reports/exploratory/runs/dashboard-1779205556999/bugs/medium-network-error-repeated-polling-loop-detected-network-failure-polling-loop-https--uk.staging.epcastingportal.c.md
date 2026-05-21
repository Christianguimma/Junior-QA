# Repeated polling loop detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **Medium** |
| Category | Network Error |
| Reproducibility | high |
| URL | https://uk.staging.epcastingportal.com/my/profiles |
| Session ID | castingportal-dashboard-1779205556999-1779205660739 |
| Step | #3 |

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
| Issue discovered | 2026-05-19T15:47:44.917Z |

## Summary

Repeated requests detected for GET:https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css.

## Steps To Reproduce

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Reproduce the user interaction that triggered the request.
3. Observe GET https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css.

## Expected Result

API and network requests complete successfully within acceptable latency.

## Actual Result

Repeated requests detected for GET:https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css.

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779205556999/.playwright-artifacts-0/page@937e7b923a4ac08167ff80e6a74a3711.webm)

> Video captures the entire session from start to the point where this issue was discovered.

## Screenshots

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779205556999/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
  ![Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779205556999/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779205556999/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
  ![Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779205556999/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779205556999/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
  ![After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779205556999/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)

## Evidence

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779205556999/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) `screenshot`
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779205556999/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) `screenshot`
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779205556999/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) `screenshot`

## Console Logs

- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-19T15:47:41.288Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css:0*  
  *2026-05-19T15:47:41.288Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-19T15:47:42.743Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0*  
  *2026-05-19T15:47:42.744Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-19T15:47:43.166Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0*  
  *2026-05-19T15:47:43.166Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_profile_containers_MyProfilesPage_tsx.css:0*  
  *2026-05-19T15:47:43.208Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-19T15:47:43.877Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0*  
  *2026-05-19T15:47:43.877Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_profile_containers_MyProfilesPage_tsx.css:0*  
  *2026-05-19T15:47:43.913Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-19T15:47:44.307Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0*  
  *2026-05-19T15:47:44.307Z*

## Failed Network Requests

- `GET` https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_profile_containers_MyProfilesPage_tsx.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_profile_containers_MyProfilesPage_tsx.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_profile_containers_MyProfilesPage_tsx.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_profile_containers_MyProfilesPage_tsx.css → net::ERR_FAILED

## All Network Activity (Step Context)

| Method | URL | Status |
| --- | --- | --- |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css | net::ERR_FAILED |
| GET | https://uk.staging.epcastingportal.com/my/profiles | 200 (102ms) |
| GET | https://www.google-analytics.com/analytics.js | 200 |
| GET | https://js.sentry-cdn.com/e3467ef5969f43819a562b48df716530.min.js | 200 |
| GET | https://css.epcastingportal.com/1.0.14/index.css | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/theme/pop/main.css | 200 (2ms) |
| GET | https://css.epcastingportal.com/basscss/basscss.min.css | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/theme/entertainment-partners/styleGuideOverrides.css | 200 (27ms) |
| GET | https://css.epcastingportal.com/fonts/Roboto/index.css | 200 (6ms) |
| GET | https://css.epcastingportal.com/fonts/Mulish/index.css | 200 (1ms) |
| GET | https://css.epcastingportal.com/MaterialIcons/MaterialIcons.css | 200 |
| GET | https://css.epcastingportal.com/font-awesome/v5.6.3/all.css | 200 (1ms) |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/main.css | 200 |
| GET | https://static.uk.staging.epcastingportal.com/uk/pop/images/logo.png | 200 (1ms) |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/main.js | 200 |
| GET | https://css.epcastingportal.com/fonts/Mulish/1Ptvg83HX_SGhgqk3wotYKNnBQ.woff2 | 200 |
| GET | https://css.epcastingportal.com/font-awesome/webfonts/fa-solid-900.woff2 | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/vendors-node_modules_react-redux_dist_react-redux_mjs.js | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/vendors-node_modules_reduxjs_toolkit_dist_redux-toolkit_modern_mjs.js | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/vendors-node_modules_redux-devtools-extension_index_js-node_modules_redux-saga_dist_redux-sag-376652.js | 200 |

## Suspected Cause

Client polling interval may be too aggressive.

## Network Details

| Field | Value |
| --- | --- |
| Classification | polling-loop |
| Request | `GET https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css` |
| Response time | unknown |

### Recommendation

Reduce polling frequency or use push updates.



## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | A network request failed or returned an unexpected response during exploration. |
| Impacted functionality | Data retrieval or mutation through API calls |
| Reproduction stability | high |
| Suspected ownership | backend |

Review https://uk.staging.epcastingportal.com/my/profiles with focus on network-error. Capture failing request/response payloads and correlate with server logs. Suggested fix direction: Reduce polling frequency or use push updates.

## Generated Playwright Tests

- None recorded.
