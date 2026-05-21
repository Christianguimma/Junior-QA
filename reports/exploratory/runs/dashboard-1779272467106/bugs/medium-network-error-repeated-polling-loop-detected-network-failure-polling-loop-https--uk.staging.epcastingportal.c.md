# Repeated polling loop detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **Medium** |
| Category | Network Error |
| Reproducibility | high |
| URL | https://uk.staging.epcastingportal.com/my/profiles |
| Session ID | castingportal-dashboard-1779272467106-1779272601535 |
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
| Session started | 2026-05-20T10:23:21.502Z |
| Issue discovered | 2026-05-20T10:23:34.699Z |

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

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/.playwright-artifacts-0/page@0a80e68cd8cc591d9f16231ca2bae33c.webm)

> Video captures the entire session from start to the point where this issue was discovered.

## Screenshots

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
  ![Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
  ![Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
  ![After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)

## Evidence

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) `screenshot`
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) `screenshot`
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) `screenshot`

## Console Logs

- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T10:23:23.404Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css:0*  
  *2026-05-20T10:23:23.404Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T10:23:30.053Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0*  
  *2026-05-20T10:23:30.053Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T10:23:31.536Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0*  
  *2026-05-20T10:23:31.537Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_profile_containers_MyProfilesPage_tsx.css:0*  
  *2026-05-20T10:23:31.679Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T10:23:33.089Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0*  
  *2026-05-20T10:23:33.089Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T10:23:34.333Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0*  
  *2026-05-20T10:23:34.333Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_profile_containers_MyProfilesPage_tsx.css:0*  
  *2026-05-20T10:23:34.389Z*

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
| GET | https://uk.staging.epcastingportal.com/my/profiles | 200 (59ms) |
| GET | https://www.google-analytics.com/analytics.js | 200 (7ms) |
| GET | https://js.sentry-cdn.com/e3467ef5969f43819a562b48df716530.min.js | 200 (31ms) |
| GET | https://css.epcastingportal.com/1.0.14/index.css | 200 (1ms) |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/theme/pop/main.css | 200 (9ms) |
| GET | https://css.epcastingportal.com/basscss/basscss.min.css | 200 |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/theme/entertainment-partners/styleGuideOverrides.css | 200 (29ms) |
| GET | https://css.epcastingportal.com/fonts/Roboto/index.css | 200 (2ms) |
| GET | https://css.epcastingportal.com/fonts/Mulish/index.css | 200 (8ms) |
| GET | https://css.epcastingportal.com/MaterialIcons/MaterialIcons.css | 200 (3ms) |
| GET | https://css.epcastingportal.com/font-awesome/v5.6.3/all.css | 200 (13ms) |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/main.css | 200 |
| GET | https://static.uk.staging.epcastingportal.com/uk/pop/images/logo.png | 200 (6ms) |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/main.js | 200 (1ms) |
| GET | https://css.epcastingportal.com/fonts/Mulish/1Ptvg83HX_SGhgqk3wotYKNnBQ.woff2 | 200 (9ms) |
| GET | https://css.epcastingportal.com/font-awesome/webfonts/fa-solid-900.woff2 | 200 (2ms) |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/vendors-node_modules_react-redux_dist_react-redux_mjs.js | 200 (4ms) |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/vendors-node_modules_reduxjs_toolkit_dist_redux-toolkit_modern_mjs.js | 200 (1ms) |
| GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/vendors-node_modules_redux-devtools-extension_index_js-node_modules_redux-saga_dist_redux-sag-376652.js | 200 (1ms) |

## Suspected Cause

Client polling interval may be too aggressive.

## Network Details

| Field | Value |
| --- | --- |
| Classification | polling-loop |
| Request | `GET https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css` |
| Response time | 66ms |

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

- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/generated-tests/castingportal-dashboard-1779272467106-01-successful-flow.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/generated-tests/castingportal-dashboard-1779272467106-02-navigation-path.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/generated-tests/castingportal-dashboard-1779272467106-03-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/generated-tests/castingportal-dashboard-1779272467106-04-bug-explorer-https--uk.staging.epcastingportal.com-m.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/generated-tests/castingportal-dashboard-1779272467106-05-bug-console-error-step-001-new-console-error-after-a.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/generated-tests/castingportal-dashboard-1779272467106-06-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779272467106/generated-tests/castingportal-dashboard-1779272467106-07-bug-network-failure-polling-loop-https--uk.staging.e.generated.spec.ts (draft, confidence: high)
