# Overlapping elements detected

## Overview

| Field | Value |
| --- | --- |
| Severity | **Low** |
| Category | Visual |
| Reproducibility | high |
| URL | https://uk.staging.epcastingportal.com/my/profiles# |
| Session ID | castingportal-uk-staging-artist-live-1779295115077-1779295258612 |
| Step | #2 |

## Environment & Browser

| Field | Value |
| --- | --- |
| Environment | uk-staging |
| Browser | chromium |
| Viewport | desktop |
| Persona | uk_artist_matthew |

## Timestamps

| Event | Time |
| --- | --- |
| Session started | 2026-05-20T16:40:58.604Z |
| Issue discovered | 2026-05-20T16:41:10.748Z |

## Summary

Elements html and body overlap in the desktop layout.

## Steps To Reproduce

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Review layout at desktop viewport.
3. Inspect html.

## Expected Result

Layout renders cleanly without overlap, clipping, or viewport overflow.

## Actual Result

Elements html and body overlap in the desktop layout.

## Video Recording

Session video available: [Watch recording](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/.playwright-artifacts-0/page@dcacc1593b61a75ab92265bb375f5c5a.webm)

> Video captures the entire session from start to the point where this issue was discovered.

## Screenshots

- [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
  ![Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-mobile-current.png)
  ![Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-mobile-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-mobile-current.png)
  ![After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-mobile-current.png)

## Evidence

- [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) `screenshot`
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-mobile-current.png) `screenshot`
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-mobile-current.png) `screenshot`

## Console Logs

- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T16:40:58.874Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css:0*  
  *2026-05-20T16:40:58.875Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T16:41:03.026Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0*  
  *2026-05-20T16:41:03.026Z*
- `WARNING` Couldn't load preload assets:  ProgressEvent  
  *at :11*  
  *2026-05-20T16:41:06.810Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css:0*  
  *2026-05-20T16:41:06.810Z*
- `ERROR` Failed to load resource: net::ERR_FAILED  
  *at https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/views_profile_containers_MyProfilesPage_tsx.css:0*  
  *2026-05-20T16:41:06.859Z*

## Failed Network Requests

- `GET` https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/views_profile_containers_MyProfilesPage_tsx.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css → net::ERR_FAILED
- `GET` https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/views_profile_containers_MyProfilesPage_tsx.css → net::ERR_FAILED

## All Network Activity (Step Context)

| Method | URL | Status |
| --- | --- | --- |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css | net::ERR_FAILED |
| GET | https://css.epcastingportal.com/1.0.14/e5b3d04c.woff2 | 200 (34ms) |
| GET | https://uk.staging.epcastingportal.com/my/profiles | 200 (300ms) |
| GET | https://www.google-analytics.com/analytics.js | 200 (2ms) |
| GET | https://js.sentry-cdn.com/e3467ef5969f43819a562b48df716530.min.js | 200 (1ms) |
| GET | https://css.epcastingportal.com/1.0.14/index.css | 200 |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/theme/pop/main.css | 200 |
| GET | https://css.epcastingportal.com/basscss/basscss.min.css | 200 |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/theme/entertainment-partners/styleGuideOverrides.css | 200 (1ms) |
| GET | https://css.epcastingportal.com/fonts/Roboto/index.css | 200 |
| GET | https://css.epcastingportal.com/fonts/Mulish/index.css | 200 |
| GET | https://css.epcastingportal.com/MaterialIcons/MaterialIcons.css | 200 |
| GET | https://css.epcastingportal.com/font-awesome/v5.6.3/all.css | 200 (1ms) |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/main.css | 200 |
| GET | https://static.uk.staging.epcastingportal.com/uk/pop/images/logo.png | 200 |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/main.js | 200 |
| GET | https://css.epcastingportal.com/1.0.14/e5b3d04c.woff2 | 200 |
| GET | https://css.epcastingportal.com/fonts/Mulish/1Ptvg83HX_SGhgqk3wotYKNnBQ.woff2 | 200 |
| GET | https://css.epcastingportal.com/font-awesome/webfonts/fa-solid-900.woff2 | 200 (1ms) |
| GET | https://js.epcastingportal.com/16df2b6536ba55226c08ab1a89d3f1d5/js/vendors-node_modules_react-redux_dist_react-redux_mjs.js | 200 |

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

Review https://uk.staging.epcastingportal.com/my/profiles# with focus on visual. Reproduce in browser with DOM/state inspection and component ownership mapping. Suggested fix direction: Adjust spacing, z-index, or responsive layout rules to prevent overlap.

## Generated Playwright Tests

- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/generated-tests/castingportal-uk-staging-artist-live-1779295115077-01-successful-flow.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/generated-tests/castingportal-uk-staging-artist-live-1779295115077-02-navigation-path.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/generated-tests/castingportal-uk-staging-artist-live-1779295115077-03-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/generated-tests/castingportal-uk-staging-artist-live-1779295115077-04-bug-explorer-https--uk.staging.epcastingportal.com-m.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/generated-tests/castingportal-uk-staging-artist-live-1779295115077-05-bug-console-error-step-001-new-console-error-after-a.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/generated-tests/castingportal-uk-staging-artist-live-1779295115077-06-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts (draft, confidence: high)
- /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/generated-tests/castingportal-uk-staging-artist-live-1779295115077-07-bug-network-failure-polling-loop-https--uk.staging.e.generated.spec.ts (draft, confidence: high)
