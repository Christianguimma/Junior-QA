# Exploratory Session Report

## Summary

- Session: castingportal-dashboard-1779274776377-1779274941658
- Goal: Log in as a UK artist and explore all navigation sections us
- Environment: UK Staging
- Persona: Artist
- Status: stopped
- Started: 2026-05-20T11:02:21.658Z
- Ended: 2026-05-20T11:02:25.084Z
- Steps: 4
- Findings: 48
- Bug reports: 48
- Generated tests: 7
- Observations: 7
- Visited URLs: 3

## Goal

# Autonomous Exploration Directive

## Primary Objective
Log in as a UK artist and explore all navigation sections using mcp server and playwright agents — Diary, Payments, Schedule, Contracts, Inbox — checking for errors, broken links, and permission issues.

## Exploration Tasks (execute in order)
1. Log in as a UK artist and explore all navigation sections using mcp server and playwright agents — Diary, Payments, Schedule, Contracts, Inbox — checking for errors, broken links, and permission issues.

## Target
- URL: https://uk.staging.epcastingportal.com
- Persona: uk_artist_matthew
- Cluster: uk-staging
- Browser: chromium / desktop

## Focus Areas
- diary
- payment
- schedule
- contract
- inbox
- nav
- navigation

## Forbidden Actions
- checkout
- payment
- delete

## Active Capabilities (4)
1. Accessibility audit (WCAG 2.1)
2. Visual capture & screenshot replay
3. Network & API monitoring
4. Playwright test generation

---

## Capability Instructions

### Accessibility audit (WCAG 2.1)
- On every page visited, check for WCAG 2.1 AA violations
- Flag: missing alt text, insufficient colour contrast, unlabelled form inputs, missing ARIA roles
- Test keyboard-only navigation: all interactive elements must be reachable via Tab
- Report each violation as a finding with severity: Critical (A failures), High (AA), Medium (AAA)

### Visual capture & screenshot replay
- Capture a full-page screenshot after every navigation or significant interaction
- Name each screenshot step-NN.png and save to snapshotsDir
- Flag visible layout issues: overlapping elements, truncated text, broken images

### Network & API monitoring
- Intercept all XHR and fetch requests during exploration
- Flag any response with status 4xx or 5xx as a finding
- Flag any API call that takes longer than 2000ms as a performance finding
- Report CORS errors and blocked requests
- Check for API calls leaking sensitive data in request parameters

### Playwright test generation
- For every critical user flow covered, generate a self-contained Playwright test
- Each test must include: navigate → assert → screenshot → cleanup
- Tests must be runnable without manual intervention
- Output test files to the session outputDir

---

## Acceptance Criteria
- [ ] Complete the primary objective: "Log in as a UK artist and explore all navigation sections using mcp server and p…"
- [ ] Verify the "diary" area loads without errors
- [ ] Verify the "payment" area loads without errors
- [ ] Verify the "schedule" area loads without errors
- [ ] Verify the "contract" area loads without errors
- [ ] Verify the "inbox" area loads without errors
- [ ] Verify the "nav" area loads without errors
- [ ] Verify the "navigation" area loads without errors
- [ ] All images have descriptive alt text
- [ ] Form inputs have visible, associated labels
- [ ] No colour contrast failures (4.5:1 minimum for text)
- [ ] Screenshot captured at every step for session replay
- [ ] No broken or missing images reported
- [ ] No unexpected 4xx/5xx API responses
- [ ] All API calls complete within 2 seconds
- [ ] No CORS errors
- [ ] At least one generated test per major flow
- [ ] Generated tests are syntactically valid TypeScript

## Step Budget
Maximum 20 steps total. Allocate steps proportionally across active capabilities.
When all acceptance criteria are met, stop and write the final report.

## Session Memory

