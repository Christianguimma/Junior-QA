# Repeated polling loop detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **Medium** |
| Category | Network Error |
| Reproducibility | high |
| URL | https://uk.staging.epcastingportal.com/my/profiles |
| Session ID | castingportal-dashboard-1779293628271-1779293783980 |
| Step | #3 |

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
| Session started | 2026-05-20T16:16:23.980Z |
| Issue discovered | 2026-05-20T16:16:36.508Z |

## Summary

Repeated requests detected for GET:https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css.

## Steps To Reproduce

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Reproduce the user interaction that triggered the request.
3. Observe GET https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css.

## Expected Result

API and network requests complete successfully within acceptable latency.

## Actual Result

Repeated requests detected for GET:https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css.

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/.playwright-artifacts-0/page@4e90a66c82b8681aac0d50bb83eb18f7.webm)

> Video captures the entire session from start to the point where this issue was discovered.

## Screenshots

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
  ![Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
  ![Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
  ![After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)

## Evidence

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) `screenshot`
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) `screenshot`
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) `screenshot`

## Console Logs

- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T16:16:25.018Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css:0*  
  *2026-05-20T16:16:25.019Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T16:16:27.378Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0*  
  *2026-05-20T16:16:27.378Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T16:16:29.550Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0*  
  *2026-05-20T16:16:29.550Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T16:16:32.178Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0*  
  *2026-05-20T16:16:32.179Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/views_profile_containers_MyProfilesPage_tsx.css:0*  
  *2026-05-20T16:16:33.124Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T16:16:35.178Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0*  
  *2026-05-20T16:16:35.179Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/views_profile_containers_MyProfilesPage_tsx.css:0*  
  *2026-05-20T16:16:35.180Z*

## Failed Network Requests

- `GET` https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/views_profile_containers_MyProfilesPage_tsx.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/views_profile_containers_MyProfilesPage_tsx.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/views_profile_containers_MyProfilesPage_tsx.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/views_profile_containers_MyProfilesPage_tsx.css → net::ERR_FAILED

## All Network Activity (Step Context)

| Method | URL | Status |
| --- | --- | --- |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css | net::ERR_FAILED |
| GET | https://uk.staging.epcastingportal.com/my/profiles | 200 (332ms) |
| GET | https://www.google-analytics.com/analytics.js | 200 (8ms) |
| GET | https://js.sentry-cdn.com/e3467ef5969f43819a562b48df716530.min.js | 200 (3ms) |
| GET | https://css.epcastingportal.com/1.0.14/index.css | 200 |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/theme/pop/main.css | 200 |
| GET | https://css.epcastingportal.com/basscss/basscss.min.css | 200 (1ms) |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/theme/entertainment-partners/styleGuideOverrides.css | 200 (1ms) |
| GET | https://css.epcastingportal.com/fonts/Roboto/index.css | 200 (2ms) |
| GET | https://css.epcastingportal.com/fonts/Mulish/index.css | 200 (1ms) |
| GET | https://css.epcastingportal.com/MaterialIcons/MaterialIcons.css | 200 |
| GET | https://css.epcastingportal.com/font-awesome/v5.6.3/all.css | 200 |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/main.css | 200 |
| GET | https://static.uk.staging.epcastingportal.com/uk/pop/images/logo.png | 200 (1ms) |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/main.js | 200 (1ms) |
| GET | https://css.epcastingportal.com/fonts/Mulish/1Ptvg83HX_SGhgqk3wotYKNnBQ.woff2 | 200 |
| GET | https://css.epcastingportal.com/font-awesome/webfonts/fa-solid-900.woff2 | 200 (1ms) |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/vendors-node_modules_react-redux_dist_react-redux_mjs.js | 200 |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/vendors-node_modules_reduxjs_toolkit_dist_redux-toolkit_modern_mjs.js | 200 (2ms) |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/vendors-node_modules_redux-devtools-extension_index_js-node_modules_redux-saga_dist_redux-sag-376652.js | 200 (1ms) |

## Suspected Cause

Client polling interval may be too aggressive.

## Network Details

| Field | Value |
| --- | --- |
| Classification | polling-loop |
| Request | `GET https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css` |
| Response time | 14ms |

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

- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/generated-tests/castingportal-dashboard-1779293628271-01-successful-flow.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/generated-tests/castingportal-dashboard-1779293628271-02-navigation-path.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/generated-tests/castingportal-dashboard-1779293628271-03-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/generated-tests/castingportal-dashboard-1779293628271-04-bug-explorer-https--uk.staging.epcastingportal.com-m.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/generated-tests/castingportal-dashboard-1779293628271-05-bug-console-error-step-001-new-console-error-after-a.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/generated-tests/castingportal-dashboard-1779293628271-06-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779293628271/generated-tests/castingportal-dashboard-1779293628271-07-bug-network-failure-polling-loop-https--uk.staging.e.generated.spec.ts (draft, confidence: high)
