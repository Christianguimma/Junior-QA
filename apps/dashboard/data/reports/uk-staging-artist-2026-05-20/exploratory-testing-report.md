# Exploratory Testing Report
## UK Staging Cluster - Artist Persona - MCP-Enabled Playwright Session

| Field | Value |
| --- | --- |
| Date | 2026-05-20 |
| Persona | `uk_artist_matthew` |
| Environment | `https://uk.staging.epcastingportal.com` |
| Auth provider | `https://auth-uat.ep.com` |
| Harness | `ai_agent/tests/exploratory/live-browser-exploration.harness.spec.ts` |
| Evidence run | `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077` |
| Video | `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/exploratory-live-browser-e-513f4-browser-exploration-harness-chromium/video.webm` |
| Generated regression spec | `ai-generated-tests/uk-staging-artist-mcp-2026-05-20.generated.spec.ts` |

## Summary

The authenticated UK artist journey was explored through the MCP-enabled Playwright harness with screenshots, video, network monitoring, console capture, accessibility scanning, multi-viewport visual checks, and generated tests enabled. Login completed successfully through PingOne / EP OAuth and landed on `/my/application_hub`.

The directed sweep verified that these artist sections load for the persona: Diary, My Payments, My Schedule, Contracts, and Inbox. The adaptive planner then explored Inbox and Profiles, where it detected recurring accessibility, static asset, and route-behaviour issues.

## Tested Areas

| Area | URL | Result |
| --- | --- | --- |
| Login / OAuth | `/login` -> `auth-uat.ep.com` -> `/my/application_hub` | Passed |
| Diary | `/my/diary` | Loaded |
| Payments | `/my/payments` | Loaded |
| Schedule | `/my/schedule` | Loaded |
| Contracts | `/my/contracts` | Loaded |
| Inbox | `/messages` | Loaded, accessibility issues found |
| Profiles | `/my/profiles` | Loaded, static asset failures found |
| Dashboard route | `/my/profiles/dashboard` | Redirected to `/my/profiles` |
| Responsive capture | mobile, tablet, desktop | Captured for Inbox and Profiles |

## Actions Performed

- Authenticated as the UK artist test persona.
- Navigated directly to core artist pages.
- Captured screenshots for each directed section.
- Monitored console errors and failed network requests.
- Ran accessibility checks on Inbox and Profiles.
- Ran keyboard navigation checks and focus observations.
- Captured mobile, tablet, and desktop visual baselines.
- Exercised route refresh/hash navigation around Profiles.
- Generated reusable Playwright regression tests.

## Triaged Findings

### High - Chunk CSS assets fail to load from `js.epcastingportal.com`

Several route-specific CSS chunks failed with `net::ERR_FAILED`, producing console errors after navigating from Inbox to Profiles.

Affected assets included:

- `views_shared_portals_my_message_inbox...css`
- `lib_doNothing_ts-lib_modal_tsx-views_profile...css`
- `views_profile_containers_MyProfilesPage_tsx.css`

Evidence:

- Bug report: `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/bugs/high-console-error-new-console-error-after-action-console-error-step-001-new-console-error-after-action.md`
- Screenshot: `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-mobile-current.png`
- Video: `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/exploratory-live-browser-e-513f4-browser-exploration-harness-chromium/video.webm`

### Critical - Inbox controls lack accessible labels / names

The Inbox page contains an unlabeled visible input and an unnamed select element. This blocks screen-reader users from understanding filter or selection controls.

Evidence:

- Bug report: `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/bugs/critical-accessibility-form-elements-must-have-labels-accessibility-axe-label-https--uk.staging.epcastingportal.com-me.md`
- Bug report: `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/bugs/critical-accessibility-select-element-must-have-an-accessible-name-accessibility-axe-select-name-https--uk.staging.epcastingportal..md`

### High - Keyboard navigation risk on Inbox / Profiles

The accessibility checker reported a keyboard trap and focus disappearance. This needs manual confirmation with a keyboard-only pass, but it is high risk because these pages are primary artist workflows.

Evidence:

- Bug report: `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/bugs/high-accessibility-keyboard-trap-detected-accessibility-keyboard-trap-https--uk.staging.epcastingportal.co.md`
- Bug report: `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/bugs/medium-accessibility-focus-disappears-during-keyboard-navigation-accessibility-focus-disappeared-https--uk.staging.epcastingporta.md`

### Medium - Dashboard route redirects to Profiles

`/my/profiles/dashboard` redirects to `/my/profiles`. This is stable behaviour, but the label "Dashboard" may be misleading if there is no dedicated artist dashboard.

Evidence:

- Section memory: `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/session-memory.json`
- Generated test: `ai-generated-tests/uk-staging-artist-mcp-2026-05-20.generated.spec.ts`

### Medium - Accessibility structure gaps on Inbox / Profiles

The pages are missing a main landmark / single `h1` structure and include links without discernible names. These are broad template-level issues rather than isolated page defects.

Evidence:

- Full report: `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/castingportal-uk-staging-artist-live-1779295115077-castingportal-uk-staging-artist-live-1779295115077-1779295258612.md`

### Low - Responsive visual issues

Mobile/tablet/desktop captures flagged clipped text and overlapping-element candidates on Inbox and Profiles. Manual review is recommended before filing separate UI bugs.

Evidence:

- Mobile Inbox: `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/evidence/visual/https-uk.staging.epcastingportal.com-messages-mobile-current.png`
- Mobile Profiles: `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-mobile-current.png`

## Logs And Traces

- Session memory: `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/session-memory.json`
- Full markdown report: `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/castingportal-uk-staging-artist-live-1779295115077-castingportal-uk-staging-artist-live-1779295115077-1779295258612.md`
- Bug reports: `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/bugs/`
- Screenshots: `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/section-sweep/` and `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/evidence/visual/`
- Video: `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/exploratory-live-browser-e-513f4-browser-exploration-harness-chromium/video.webm`

## Recommended Regression Coverage

- Artist OAuth login lands on Application Hub.
- Primary artist pages render expected titles and do not redirect to login.
- Dashboard route redirect behaviour remains explicit and intentional.
- Inbox year filter and message table remain accessible without destructive actions.
- Static CSS chunks from `js.epcastingportal.com` load without request failures.
- Inbox form controls and selects have accessible names.
- Keyboard-only navigation can reach and leave Inbox / Profiles controls.

## Generated Tests

Reusable promoted tests:

- `ai-generated-tests/uk-staging-artist-mcp-2026-05-20.generated.spec.ts`

Raw harness-generated drafts:

- `ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077/generated-tests/`

Validation performed:

- `npx playwright test ai-generated-tests/uk-staging-artist-mcp-2026-05-20.generated.spec.ts --project='Casting Portal' --list`
- Result: 6 tests discovered, 0 compile/list failures.

## Suggested Improvements

- Add accessible labels to Inbox filters, selects, and icon-only controls.
- Fix or reconfigure static asset delivery for route-level CSS chunks.
- Add `main` landmarks and page-level `h1` headings to authenticated templates.
- Confirm keyboard trap findings manually and add keyboard regression coverage.
- Clarify whether Dashboard should be a real artist overview or rename the link to Profiles.