- Visited pages: https://uk.staging.epcastingportal.com/messages, https://uk.staging.epcastingportal.com/my/profiles, https://uk.staging.epcastingportal.com/my/profiles#
- Explored pages: Inbox | Entertainment Partners (https://uk.staging.epcastingportal.com/messages), My Profiles | Entertainment Partners (https://uk.staging.epcastingportal.com/my/profiles), My Profiles | Entertainment Partners (https://uk.staging.epcastingportal.com/my/profiles#)
- Clicked elements: 0
- Filled forms: 0
- Submitted forms: 0
- Tested filters: none
- Tested navigation paths: 3
- Failed actions: 0
- Known bugs: 48
- Skipped risky actions: 0
- Pending areas: forms, navigation, console-errors, network-failures
- Successful flows recorded: 1
- Generated test refs: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/generated-tests/castingportal-dashboard-1779274776377-01-successful-flow.generated.spec.ts, /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/generated-tests/castingportal-dashboard-1779274776377-02-navigation-path.generated.spec.ts, /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/generated-tests/castingportal-dashboard-1779274776377-03-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts, /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/generated-tests/castingportal-dashboard-1779274776377-04-bug-explorer-https--uk.staging.epcastingportal.com-m.generated.spec.ts, /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/generated-tests/castingportal-dashboard-1779274776377-05-bug-console-error-step-001-new-console-error-after-a.generated.spec.ts, /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/generated-tests/castingportal-dashboard-1779274776377-06-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts, /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/generated-tests/castingportal-dashboard-1779274776377-07-bug-network-failure-polling-loop-https--uk.staging.e.generated.spec.ts
- Repeated actions prevented: 0
- Stop reason: No safe, non-repeated exploratory action is available.

## Coverage Summary

- Pages visited: 7 (3 unique)
- Interactive elements explored: 0 / 9 (0%)
- Forms encountered: 0
- Forms tested: 0
- Filters tested: 0
- Findings found: 48
- Blocked flows: 0
- Explored areas: navigation, successful-flows, console-errors, network-failures
- Unexplored areas: forms

## Observations

| Step | Phase | URL | Title | Visible Text Summary | Elements | Buttons | Links | Inputs | Forms | Console Errors | Failed Requests | Screenshot |
| --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| step-001 | before | https://uk.staging.epcastingportal.com/messages | Inbox \| Entertainment Partners | Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox Your Inbox Showing messages from 2026 2025 2024 2023 2022 2021 2020 2019 2018 2017 Inbox Archive From Subject Received Atmecs UK - DO NOT USE Please sign agreem | 20 | 7 | 11 | 2 | 0 | 0 | 0 | [screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| step-001 | after | https://uk.staging.epcastingportal.com/my/profiles | My Profiles \| Entertainment Partners | Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox EP UK Ltd is registered in England and Wales, company no. 08667465. Registered office: 1010 Eskdale Road, Winnersh Triangle, Wokingham, United Kingdom, RG41 5TS | 11 | 0 | 11 | 0 | 0 | 1 | 1 | [screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| step-002 | before | https://uk.staging.epcastingportal.com/my/profiles | My Profiles \| Entertainment Partners | Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Profiles Profiles (1) Manage Active NO PHOTO Matthew Preston 3476729 Atmecs UK - DO NOT USE EP UK Ltd is registered in England and Wales, company no. 0866746 | 14 | 0 | 14 | 0 | 0 | 3 | 3 | [screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| step-002 | after | https://uk.staging.epcastingportal.com/my/profiles# | My Profiles \| Entertainment Partners | Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Profiles Profiles (1) Manage Active NO PHOTO Matthew Preston 3476729 Atmecs UK - DO NOT USE EP UK Ltd is registered in England and Wales, company no. 0866746 | 14 | 0 | 14 | 0 | 0 | 5 | 5 | [screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| step-003 | before | https://uk.staging.epcastingportal.com/my/profiles# | My Profiles \| Entertainment Partners | Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Profiles Profiles (1) Manage Active NO PHOTO Matthew Preston 3476729 Atmecs UK - DO NOT USE EP UK Ltd is registered in England and Wales, company no. 0866746 | 14 | 0 | 14 | 0 | 0 | 7 | 7 | [screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| step-003 | after | https://uk.staging.epcastingportal.com/my/profiles | My Profiles \| Entertainment Partners | Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Profiles Profiles (1) Manage Active NO PHOTO Matthew Preston 3476729 Atmecs UK - DO NOT USE EP UK Ltd is registered in England and Wales, company no. 0866746 | 14 | 0 | 14 | 0 | 0 | 9 | 9 | [screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| step-004 | before | https://uk.staging.epcastingportal.com/my/profiles | My Profiles \| Entertainment Partners | Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Profiles Profiles (1) Manage Active NO PHOTO Matthew Preston 3476729 Atmecs UK - DO NOT USE EP UK Ltd is registered in England and Wales, company no. 0866746 | 14 | 0 | 14 | 0 | 0 | 11 | 11 | [screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |

## Findings Summary

| Severity | Category | Type | Title | URL | Agent | Bug Report | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| High | Accessibility | accessibility | Form input without label | https://uk.staging.epcastingportal.com/messages |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-form-input-without-label-accessibility-input-without-label-https--uk.staging.epcastingpor.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/messages |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/messages |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Critical | Accessibility | accessibility | Form elements must have labels | https://uk.staging.epcastingportal.com/messages |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/critical-accessibility-form-elements-must-have-labels-accessibility-axe-label-https--uk.staging.epcastingportal.com-me.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| High | Accessibility | accessibility | Links must have discernible text | https://uk.staging.epcastingportal.com/messages |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-links-must-have-discernible-text-accessibility-axe-link-name-https--uk.staging.epcastingportal.co.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Critical | Accessibility | accessibility | Select element must have an accessible name | https://uk.staging.epcastingportal.com/messages |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/critical-accessibility-select-element-must-have-an-accessible-name-accessibility-axe-select-name-https--uk.staging.epcastingportal..md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing accessible name | https://uk.staging.epcastingportal.com/messages | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-missing-accessible-name-accessibility-missing-accessible-name-https--uk.staging.epcastin.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Medium | Accessibility | accessibility | Link without useful text | https://uk.staging.epcastingportal.com/messages | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-link-without-useful-text-accessibility-link-without-useful-text-https--uk.staging.epcasti.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing level 1 heading | https://uk.staging.epcastingportal.com/messages | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-missing-level-1-heading-accessibility-heading-structure-https--uk.staging.epcastingporta.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Medium | Accessibility | accessibility | Possible low contrast text | https://uk.staging.epcastingportal.com/messages | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-possible-low-contrast-text-accessibility-low-contrast-https--uk.staging.epcastingportal.com.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Low | Accessibility | accessibility | Table header text should not be empty | https://uk.staging.epcastingportal.com/messages | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/low-accessibility-table-header-text-should-not-be-empty-accessibility-axe-empty-table-header-https--uk.staging.epcasting.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Medium | Accessibility | accessibility | Page should contain a level-one heading | https://uk.staging.epcastingportal.com/messages | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-page-should-contain-a-level-one-heading-accessibility-axe-page-has-heading-one-https--uk.staging.epcasti.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/messages | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Low | Visual | visual-anomaly | Overlapping elements detected | https://uk.staging.epcastingportal.com/messages | VisualAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/low-visual-overlapping-elements-detected-visual-anomaly-overlapping-elements-desktop-https--uk.staging.ep.md) | [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| High | Console Error | console-error | Console error detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-console-error-console-error-detected-console-error-failed-to-load-resource--net-err-failed.md) |  |
| Medium | Network Error | network-failure | Blocked network request detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-network-error-blocked-network-request-detected-network-failure-blocked-request-https--uk.staging.epcastingporta.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing accessible name | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-missing-accessible-name-accessibility-missing-accessible-name-https--uk.staging.epcastin.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Link without useful text | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-link-without-useful-text-accessibility-link-without-useful-text-https--uk.staging.epcasti.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing main landmark | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-missing-main-landmark-accessibility-missing-landmark-https--uk.staging.epcastingportal.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Possible low contrast text | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-possible-low-contrast-text-accessibility-low-contrast-https--uk.staging.epcastingportal.com.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Document should have one main landmark | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-document-should-have-one-main-landmark-accessibility-axe-landmark-one-main-https--uk.staging.epcastingp.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Links must have discernible text | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-links-must-have-discernible-text-accessibility-axe-link-name-https--uk.staging.epcastingportal.co.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | <ul> and <ol> must only directly contain <li>, <script> or <template> elements | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-ul-and-ol-must-only-directly-contain-li-script-or-template-eleme-accessibility-axe-list-https--uk.staging.epcastingportal.com-my.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Low | Visual | visual-anomaly | Overlapping elements detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/low-visual-overlapping-elements-detected-visual-anomaly-overlapping-elements-desktop-https--uk.staging.ep.md) | [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Functional | flow-failure | Functional risk detected during exploration | https://uk.staging.epcastingportal.com/my/profiles | ExplorerAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-functional-functional-risk-detected-during-exploration-explorer-https--uk.staging.epcastingportal.com-my-profiles-funct.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Console Error | console-error | New console error after action | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-console-error-new-console-error-after-action-console-error-step-001-new-console-error-after-action.md) | [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png), [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Network Error | network-failure | Blocked network request detected | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-network-error-blocked-network-request-detected-network-failure-blocked-request-https--uk.staging.epcastingporta.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Network Error | network-failure | Repeated polling loop detected | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-network-error-repeated-polling-loop-detected-network-failure-polling-loop-https--uk.staging.epcastingportal.c.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing accessible name | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-missing-accessible-name-accessibility-missing-accessible-name-https--uk.staging.epcastin.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Link without useful text | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-link-without-useful-text-accessibility-link-without-useful-text-https--uk.staging.epcasti.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing main landmark | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-missing-main-landmark-accessibility-missing-landmark-https--uk.staging.epcastingportal.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Possible low contrast text | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-possible-low-contrast-text-accessibility-low-contrast-https--uk.staging.epcastingportal.com.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Document should have one main landmark | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-document-should-have-one-main-landmark-accessibility-axe-landmark-one-main-https--uk.staging.epcastingp.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Links must have discernible text | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-links-must-have-discernible-text-accessibility-axe-link-name-https--uk.staging.epcastingportal.co.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | <ul> and <ol> must only directly contain <li>, <script> or <template> elements | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-ul-and-ol-must-only-directly-contain-li-script-or-template-eleme-accessibility-axe-list-https--uk.staging.epcastingportal.com-my.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Low | Visual | visual-anomaly | Overlapping elements detected | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/low-visual-overlapping-elements-detected-visual-anomaly-overlapping-elements-desktop-https--uk.staging.ep.md) | [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Network Error | network-failure | Unexpected redirect detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-network-error-unexpected-redirect-detected-network-failure-unexpected-redirect-https--uk.staging.epcastingp.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Network Error | network-failure | Repeated polling loop detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-network-error-repeated-polling-loop-detected-network-failure-polling-loop-https--uk.staging.epcastingportal.c.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Functional | loop-detected | Repeated exploration loop detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-functional-repeated-exploration-loop-detected-loop-detected-https--uk.staging.epcastingportal.com-my-profiles.md) |  |
| High | Functional | flow-failure | Flow degraded on https://uk.staging.epcastingportal.com/my/profiles# | https://uk.staging.epcastingportal.com/my/profiles# | NetworkAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-functional-flow-degraded-on-https-uk.staging.epcastingportal.com-my-profile-flow-degraded-https-uk.staging.epcastingportal.com-my-profiles.md) |  |

## Multi-Agent Collaboration

- Schedule mode: parallel
- Focus: full
- Active agents: ExplorerAgent, AccessibilityAgent, NetworkAgent, VisualAgent, TestGeneratorAgent
- Messages exchanged: 116
- Escalated critical findings: 0

### Findings by agent

- **AccessibilityAgent**: 7 finding(s)
- **VisualAgent**: 1 finding(s)
- **ExplorerAgent**: 1 finding(s)
- **NetworkAgent**: 0 finding(s)

### Agent coverage

| Agent | Tasks run | Findings contributed | Last task |
| --- | ---: | ---: | --- |
| ExplorerAgent | 7 | 6 | Explore user flows and functional risks |
| AccessibilityAgent | 81 | 81 | WCAG and keyboard accessibility audit |
| NetworkAgent | 13 | 12 | Monitor API health and performance |
| VisualAgent | 7 | 7 | Visual layout and regression checks |
| TestGeneratorAgent | 7 | 0 | Convert verified flows into Playwright tests |
| ReportAgent | 0 | 0 |  |

### Conflicts resolved

| Flow | Agents | Final status | Resolution |
| --- | --- | --- | --- |
| https://uk.staging.epcastingportal.com/my/profiles | ExplorerAgent, AccessibilityAgent, NetworkAgent, VisualAgent, TestGeneratorAgent | failed | Functional or network failures detected — flow marked as failed. |
| https://uk.staging.epcastingportal.com/my/profiles# | ExplorerAgent, AccessibilityAgent, NetworkAgent, VisualAgent, TestGeneratorAgent | degraded | ExplorerAgent reported flow as passed but NetworkAgent detected hidden API failures. Flow marked as degraded. |
| /my/profiles | ExplorerAgent, AccessibilityAgent, NetworkAgent, VisualAgent, TestGeneratorAgent | failed | Functional or network failures detected — flow marked as failed. |

### Recommendations

- Merged 31 unique findings (0 duplicates skipped).
- Functional or network failures detected — flow marked as failed.
- ExplorerAgent reported flow as passed but NetworkAgent detected hidden API failures. Flow marked as degraded.
- Functional or network failures detected — flow marked as failed.
- AccessibilityAgent: 7 finding(s)
- VisualAgent: 1 finding(s)
- ExplorerAgent: 1 finding(s)
- NetworkAgent: 0 finding(s)

### Merged findings (deduplicated)

| Severity | Category | Type | Title | URL | Agent | Bug Report | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| High | Accessibility | accessibility | Form input without label | https://uk.staging.epcastingportal.com/messages |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-form-input-without-label-accessibility-input-without-label-https--uk.staging.epcastingpor.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/messages |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/messages |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Critical | Accessibility | accessibility | Form elements must have labels | https://uk.staging.epcastingportal.com/messages |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/critical-accessibility-form-elements-must-have-labels-accessibility-axe-label-https--uk.staging.epcastingportal.com-me.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| High | Accessibility | accessibility | Links must have discernible text | https://uk.staging.epcastingportal.com/messages |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-links-must-have-discernible-text-accessibility-axe-link-name-https--uk.staging.epcastingportal.co.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Critical | Accessibility | accessibility | Select element must have an accessible name | https://uk.staging.epcastingportal.com/messages |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/critical-accessibility-select-element-must-have-an-accessible-name-accessibility-axe-select-name-https--uk.staging.epcastingportal..md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing accessible name | https://uk.staging.epcastingportal.com/messages | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-missing-accessible-name-accessibility-missing-accessible-name-https--uk.staging.epcastin.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Medium | Accessibility | accessibility | Link without useful text | https://uk.staging.epcastingportal.com/messages | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-link-without-useful-text-accessibility-link-without-useful-text-https--uk.staging.epcasti.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing level 1 heading | https://uk.staging.epcastingportal.com/messages | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-missing-level-1-heading-accessibility-heading-structure-https--uk.staging.epcastingporta.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Medium | Accessibility | accessibility | Possible low contrast text | https://uk.staging.epcastingportal.com/messages | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-possible-low-contrast-text-accessibility-low-contrast-https--uk.staging.epcastingportal.com.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Low | Accessibility | accessibility | Table header text should not be empty | https://uk.staging.epcastingportal.com/messages | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/low-accessibility-table-header-text-should-not-be-empty-accessibility-axe-empty-table-header-https--uk.staging.epcasting.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Medium | Accessibility | accessibility | Page should contain a level-one heading | https://uk.staging.epcastingportal.com/messages | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-page-should-contain-a-level-one-heading-accessibility-axe-page-has-heading-one-https--uk.staging.epcasti.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/messages | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| Low | Visual | visual-anomaly | Overlapping elements detected | https://uk.staging.epcastingportal.com/messages | VisualAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/low-visual-overlapping-elements-detected-visual-anomaly-overlapping-elements-desktop-https--uk.staging.ep.md) | [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) |
| High | Console Error | console-error | Console error detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-console-error-console-error-detected-console-error-failed-to-load-resource--net-err-failed.md) |  |
| Medium | Network Error | network-failure | Blocked network request detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-network-error-blocked-network-request-detected-network-failure-blocked-request-https--uk.staging.epcastingporta.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing accessible name | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-missing-accessible-name-accessibility-missing-accessible-name-https--uk.staging.epcastin.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Link without useful text | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-link-without-useful-text-accessibility-link-without-useful-text-https--uk.staging.epcasti.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing main landmark | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-missing-main-landmark-accessibility-missing-landmark-https--uk.staging.epcastingportal.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Possible low contrast text | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-possible-low-contrast-text-accessibility-low-contrast-https--uk.staging.epcastingportal.com.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Document should have one main landmark | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-document-should-have-one-main-landmark-accessibility-axe-landmark-one-main-https--uk.staging.epcastingp.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Links must have discernible text | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-links-must-have-discernible-text-accessibility-axe-link-name-https--uk.staging.epcastingportal.co.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | <ul> and <ol> must only directly contain <li>, <script> or <template> elements | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-ul-and-ol-must-only-directly-contain-li-script-or-template-eleme-accessibility-axe-list-https--uk.staging.epcastingportal.com-my.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Low | Visual | visual-anomaly | Overlapping elements detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/low-visual-overlapping-elements-detected-visual-anomaly-overlapping-elements-desktop-https--uk.staging.ep.md) | [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Functional | flow-failure | Functional risk detected during exploration | https://uk.staging.epcastingportal.com/my/profiles | ExplorerAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-functional-functional-risk-detected-during-exploration-explorer-https--uk.staging.epcastingportal.com-my-profiles-funct.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Console Error | console-error | New console error after action | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-console-error-new-console-error-after-action-console-error-step-001-new-console-error-after-action.md) | [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png), [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Network Error | network-failure | Blocked network request detected | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-network-error-blocked-network-request-detected-network-failure-blocked-request-https--uk.staging.epcastingporta.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Network Error | network-failure | Repeated polling loop detected | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-network-error-repeated-polling-loop-detected-network-failure-polling-loop-https--uk.staging.epcastingportal.c.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing accessible name | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-missing-accessible-name-accessibility-missing-accessible-name-https--uk.staging.epcastin.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Link without useful text | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-link-without-useful-text-accessibility-link-without-useful-text-https--uk.staging.epcasti.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing main landmark | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-missing-main-landmark-accessibility-missing-landmark-https--uk.staging.epcastingportal.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Possible low contrast text | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-possible-low-contrast-text-accessibility-low-contrast-https--uk.staging.epcastingportal.com.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Document should have one main landmark | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-document-should-have-one-main-landmark-accessibility-axe-landmark-one-main-https--uk.staging.epcastingp.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Links must have discernible text | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-links-must-have-discernible-text-accessibility-axe-link-name-https--uk.staging.epcastingportal.co.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | <ul> and <ol> must only directly contain <li>, <script> or <template> elements | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-accessibility-ul-and-ol-must-only-directly-contain-li-script-or-template-eleme-accessibility-axe-list-https--uk.staging.epcastingportal.com-my.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Low | Visual | visual-anomaly | Overlapping elements detected | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/low-visual-overlapping-elements-detected-visual-anomaly-overlapping-elements-desktop-https--uk.staging.ep.md) | [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Network Error | network-failure | Unexpected redirect detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-network-error-unexpected-redirect-detected-network-failure-unexpected-redirect-https--uk.staging.epcastingp.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Network Error | network-failure | Repeated polling loop detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/medium-network-error-repeated-polling-loop-detected-network-failure-polling-loop-https--uk.staging.epcastingportal.c.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Functional | loop-detected | Repeated exploration loop detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-functional-repeated-exploration-loop-detected-loop-detected-https--uk.staging.epcastingportal.com-my-profiles.md) |  |
| High | Functional | flow-failure | Flow degraded on https://uk.staging.epcastingportal.com/my/profiles# | https://uk.staging.epcastingportal.com/my/profiles# | NetworkAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/bugs/high-functional-flow-degraded-on-https-uk.staging.epcastingportal.com-my-profile-flow-degraded-https-uk.staging.epcastingportal.com-my-profiles.md) |  |


## Accessibility Summary

- Total accessibility issues: 35
- Severity breakdown: critical 2, high 12, medium 20, low 1
- Affected pages: https://uk.staging.epcastingportal.com/messages, https://uk.staging.epcastingportal.com/my/profiles, https://uk.staging.epcastingportal.com/my/profiles#
- WCAG references: WCAG 2.2 1.3.1 Info and Relationships, wcag2aa, wcag2a, WCAG 2.2 4.1.2 Name, Role, Value, WCAG 2.2 2.4.4 Link Purpose (In Context), WCAG 2.2 1.4.3 Contrast (Minimum), cat.name-role-value, cat.semantics, cat.keyboard
- Keyboard trap detected: no
- Repeated actions prevented: 0

| Title | Severity | WCAG | Selector | Role | Recommendation | Screenshot |
| --- | --- | --- | --- | --- | --- | --- |
| Form input without label | High | WCAG 2.2 1.3.1 Info and Relationships | input | input | Associate the control with a label element or provide aria-label / aria-labelledby. | yes |
| Elements must meet minimum color contrast ratio thresholds | High | wcag2aa | .help-block |  | Elements must meet minimum color contrast ratio thresholds | yes |
| Elements must meet minimum color contrast ratio thresholds | High | wcag2aa | .footer-smallprint > p |  | Elements must meet minimum color contrast ratio thresholds | yes |
| Form elements must have labels | Critical | wcag2a | input |  | Form elements must have labels | yes |
| Links must have discernible text | High | wcag2a | .dropdown-toggle |  | Links must have discernible text | yes |
| Select element must have an accessible name | Critical | wcag2a | select |  | Select element must have an accessible name | yes |
| Missing accessible name | Medium | WCAG 2.2 4.1.2 Name, Role, Value | a | a | Provide visible text, aria-label, aria-labelledby, or an associated label element. | yes |
| Link without useful text | Medium | WCAG 2.2 2.4.4 Link Purpose (In Context) | a | link | Use descriptive link text that explains the destination or action. | yes |
| Missing level 1 heading | Medium | WCAG 2.2 1.3.1 Info and Relationships |  |  | Add a single descriptive h1 that identifies the main page topic. | yes |
| Possible low contrast text | Medium | WCAG 2.2 1.4.3 Contrast (Minimum) | nav |  | Increase foreground/background contrast for body text. | yes |
| Table header text should not be empty | Low | cat.name-role-value | th:nth-child(1) |  | Table header text should not be empty | yes |
| Page should contain a level-one heading | Medium | cat.semantics | html |  | Page should contain a level-one heading | yes |
| All page content should be contained by landmarks | Medium | cat.keyboard | .footer |  | All page content should be contained by landmarks | yes |
| Missing accessible name | Medium | WCAG 2.2 4.1.2 Name, Role, Value | a | a | Provide visible text, aria-label, aria-labelledby, or an associated label element. | yes |
| Link without useful text | Medium | WCAG 2.2 2.4.4 Link Purpose (In Context) | a | link | Use descriptive link text that explains the destination or action. | yes |
| Missing main landmark | Medium | WCAG 2.2 1.3.1 Info and Relationships |  |  | Wrap primary content in <main> or role="main". | yes |
| Possible low contrast text | Medium | WCAG 2.2 1.4.3 Contrast (Minimum) | nav |  | Increase foreground/background contrast for body text. | yes |
| Elements must meet minimum color contrast ratio thresholds | High | wcag2aa | .views-profile-styles-MyProfilesPage__attachment-empty___eQJ3I > span |  | Elements must meet minimum color contrast ratio thresholds | yes |
| Elements must meet minimum color contrast ratio thresholds | High | wcag2aa | .footer-smallprint > p |  | Elements must meet minimum color contrast ratio thresholds | yes |
| Document should have one main landmark | Medium | cat.semantics | html |  | Document should have one main landmark | yes |
| Links must have discernible text | High | wcag2a | .dropdown-toggle |  | Links must have discernible text | yes |
| <ul> and <ol> must only directly contain <li>, <script> or <template> elements | High | wcag2a | .nav-tabs |  | <ul> and <ol> must only directly contain <li>, <script> or <template> elements | yes |
| All page content should be contained by landmarks | Medium | cat.keyboard | .content |  | All page content should be contained by landmarks | yes |
| All page content should be contained by landmarks | Medium | cat.keyboard | .footer |  | All page content should be contained by landmarks | yes |
| Missing accessible name | Medium | WCAG 2.2 4.1.2 Name, Role, Value | a | a | Provide visible text, aria-label, aria-labelledby, or an associated label element. | yes |
| Link without useful text | Medium | WCAG 2.2 2.4.4 Link Purpose (In Context) | a | link | Use descriptive link text that explains the destination or action. | yes |
| Missing main landmark | Medium | WCAG 2.2 1.3.1 Info and Relationships |  |  | Wrap primary content in <main> or role="main". | yes |
| Possible low contrast text | Medium | WCAG 2.2 1.4.3 Contrast (Minimum) | nav |  | Increase foreground/background contrast for body text. | yes |
| Elements must meet minimum color contrast ratio thresholds | High | wcag2aa | .views-profile-styles-MyProfilesPage__attachment-empty___eQJ3I > span |  | Elements must meet minimum color contrast ratio thresholds | yes |
| Elements must meet minimum color contrast ratio thresholds | High | wcag2aa | .footer-smallprint > p |  | Elements must meet minimum color contrast ratio thresholds | yes |
| Document should have one main landmark | Medium | cat.semantics | html |  | Document should have one main landmark | yes |
| Links must have discernible text | High | wcag2a | .dropdown-toggle |  | Links must have discernible text | yes |
| <ul> and <ol> must only directly contain <li>, <script> or <template> elements | High | wcag2a | .nav-tabs |  | <ul> and <ol> must only directly contain <li>, <script> or <template> elements | yes |
| All page content should be contained by landmarks | Medium | cat.keyboard | .content |  | All page content should be contained by landmarks | yes |
| All page content should be contained by landmarks | Medium | cat.keyboard | .footer |  | All page content should be contained by landmarks | yes |


## Network Summary

- Total network/API issues: 5
- Severity breakdown: critical 0, high 0, medium 5, low 0
- Failed requests captured: 11
- Slow requests captured: 0
- Status code summary: 200: 56, 302: 1, failed: 11
- Impacted user actions: navigate Profiles, navigate https://uk.staging.epcastingportal.com/my/profiles#, navigate Dashboard
- Polling loops: GET:https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css, GET:https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_profile_containers_MyProfilesPage_tsx.css

| Title | Severity | Classification | Method | URL | Response Time | Recommendation |
| --- | --- | --- | --- | --- | --- | --- |
| Blocked network request detected | Medium | blocked-request | GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css |  | Check browser extensions, CSP, mixed content, and network policies. |
| Blocked network request detected | Medium | blocked-request | GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css |  | Check browser extensions, CSP, mixed content, and network policies. |
| Repeated polling loop detected | Medium | polling-loop | GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css |  | Reduce polling frequency or use push updates. |
| Unexpected redirect detected | Medium | unexpected-redirect | GET | https://uk.staging.epcastingportal.com/my/profiles/dashboard | 73ms | Confirm redirect targets and auth middleware behavior. |
| Repeated polling loop detected | Medium | polling-loop | GET | https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css |  | Reduce polling frequency or use push updates. |


## Environment and Persona Context

- Environment: UK Staging
- Persona: Artist
- API environment: uk-staging
- Locale: en-GB
- Timezone: Europe/London
- Test data mode: fixture
- Permissions observed: read, write, signup
- Feature flags configured: none
- Feature flags detected in UI: none
- Environment-blocked actions: 0
- Persona-blocked actions: 0

### Blocked actions due to safety policy

No actions were blocked by environment or persona safety rules.


## AI Reasoning Summary

- Current strategy: authentication-focused
- Reasoning traces: 4
- Hypotheses: 0
- Last replan: Critical findings present; intensify investigation around unstable areas.

### Strategies used

- navigation-focused (Initial strategy selected for session start.)
- stress-exploration (Critical findings present; intensify investigation around unstable areas.)
- stress-exploration (Critical findings present; intensify investigation around unstable areas.)
- stress-exploration (Critical findings present; intensify investigation around unstable areas.)
- stress-exploration (Critical findings present; intensify investigation around unstable areas.)

### Recent reasoning traces

- **authentication-focused** (confidence 55%): LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found
- **authentication-focused** (confidence 55%): LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found
- **authentication-focused** (confidence 55%): LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found
- **authentication-focused** (confidence 55%): LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found

### Action decision explanations

- Plan plan-001: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found (risk: medium, confidence 87%)
- Plan plan-002: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found (risk: medium, confidence 87%)
- Plan plan-003: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found (risk: medium, confidence 87%)

### Hypotheses tested

No hypotheses were recorded.






## Visual Summary

- Total visual/responsive issues: 3
- Viewport captures: 7
- Affected pages: https://uk.staging.epcastingportal.com/messages, https://uk.staging.epcastingportal.com/my/profiles, https://uk.staging.epcastingportal.com/my/profiles#

### Screenshots by viewport

- desktop (1440x900): /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png
- desktop (1440x900): /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
- desktop (1440x900): /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
- desktop (1440x900): /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
- desktop (1440x900): /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
- desktop (1440x900): /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
- desktop (1440x900): /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png

### Visual diffs

No visual diffs exceeded the configured threshold.

### Detected layout issues

| Title | Severity | Viewport | Issue | Selector | Recommendation | Screenshot |
| --- | --- | --- | --- | --- | --- | --- |
| Overlapping elements detected | Low | desktop | overlapping-elements | html | Adjust spacing, z-index, or responsive layout rules to prevent overlap. | yes |
| Overlapping elements detected | Low | desktop | overlapping-elements | html | Adjust spacing, z-index, or responsive layout rules to prevent overlap. | yes |
| Overlapping elements detected | Low | desktop | overlapping-elements | html | Adjust spacing, z-index, or responsive layout rules to prevent overlap. | yes |




## Reproduction Steps

### Form input without label

Severity: High

Category: Accessibility

A visible form control is not associated with an accessible label.

1. Open https://uk.staging.epcastingportal.com/messages
2. Inspect input.

Suspected root cause: Associate the control with a label element or provide aria-label / aria-labelledby.


### Elements must meet minimum color contrast ratio thresholds

Severity: High

Category: Accessibility

Fix any of the following:
  Element has insufficient color contrast of 4.46 (foreground color: #737373, background color: #f8f8f8, font size: 11.3pt (15px), font weight: normal). Expected contrast ratio of 4.5:1

1. Open https://uk.staging.epcastingportal.com/messages
2. Inspect .help-block.

Suspected root cause: Elements must meet minimum color contrast ratio thresholds


### Elements must meet minimum color contrast ratio thresholds

Severity: High

Category: Accessibility

Fix any of the following:
  Element has insufficient color contrast of 3.39 (foreground color: #777777, background color: #e0e0e0, font size: 6.8pt (9px), font weight: normal). Expected contrast ratio of 4.5:1

1. Open https://uk.staging.epcastingportal.com/messages
2. Inspect .footer-smallprint > p.

Suspected root cause: Elements must meet minimum color contrast ratio thresholds


### Form elements must have labels

Severity: Critical

Category: Accessibility

Fix any of the following:
  Element does not have an implicit (wrapped) <label>
  Element does not have an explicit <label>
  aria-label attribute does not exist or is empty
  aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
  Element has no title attribute
  Element has no placeholder attribute
  Element's default semantics were not overridden with role="none" or role="presentation"

1. Open https://uk.staging.epcastingportal.com/messages
2. Inspect input.

Suspected root cause: Form elements must have labels


### Links must have discernible text

Severity: High

Category: Accessibility

Fix all of the following:
  Element is in tab order and does not have accessible text

Fix any of the following:
  Element does not have text that is visible to screen readers
  aria-label attribute does not exist or is empty
  aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
  Element has no title attribute

1. Open https://uk.staging.epcastingportal.com/messages
2. Inspect .dropdown-toggle.

Suspected root cause: Links must have discernible text


### Select element must have an accessible name

Severity: Critical

Category: Accessibility

Fix any of the following:
  Element does not have an implicit (wrapped) <label>
  Element does not have an explicit <label>
  aria-label attribute does not exist or is empty
  aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
  Element has no title attribute
  Element's default semantics were not overridden with role="none" or role="presentation"

1. Open https://uk.staging.epcastingportal.com/messages
2. Inspect select.

Suspected root cause: Select element must have an accessible name


### Missing accessible name

Severity: Medium

Category: Accessibility

Visible a has no meaningful accessible name.

1. Open https://uk.staging.epcastingportal.com/messages
2. Inspect a.

Suspected root cause: Provide visible text, aria-label, aria-labelledby, or an associated label element.


### Link without useful text

Severity: Medium

Category: Accessibility

Link "a" does not provide descriptive link text.

1. Open https://uk.staging.epcastingportal.com/messages
2. Inspect a.

Suspected root cause: Use descriptive link text that explains the destination or action.


### Missing level 1 heading

Severity: Medium

Category: Accessibility

The page does not expose an h1 or aria-level="1" heading.

1. Open https://uk.staging.epcastingportal.com/messages
2. Review the affected control with assistive technology or keyboard-only navigation.

Suspected root cause: Add a single descriptive h1 that identifies the main page topic.


### Possible low contrast text

Severity: Medium

Category: Accessibility

Text may not meet 4.5:1 contrast (1.30:1 estimated).

1. Open https://uk.staging.epcastingportal.com/messages
2. Inspect nav.

Suspected root cause: Increase foreground/background contrast for body text.


### Table header text should not be empty

Severity: Low

Category: Accessibility

Fix any of the following:
  Element does not have text that is visible to screen readers

1. Open https://uk.staging.epcastingportal.com/messages
2. Inspect th:nth-child(1).

Suspected root cause: Table header text should not be empty


### Page should contain a level-one heading

Severity: Medium

Category: Accessibility

Fix all of the following:
  Page must have a level-one heading

1. Open https://uk.staging.epcastingportal.com/messages
2. Inspect html.

Suspected root cause: Page should contain a level-one heading


### All page content should be contained by landmarks

Severity: Medium

Category: Accessibility

Fix any of the following:
  Some page content is not contained by landmarks

1. Open https://uk.staging.epcastingportal.com/messages
2. Inspect .footer.

Suspected root cause: All page content should be contained by landmarks


### Overlapping elements detected

Severity: Low

Category: Visual

Elements html and body overlap in the desktop layout.

1. Open https://uk.staging.epcastingportal.com/messages
2. Review layout at desktop viewport.
3. Inspect html.

Suspected root cause: Elements html and body overlap in the desktop layout.


### Console error detected

Severity: High

Category: Console Error

Failed to load resource: net::ERR_FAILED

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Check browser console output.

Suspected root cause: https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css:0


### Blocked network request detected

Severity: Medium

Category: Network Error

GET https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css (net::ERR_FAILED, unknown duration).

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Reproduce the user interaction that triggered the request.
3. Observe GET https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css.

Suspected root cause: net::ERR_FAILED


### Missing accessible name

Severity: Medium

Category: Accessibility

Visible a has no meaningful accessible name.

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Inspect a.

Suspected root cause: Provide visible text, aria-label, aria-labelledby, or an associated label element.


### Link without useful text

Severity: Medium

Category: Accessibility

Link "a" does not provide descriptive link text.

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Inspect a.

Suspected root cause: Use descriptive link text that explains the destination or action.


### Missing main landmark

Severity: Medium

Category: Accessibility

The page does not expose a main landmark for screen reader navigation.

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Review the affected control with assistive technology or keyboard-only navigation.

Suspected root cause: Wrap primary content in <main> or role="main".


### Possible low contrast text

Severity: Medium

Category: Accessibility

Text may not meet 4.5:1 contrast (1.30:1 estimated).

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Inspect nav.

Suspected root cause: Increase foreground/background contrast for body text.


### Elements must meet minimum color contrast ratio thresholds

Severity: High

Category: Accessibility

Fix any of the following:
  Element has insufficient color contrast of 2.51 (foreground color: #979797, background color: #eeeeee, font size: 16.9pt (22.5px), font weight: normal). Expected contrast ratio of 4.5:1

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Inspect .views-profile-styles-MyProfilesPage__attachment-empty___eQJ3I > span.

Suspected root cause: Elements must meet minimum color contrast ratio thresholds


### Elements must meet minimum color contrast ratio thresholds

Severity: High

Category: Accessibility

Fix any of the following:
  Element has insufficient color contrast of 3.39 (foreground color: #777777, background color: #e0e0e0, font size: 6.8pt (9px), font weight: normal). Expected contrast ratio of 4.5:1

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Inspect .footer-smallprint > p.

Suspected root cause: Elements must meet minimum color contrast ratio thresholds


### Document should have one main landmark

Severity: Medium

Category: Accessibility

Fix all of the following:
  Document does not have a main landmark

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Inspect html.

Suspected root cause: Document should have one main landmark


### Links must have discernible text

Severity: High

Category: Accessibility

Fix all of the following:
  Element is in tab order and does not have accessible text

Fix any of the following:
  Element does not have text that is visible to screen readers
  aria-label attribute does not exist or is empty
  aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
  Element has no title attribute

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Inspect .dropdown-toggle.

Suspected root cause: Links must have discernible text


### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

Severity: High

Category: Accessibility

Fix all of the following:
  List element has direct children that are not allowed: [role=presentation]

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Inspect .nav-tabs.

Suspected root cause: <ul> and <ol> must only directly contain <li>, <script> or <template> elements


### All page content should be contained by landmarks

Severity: Medium

Category: Accessibility

Fix any of the following:
  Some page content is not contained by landmarks

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Inspect .content.

Suspected root cause: All page content should be contained by landmarks


### All page content should be contained by landmarks

Severity: Medium

Category: Accessibility

Fix any of the following:
  Some page content is not contained by landmarks

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Inspect .footer.

Suspected root cause: All page content should be contained by landmarks


### Overlapping elements detected

Severity: Low

Category: Visual

Elements html and body overlap in the desktop layout.

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Review layout at desktop viewport.
3. Inspect html.

Suspected root cause: Elements html and body overlap in the desktop layout.


### Functional risk detected during exploration

Severity: Medium

Category: Functional

Console errors, page errors, or inert navigation were observed on this route.

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Review console and interactive elements.


### New console error after action

Severity: High

Category: Console Error

Failed to load resource: net::ERR_FAILED

1. Open https://uk.staging.epcastingportal.com/messages
2. Execute navigate on Profiles.
3. Compare the before and after observations.

Suspected root cause: https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css:0


### Blocked network request detected

Severity: Medium

Category: Network Error

GET https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css (net::ERR_FAILED, unknown duration).

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Reproduce the user interaction that triggered the request.
3. Observe GET https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css.

Suspected root cause: net::ERR_FAILED


### Repeated polling loop detected

Severity: Medium

Category: Network Error

Repeated requests detected for GET:https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css.

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Reproduce the user interaction that triggered the request.
3. Observe GET https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css.

Suspected root cause: Client polling interval may be too aggressive.


### Missing accessible name

Severity: Medium

Category: Accessibility

Visible a has no meaningful accessible name.

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Inspect a.

Suspected root cause: Provide visible text, aria-label, aria-labelledby, or an associated label element.


### Link without useful text

Severity: Medium

Category: Accessibility

Link "a" does not provide descriptive link text.

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Inspect a.

Suspected root cause: Use descriptive link text that explains the destination or action.


### Missing main landmark

Severity: Medium

Category: Accessibility

The page does not expose a main landmark for screen reader navigation.

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Review the affected control with assistive technology or keyboard-only navigation.

Suspected root cause: Wrap primary content in <main> or role="main".


### Possible low contrast text

Severity: Medium

Category: Accessibility

Text may not meet 4.5:1 contrast (1.30:1 estimated).

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Inspect nav.

Suspected root cause: Increase foreground/background contrast for body text.


### Elements must meet minimum color contrast ratio thresholds

Severity: High

Category: Accessibility

Fix any of the following:
  Element has insufficient color contrast of 2.51 (foreground color: #979797, background color: #eeeeee, font size: 16.9pt (22.5px), font weight: normal). Expected contrast ratio of 4.5:1

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Inspect .views-profile-styles-MyProfilesPage__attachment-empty___eQJ3I > span.

Suspected root cause: Elements must meet minimum color contrast ratio thresholds


### Elements must meet minimum color contrast ratio thresholds

Severity: High

Category: Accessibility

Fix any of the following:
  Element has insufficient color contrast of 3.39 (foreground color: #777777, background color: #e0e0e0, font size: 6.8pt (9px), font weight: normal). Expected contrast ratio of 4.5:1

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Inspect .footer-smallprint > p.

Suspected root cause: Elements must meet minimum color contrast ratio thresholds


### Document should have one main landmark

Severity: Medium

Category: Accessibility

Fix all of the following:
  Document does not have a main landmark

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Inspect html.

Suspected root cause: Document should have one main landmark


### Links must have discernible text

Severity: High

Category: Accessibility

Fix all of the following:
  Element is in tab order and does not have accessible text

Fix any of the following:
  Element does not have text that is visible to screen readers
  aria-label attribute does not exist or is empty
  aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
  Element has no title attribute

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Inspect .dropdown-toggle.

Suspected root cause: Links must have discernible text


### <ul> and <ol> must only directly contain <li>, <script> or <template> elements

Severity: High

Category: Accessibility

Fix all of the following:
  List element has direct children that are not allowed: [role=presentation]

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Inspect .nav-tabs.

Suspected root cause: <ul> and <ol> must only directly contain <li>, <script> or <template> elements


### All page content should be contained by landmarks

Severity: Medium

Category: Accessibility

Fix any of the following:
  Some page content is not contained by landmarks

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Inspect .content.

Suspected root cause: All page content should be contained by landmarks


### All page content should be contained by landmarks

Severity: Medium

Category: Accessibility

Fix any of the following:
  Some page content is not contained by landmarks

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Inspect .footer.

Suspected root cause: All page content should be contained by landmarks


### Overlapping elements detected

Severity: Low

Category: Visual

Elements html and body overlap in the desktop layout.

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Review layout at desktop viewport.
3. Inspect html.

Suspected root cause: Elements html and body overlap in the desktop layout.


### Unexpected redirect detected

Severity: Medium

Category: Network Error

GET https://uk.staging.epcastingportal.com/my/profiles/dashboard (status 302, 73ms).

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Reproduce the user interaction that triggered the request.
3. Observe GET https://uk.staging.epcastingportal.com/my/profiles/dashboard.

Suspected root cause: content-type=text/html; charset=UTF-8; location=https://uk.staging.epcastingportal.com/my/profiles


### Repeated polling loop detected

Severity: Medium

Category: Network Error

Repeated requests detected for GET:https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css.

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Reproduce the user interaction that triggered the request.
3. Observe GET https://js.epcastingportal.com/5027fa0a46f0665d1a254e14b7920913/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css.

Suspected root cause: Client polling interval may be too aggressive.


### Repeated exploration loop detected

Severity: High

Category: Functional

The same page/actionable state has been observed 3 times.

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Repeat the last planned actions.

Suspected root cause: Planner or flow may be returning to the same state without progress.


### Flow degraded on https://uk.staging.epcastingportal.com/my/profiles#

Severity: High

Category: Functional

ExplorerAgent reported flow as passed but NetworkAgent detected hidden API failures. Flow marked as degraded.

1. Navigate to https://uk.staging.epcastingportal.com/my/profiles#
2. Complete the user flow
3. Inspect network responses for hidden failures.


## Executed Steps

1. navigate - Navigation target "Profiles" appears to lead to an important flow.

AI reasoning: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found Replan: Critical findings present; intensify investigation around unstable areas. - success - Action validation detected issues.
2. navigate - Navigation target "https://uk.staging.epcastingportal.com/my/profiles#" appears to lead to an important flow.

AI reasoning: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found Replan: Critical findings present; intensify investigation around unstable areas. - success - Action validated without high-severity issues.
3. navigate - Navigation target "Dashboard" appears to lead to an important flow.

AI reasoning: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found Replan: Critical findings present; intensify investigation around unstable areas. - success - Action validated without high-severity issues.
4. stop - All candidate actions were unsafe, external, repeated, unsupported, or unavailable.

AI reasoning: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found - validated - not validated

## Step Observations

### Step 1: navigate

Action: `{"kind":"navigate","url":"https://uk.staging.epcastingportal.com/my/profiles","target":"Profiles","reason":"Follow link \"Profiles\"."}`

Rationale: Navigation target "Profiles" appears to lead to an important flow.

AI reasoning: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found Replan: Critical findings present; intensify investigation around unstable areas.

Expected outcome: The action navigates or reveals a user-relevant area without performing destructive work.

Validation idea: Verify the URL, page title, active menu, or visible heading reflects the selected flow.

Locator strategy used: url=https://uk.staging.epcastingportal.com/my/profiles

Execution: success - Follow link "Profiles".

Actual outcome: navigate executed by MCP client. URL changed. Title changed. Visible UI changed.

Validation result: failed - Action validation detected issues.

Screenshots: [before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png) / [after screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)

Execution errors:

None

Recovery attempts:

None

Validation checks:

- PASS execution completed: navigate executed by MCP client.
- PASS URL change check: https://uk.staging.epcastingportal.com/messages -> https://uk.staging.epcastingportal.com/my/profiles
- PASS title change check: Inbox | Entertainment Partners -> My Profiles | Entertainment Partners
- PASS visible UI change check: Visible text changed.
- FAIL new console errors: 1 new console errors.
- FAIL new network issues after action: 1 new network/API issues introduced by the action.
- FAIL success message check: No success-like message detected.
- PASS new error message check: No error-like text detected.
- FAIL new accessibility issues: 4 new accessibility issues after action.
- PASS new visual issues after action: 0 new visual/responsive issues after action.

Before:

```text
URL: https://uk.staging.epcastingportal.com/messages
Title: Inbox | Entertainment Partners
Visible text: Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox Your Inbox Showing messages from 2026 2025 2024 2023 2022 2021 2020 2019 2018 2017 Inbox Archive From Subject Received Atmecs UK - DO NOT USE Please sign agreement for Playwright Chitless 19/05/2026 11:13:44 BST Prev Next Select All Select Visible Deselect All 0 - 1 of 1 results Mark as read Move to archive EP UK Ltd is registered in England and Wales, company no. 08667465. Registered office: 1010 Eskdale Road, Winnersh Triangle, Wokingham, United Kingdom, RG41 5TS.
Interactive elements: 20
Buttons: 7
Links: 11
Inputs: 2
Forms: 0
Console errors: 0
Failed network requests: 0
Screenshot: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-messages-desktop-current.png
```

After:

```text
URL: https://uk.staging.epcastingportal.com/my/profiles
Title: My Profiles | Entertainment Partners
Visible text: Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox EP UK Ltd is registered in England and Wales, company no. 08667465. Registered office: 1010 Eskdale Road, Winnersh Triangle, Wokingham, United Kingdom, RG41 5TS.
Interactive elements: 11
Buttons: 0
Links: 11
Inputs: 0
Forms: 0
Console errors: 1
Failed network requests: 1
Screenshot: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
```

### Step 2: navigate

Action: `{"kind":"navigate","url":"https://uk.staging.epcastingportal.com/my/profiles#","target":"https://uk.staging.epcastingportal.com/my/profiles#","reason":"Follow link \"https://uk.staging.epcastingportal.com/my/profiles#\"."}`

Rationale: Navigation target "https://uk.staging.epcastingportal.com/my/profiles#" appears to lead to an important flow.

AI reasoning: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found Replan: Critical findings present; intensify investigation around unstable areas.

Expected outcome: The action navigates or reveals a user-relevant area without performing destructive work.

Validation idea: Verify the URL, page title, active menu, or visible heading reflects the selected flow.

Locator strategy used: url=https://uk.staging.epcastingportal.com/my/profiles#

Execution: success - Follow link "https://uk.staging.epcastingportal.com/my/profiles#".

Actual outcome: navigate executed by MCP client. URL changed.

Validation result: passed - Action validated without high-severity issues.

Screenshots: [before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) / [after screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)

Execution errors:

None

Recovery attempts:

None

Validation checks:

- PASS execution completed: navigate executed by MCP client.
- PASS URL change check: https://uk.staging.epcastingportal.com/my/profiles -> https://uk.staging.epcastingportal.com/my/profiles#
- FAIL title change check: My Profiles | Entertainment Partners -> My Profiles | Entertainment Partners
- FAIL visible UI change check: No visible text change detected.
- PASS new console errors: 0 new console errors.
- FAIL new network issues after action: 2 new network/API issues introduced by the action.
- FAIL success message check: No success-like message detected.
- PASS new error message check: No error-like text detected.
- PASS new accessibility issues: 0 new accessibility issues after action.
- PASS new visual issues after action: 0 new visual/responsive issues after action.

Before:

```text
URL: https://uk.staging.epcastingportal.com/my/profiles
Title: My Profiles | Entertainment Partners
Visible text: Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Profiles Profiles (1) Manage Active NO PHOTO Matthew Preston 3476729 Atmecs UK - DO NOT USE EP UK Ltd is registered in England and Wales, company no. 08667465. Registered office: 1010 Eskdale Road, Winnersh Triangle, Wokingham, United Kingdom, RG41 5TS.
Interactive elements: 14
Buttons: 0
Links: 14
Inputs: 0
Forms: 0
Console errors: 3
Failed network requests: 3
Screenshot: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
```

After:

```text
URL: https://uk.staging.epcastingportal.com/my/profiles#
Title: My Profiles | Entertainment Partners
Visible text: Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Profiles Profiles (1) Manage Active NO PHOTO Matthew Preston 3476729 Atmecs UK - DO NOT USE EP UK Ltd is registered in England and Wales, company no. 08667465. Registered office: 1010 Eskdale Road, Winnersh Triangle, Wokingham, United Kingdom, RG41 5TS.
Interactive elements: 14
Buttons: 0
Links: 14
Inputs: 0
Forms: 0
Console errors: 5
Failed network requests: 5
Screenshot: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
```

### Step 3: navigate

Action: `{"kind":"navigate","url":"https://uk.staging.epcastingportal.com/my/profiles/dashboard","target":"Dashboard","reason":"Follow link \"Dashboard\"."}`

Rationale: Navigation target "Dashboard" appears to lead to an important flow.

AI reasoning: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found Replan: Critical findings present; intensify investigation around unstable areas.

Expected outcome: The action navigates or reveals a user-relevant area without performing destructive work.

Validation idea: Verify the URL, page title, active menu, or visible heading reflects the selected flow.

Locator strategy used: url=https://uk.staging.epcastingportal.com/my/profiles/dashboard

Execution: success - Follow link "Dashboard".

Actual outcome: navigate executed by MCP client. URL changed.

Validation result: passed - Action validated without high-severity issues.

Screenshots: [before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) / [after screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)

Execution errors:

None

Recovery attempts:

None

Validation checks:

- PASS execution completed: navigate executed by MCP client.
- PASS URL change check: https://uk.staging.epcastingportal.com/my/profiles# -> https://uk.staging.epcastingportal.com/my/profiles
- FAIL title change check: My Profiles | Entertainment Partners -> My Profiles | Entertainment Partners
- FAIL visible UI change check: No visible text change detected.
- PASS new console errors: 0 new console errors.
- FAIL new network issues after action: 2 new network/API issues introduced by the action.
- FAIL success message check: No success-like message detected.
- PASS new error message check: No error-like text detected.
- PASS new accessibility issues: 0 new accessibility issues after action.
- PASS new visual issues after action: 0 new visual/responsive issues after action.

Before:

```text
URL: https://uk.staging.epcastingportal.com/my/profiles#
Title: My Profiles | Entertainment Partners
Visible text: Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Profiles Profiles (1) Manage Active NO PHOTO Matthew Preston 3476729 Atmecs UK - DO NOT USE EP UK Ltd is registered in England and Wales, company no. 08667465. Registered office: 1010 Eskdale Road, Winnersh Triangle, Wokingham, United Kingdom, RG41 5TS.
Interactive elements: 14
Buttons: 0
Links: 14
Inputs: 0
Forms: 0
Console errors: 7
Failed network requests: 7
Screenshot: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
```

After:

```text
URL: https://uk.staging.epcastingportal.com/my/profiles
Title: My Profiles | Entertainment Partners
Visible text: Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Profiles Profiles (1) Manage Active NO PHOTO Matthew Preston 3476729 Atmecs UK - DO NOT USE EP UK Ltd is registered in England and Wales, company no. 08667465. Registered office: 1010 Eskdale Road, Winnersh Triangle, Wokingham, United Kingdom, RG41 5TS.
Interactive elements: 14
Buttons: 0
Links: 14
Inputs: 0
Forms: 0
Console errors: 9
Failed network requests: 9
Screenshot: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
```

### Step 4: stop

Action: `{"kind":"stop","reason":"No safe, non-repeated exploratory action is available."}`

Rationale: All candidate actions were unsafe, external, repeated, unsupported, or unavailable.

AI reasoning: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found

Expected outcome: Exploration stops and reports current coverage gaps.

Validation idea: Confirm report includes pending areas and the stop reason.

Locator strategy used: none

Execution: validated

Actual outcome: 

Validation result: failed - 

Screenshots: [before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) / [after screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)

Execution errors:

None

Recovery attempts:

None

Validation checks:

No validation checks recorded.

Before:

```text
URL: https://uk.staging.epcastingportal.com/my/profiles
Title: My Profiles | Entertainment Partners
Visible text: Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Profiles Profiles (1) Manage Active NO PHOTO Matthew Preston 3476729 Atmecs UK - DO NOT USE EP UK Ltd is registered in England and Wales, company no. 08667465. Registered office: 1010 Eskdale Road, Winnersh Triangle, Wokingham, United Kingdom, RG41 5TS.
Interactive elements: 14
Buttons: 0
Links: 14
Inputs: 0
Forms: 0
Console errors: 11
Failed network requests: 11
Screenshot: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
```

After:

```text
URL: https://uk.staging.epcastingportal.com/my/profiles
Title: My Profiles | Entertainment Partners
Visible text: Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Profiles Profiles (1) Manage Active NO PHOTO Matthew Preston 3476729 Atmecs UK - DO NOT USE EP UK Ltd is registered in England and Wales, company no. 08667465. Registered office: 1010 Eskdale Road, Winnersh Triangle, Wokingham, United Kingdom, RG41 5TS.
Interactive elements: 14
Buttons: 0
Links: 14
Inputs: 0
Forms: 0
Console errors: 11
Failed network requests: 11
Screenshot: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
```


## Generated Tests

| Title | Flow Category | Status | Confidence | File | Last Execution | Failure Reason |
| --- | --- | --- | --- | --- | --- | --- |
| navigate to https://uk.staging.epcastingportal.com/my/profiles/dashboard flow regression test | successful-flow | draft | high | /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/generated-tests/castingportal-dashboard-1779274776377-01-successful-flow.generated.spec.ts | not-run | Generated test execution disabled by configuration. |
| navigation path regression to My Profiles \| Entertainment Partners | navigation-path | draft | high | /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/generated-tests/castingportal-dashboard-1779274776377-02-navigation-path.generated.spec.ts | not-run | Generated test execution disabled by configuration. |
| Reproduce bug: Blocked network request detected | reproduced-bug | draft | high | /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/generated-tests/castingportal-dashboard-1779274776377-03-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts | not-run | Generated test execution disabled by configuration. |
| Reproduce bug: Functional risk detected during exploration | reproduced-bug | draft | high | /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/generated-tests/castingportal-dashboard-1779274776377-04-bug-explorer-https--uk.staging.epcastingportal.com-m.generated.spec.ts | not-run | Generated test execution disabled by configuration. |
| Reproduce bug: New console error after action | reproduced-bug | draft | high | /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/generated-tests/castingportal-dashboard-1779274776377-05-bug-console-error-step-001-new-console-error-after-a.generated.spec.ts | not-run | Generated test execution disabled by configuration. |
| Reproduce bug: Blocked network request detected | reproduced-bug | draft | high | /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/generated-tests/castingportal-dashboard-1779274776377-06-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts | not-run | Generated test execution disabled by configuration. |
| Reproduce bug: Repeated polling loop detected | reproduced-bug | draft | high | /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779274776377/generated-tests/castingportal-dashboard-1779274776377-07-bug-network-failure-polling-loop-https--uk.staging.e.generated.spec.ts | not-run | Generated test execution disabled by configuration. |
