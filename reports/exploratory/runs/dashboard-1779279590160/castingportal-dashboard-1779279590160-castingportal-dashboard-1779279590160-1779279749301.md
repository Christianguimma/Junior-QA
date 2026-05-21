# Exploratory Session Report

## Summary

- Session: castingportal-dashboard-1779279590160-1779279749301
- Goal: Objective:
Log in as a UK Artist on the UK cluster and perfo
- Environment: UK Staging
- Persona: Artist
- Status: stopped
- Started: 2026-05-20T12:22:29.301Z
- Ended: 2026-05-20T12:22:32.728Z
- Steps: 4
- Findings: 49
- Bug reports: 49
- Generated tests: 7
- Observations: 7
- Visited URLs: 3

## Goal

# Autonomous Exploration Directive

## Primary Objective
Objective:
Log in as a UK Artist on the UK cluster and perform exploratory testing using the Playwright MCP server, planner, generator, and healer agents.

Test steps:

1. Start the Playwright MCP server and confirm the browser session is active.
2. Use the planner agent to inspect the available environment configuration and identify the correct UK cluster URL.
3. Select the UK Artist credentials from the available test data or environment configuration. Do not use hardcoded credentials unless no configured credentials exist.
4. Navigate to the UK cluster login URL.
5. Log in as a UK Artist.
6. Confirm the login is successful by validating that the Artist dashboard or landing page is displayed.
7. Use the planner agent to identify the main user journeys available to a UK Artist.
8. Use the generator agent to create exploratory test flows for the visible Artist features, including:
    Profile access and update areas
    Availability or booking-related sections
    Notifications or messages
    Documents or compliance sections
    Navigation menu behaviour
    Logout flow
9. Execute the generated exploratory flows through Playwright.
10. During execution, use the healer agent when selectors fail, elements move, labels change, or the UI structure differs from expected behaviour.
11. Capture evidence for each explored flow, including screenshots, console errors, network failures, accessibility concerns, and unexpected UI behaviour.
12. Validate that pages load without major errors, broken navigation, blank states, permission issues, or incorrect UK-specific content.
13. Log all defects with:
    Title
    Steps to reproduce
    Expected result
    Actual result
    Environment
    User role
    Screenshot or trace link
    Severity recommendation
14. Produce a final exploratory testing summary covering:
    Areas explored
    Flows passed
    Issues found
    Blockers
    Selector healing actions performed
    Suggested automation candidates

Expected output:
A concise exploratory test report for the UK Artist journey on the UK cluster, including all defects, screenshots, traces, and recommended next automation coverage.

## Exploration Tasks (execute in order)
1. Objective:
Log in as a UK Artist on the UK cluster and perform exploratory testing using the Playwright MCP server, planner, generator, and healer agents.
2. Test steps:

1.
3. Start the Playwright MCP server and confirm the browser session is active.
4. Use the planner agent to inspect the available environment configuration and identify the correct UK cluster URL.
5. Select the UK Artist credentials from the available test data or environment configuration.
6. Do not use hardcoded credentials unless no configured credentials exist.
7. Navigate to the UK cluster login URL.
8. Log in as a UK Artist.
9. Confirm the login is successful by validating that the Artist dashboard or landing page is displayed.
10. Use the planner agent to identify the main user journeys available to a UK Artist.
11. Use the generator agent to create exploratory test flows for the visible Artist features, including:
    Profile access and update areas
    Availability or booking-related sections
    Notifications or messages
    Documents or compliance sections
    Navigation menu behaviour
    Logout flow
9.
12. Execute the generated exploratory flows through Playwright.
13. During execution, use the healer agent when selectors fail, elements move, labels change, or the UI structure differs from expected behaviour.
14. Capture evidence for each explored flow, including screenshots, console errors, network failures, accessibility concerns, and unexpected UI behaviour.
15. Validate that pages load without major errors, broken navigation, blank states, permission issues, or incorrect UK-specific content.
16. Log all defects with:
    Title
    Steps to reproduce
    Expected result
    Actual result
    Environment
    User role
    Screenshot or trace link
    Severity recommendation
14.
17. Produce a final exploratory testing summary covering:
    Areas explored
    Flows passed
    Issues found
    Blockers
    Selector healing actions performed
    Suggested automation candidates

Expected output:
A concise exploratory test report for the UK Artist journey on the UK cluster, including all defects, screenshots, traces, and recommended next automation coverage.

## Target
- URL: https://uk.staging.epcastingportal.com
- Persona: uk_artist_matthew
- Cluster: uk-staging
- Browser: chromium / desktop

## Focus Areas
- login
- logout
- profile
- dashboard
- booking
- notification
- message
- report
- availability
- nav
- navigation
- form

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
- [ ] Complete the primary objective: "Objective:
Log in as a UK Artist on the UK cluster and perform exploratory testi…"
- [ ] Verify the "login" area loads without errors
- [ ] Verify the "logout" area loads without errors
- [ ] Verify the "profile" area loads without errors
- [ ] Verify the "dashboard" area loads without errors
- [ ] Verify the "booking" area loads without errors
- [ ] Verify the "notification" area loads without errors
- [ ] Verify the "message" area loads without errors
- [ ] Verify the "report" area loads without errors
- [ ] Verify the "availability" area loads without errors
- [ ] Verify the "nav" area loads without errors
- [ ] Verify the "navigation" area loads without errors
- [ ] Verify the "form" area loads without errors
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

- Visited pages: https://uk.staging.epcastingportal.com/my/application_hub, https://uk.staging.epcastingportal.com/my/profiles, https://uk.staging.epcastingportal.com/my/profiles#
- Explored pages: My Application | Entertainment Partners (https://uk.staging.epcastingportal.com/my/application_hub), My Profiles | Entertainment Partners (https://uk.staging.epcastingportal.com/my/profiles), My Profiles | Entertainment Partners (https://uk.staging.epcastingportal.com/my/profiles#)
- Clicked elements: 0
- Filled forms: 0
- Submitted forms: 0
- Tested filters: none
- Tested navigation paths: 3
- Failed actions: 0
- Known bugs: 49
- Skipped risky actions: 0
- Pending areas: navigation, console-errors, network-failures
- Successful flows recorded: 1
- Generated test refs: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/generated-tests/castingportal-dashboard-1779279590160-01-successful-flow.generated.spec.ts, /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/generated-tests/castingportal-dashboard-1779279590160-02-navigation-path.generated.spec.ts, /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/generated-tests/castingportal-dashboard-1779279590160-03-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts, /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/generated-tests/castingportal-dashboard-1779279590160-04-bug-explorer-https--uk.staging.epcastingportal.com-m.generated.spec.ts, /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/generated-tests/castingportal-dashboard-1779279590160-05-bug-console-error-step-001-new-console-error-after-a.generated.spec.ts, /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/generated-tests/castingportal-dashboard-1779279590160-06-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts, /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/generated-tests/castingportal-dashboard-1779279590160-07-bug-network-failure-polling-loop-https--uk.staging.e.generated.spec.ts
- Repeated actions prevented: 0
- Stop reason: No safe, non-repeated exploratory action is available.

## Coverage Summary

- Pages visited: 7 (3 unique)
- Interactive elements explored: 0 / 7 (0%)
- Forms encountered: 0
- Forms tested: 0
- Filters tested: 0
- Findings found: 49
- Blocked flows: 0
- Explored areas: navigation, successful-flows, console-errors, network-failures
- Unexplored areas: none

## Observations

| Step | Phase | URL | Title | Visible Text Summary | Elements | Buttons | Links | Inputs | Forms | Console Errors | Failed Requests | Screenshot |
| --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| step-001 | before | https://uk.staging.epcastingportal.com/my/application_hub | My Application \| Entertainment Partners | Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Entertainment Partners Application Complete the sections below. If you need to finish a section later, jump directly to it from here at any time. Personal Co | 28 | 2 | 26 | 0 | 0 | 0 | 0 | [screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| step-001 | after | https://uk.staging.epcastingportal.com/my/profiles | My Profiles \| Entertainment Partners | Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox EP UK Ltd is registered in England and Wales, company no. 08667465. Registered office: 1010 Eskdale Road, Winnersh Triangle, Wokingham, United Kingdom, RG41 5TS | 11 | 0 | 11 | 0 | 0 | 1 | 1 | [screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| step-002 | before | https://uk.staging.epcastingportal.com/my/profiles | My Profiles \| Entertainment Partners | Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Profiles Profiles (1) Manage Active NO PHOTO Matthew Preston 3476729 Atmecs UK - DO NOT USE EP UK Ltd is registered in England and Wales, company no. 0866746 | 14 | 0 | 14 | 0 | 0 | 3 | 3 | [screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| step-002 | after | https://uk.staging.epcastingportal.com/my/profiles# | My Profiles \| Entertainment Partners | Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Profiles Profiles (1) Manage Active NO PHOTO Matthew Preston 3476729 Atmecs UK - DO NOT USE EP UK Ltd is registered in England and Wales, company no. 0866746 | 14 | 0 | 14 | 0 | 0 | 5 | 5 | [screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| step-003 | before | https://uk.staging.epcastingportal.com/my/profiles# | My Profiles \| Entertainment Partners | Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Profiles Profiles (1) Manage Active NO PHOTO Matthew Preston 3476729 Atmecs UK - DO NOT USE EP UK Ltd is registered in England and Wales, company no. 0866746 | 14 | 0 | 14 | 0 | 0 | 7 | 7 | [screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| step-003 | after | https://uk.staging.epcastingportal.com/my/profiles | My Profiles \| Entertainment Partners | Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Profiles Profiles (1) Manage Active NO PHOTO Matthew Preston 3476729 Atmecs UK - DO NOT USE EP UK Ltd is registered in England and Wales, company no. 0866746 | 14 | 0 | 14 | 0 | 0 | 9 | 9 | [screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| step-004 | before | https://uk.staging.epcastingportal.com/my/profiles | My Profiles \| Entertainment Partners | Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Profiles Profiles (1) Manage Active NO PHOTO Matthew Preston 3476729 Atmecs UK - DO NOT USE EP UK Ltd is registered in England and Wales, company no. 0866746 | 14 | 0 | 14 | 0 | 0 | 11 | 11 | [screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |

## Findings Summary

| Severity | Category | Type | Title | URL | Agent | Bug Report | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/application_hub |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/application_hub |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/application_hub |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| High | Accessibility | accessibility | Links must have discernible text | https://uk.staging.epcastingportal.com/my/application_hub |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-links-must-have-discernible-text-accessibility-axe-link-name-https--uk.staging.epcastingportal.co.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing accessible name | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-missing-accessible-name-accessibility-missing-accessible-name-https--uk.staging.epcastin.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Medium | Accessibility | accessibility | Link without useful text | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-link-without-useful-text-accessibility-link-without-useful-text-https--uk.staging.epcasti.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Low | Accessibility | accessibility | Skipped heading level | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/low-accessibility-skipped-heading-level-accessibility-heading-structure-https--uk.staging.epcastingporta.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing main landmark | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-missing-main-landmark-accessibility-missing-landmark-https--uk.staging.epcastingportal.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Low | Accessibility | accessibility | Duplicate accessible name | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/low-accessibility-duplicate-accessible-name-accessibility-duplicate-accessible-name-https--uk.staging.epcast.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Medium | Accessibility | accessibility | Possible low contrast text | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-possible-low-contrast-text-accessibility-low-contrast-https--uk.staging.epcastingportal.com.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Medium | Accessibility | accessibility | Heading levels should only increase by one | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-heading-levels-should-only-increase-by-one-accessibility-axe-heading-order-https--uk.staging.epcastingporta.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Medium | Accessibility | accessibility | Document should have one main landmark | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-document-should-have-one-main-landmark-accessibility-axe-landmark-one-main-https--uk.staging.epcastingp.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Medium | Accessibility | accessibility | Landmarks should have a unique role or role/label/title (i.e. accessible name) combination | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-landmarks-should-have-a-unique-role-or-role-label-title-i.e.-acc-accessibility-axe-landmark-unique-https--uk.staging.epcastingpor.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Low | Visual | visual-anomaly | Overlapping elements detected | https://uk.staging.epcastingportal.com/my/application_hub | VisualAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/low-visual-overlapping-elements-detected-visual-anomaly-overlapping-elements-desktop-https--uk.staging.ep.md) | [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| High | Console Error | console-error | Console error detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-console-error-console-error-detected-console-error-failed-to-load-resource--net-err-failed.md) |  |
| Medium | Network Error | network-failure | Blocked network request detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-network-error-blocked-network-request-detected-network-failure-blocked-request-https--uk.staging.epcastingporta.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing accessible name | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-missing-accessible-name-accessibility-missing-accessible-name-https--uk.staging.epcastin.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Link without useful text | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-link-without-useful-text-accessibility-link-without-useful-text-https--uk.staging.epcasti.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing main landmark | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-missing-main-landmark-accessibility-missing-landmark-https--uk.staging.epcastingportal.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Possible low contrast text | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-possible-low-contrast-text-accessibility-low-contrast-https--uk.staging.epcastingportal.com.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Document should have one main landmark | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-document-should-have-one-main-landmark-accessibility-axe-landmark-one-main-https--uk.staging.epcastingp.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Links must have discernible text | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-links-must-have-discernible-text-accessibility-axe-link-name-https--uk.staging.epcastingportal.co.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | <ul> and <ol> must only directly contain <li>, <script> or <template> elements | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-ul-and-ol-must-only-directly-contain-li-script-or-template-eleme-accessibility-axe-list-https--uk.staging.epcastingportal.com-my.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Low | Visual | visual-anomaly | Overlapping elements detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/low-visual-overlapping-elements-detected-visual-anomaly-overlapping-elements-desktop-https--uk.staging.ep.md) | [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Functional | flow-failure | Functional risk detected during exploration | https://uk.staging.epcastingportal.com/my/profiles | ExplorerAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-functional-functional-risk-detected-during-exploration-explorer-https--uk.staging.epcastingportal.com-my-profiles-funct.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Console Error | console-error | New console error after action | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-console-error-new-console-error-after-action-console-error-step-001-new-console-error-after-action.md) | [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png), [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Network Error | network-failure | Blocked network request detected | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-network-error-blocked-network-request-detected-network-failure-blocked-request-https--uk.staging.epcastingporta.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Network Error | network-failure | Repeated polling loop detected | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-network-error-repeated-polling-loop-detected-network-failure-polling-loop-https--uk.staging.epcastingportal.c.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing accessible name | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-missing-accessible-name-accessibility-missing-accessible-name-https--uk.staging.epcastin.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Link without useful text | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-link-without-useful-text-accessibility-link-without-useful-text-https--uk.staging.epcasti.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing main landmark | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-missing-main-landmark-accessibility-missing-landmark-https--uk.staging.epcastingportal.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Possible low contrast text | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-possible-low-contrast-text-accessibility-low-contrast-https--uk.staging.epcastingportal.com.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Document should have one main landmark | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-document-should-have-one-main-landmark-accessibility-axe-landmark-one-main-https--uk.staging.epcastingp.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Links must have discernible text | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-links-must-have-discernible-text-accessibility-axe-link-name-https--uk.staging.epcastingportal.co.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | <ul> and <ol> must only directly contain <li>, <script> or <template> elements | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-ul-and-ol-must-only-directly-contain-li-script-or-template-eleme-accessibility-axe-list-https--uk.staging.epcastingportal.com-my.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Low | Visual | visual-anomaly | Overlapping elements detected | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/low-visual-overlapping-elements-detected-visual-anomaly-overlapping-elements-desktop-https--uk.staging.ep.md) | [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Network Error | network-failure | Unexpected redirect detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-network-error-unexpected-redirect-detected-network-failure-unexpected-redirect-https--uk.staging.epcastingp.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Network Error | network-failure | Repeated polling loop detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-network-error-repeated-polling-loop-detected-network-failure-polling-loop-https--uk.staging.epcastingportal.c.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Functional | loop-detected | Repeated exploration loop detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-functional-repeated-exploration-loop-detected-loop-detected-https--uk.staging.epcastingportal.com-my-profiles.md) |  |
| High | Functional | flow-failure | Flow degraded on https://uk.staging.epcastingportal.com/my/profiles# | https://uk.staging.epcastingportal.com/my/profiles# | NetworkAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-functional-flow-degraded-on-https-uk.staging.epcastingportal.com-my-profile-flow-degraded-https-uk.staging.epcastingportal.com-my-profiles.md) |  |

## Multi-Agent Collaboration

- Schedule mode: parallel
- Focus: full
- Active agents: ExplorerAgent, AccessibilityAgent, NetworkAgent, VisualAgent, TestGeneratorAgent
- Messages exchanged: 119
- Escalated critical findings: 0

### Findings by agent

- **AccessibilityAgent**: 10 finding(s)
- **VisualAgent**: 1 finding(s)
- **ExplorerAgent**: 1 finding(s)
- **NetworkAgent**: 0 finding(s)

### Agent coverage

| Agent | Tasks run | Findings contributed | Last task |
| --- | ---: | ---: | --- |
| ExplorerAgent | 7 | 6 | Explore user flows and functional risks |
| AccessibilityAgent | 84 | 84 | WCAG and keyboard accessibility audit |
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
- AccessibilityAgent: 10 finding(s)
- VisualAgent: 1 finding(s)
- ExplorerAgent: 1 finding(s)
- NetworkAgent: 0 finding(s)

### Merged findings (deduplicated)

| Severity | Category | Type | Title | URL | Agent | Bug Report | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/application_hub |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/application_hub |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/application_hub |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| High | Accessibility | accessibility | Links must have discernible text | https://uk.staging.epcastingportal.com/my/application_hub |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-links-must-have-discernible-text-accessibility-axe-link-name-https--uk.staging.epcastingportal.co.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing accessible name | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-missing-accessible-name-accessibility-missing-accessible-name-https--uk.staging.epcastin.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Medium | Accessibility | accessibility | Link without useful text | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-link-without-useful-text-accessibility-link-without-useful-text-https--uk.staging.epcasti.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Low | Accessibility | accessibility | Skipped heading level | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/low-accessibility-skipped-heading-level-accessibility-heading-structure-https--uk.staging.epcastingporta.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing main landmark | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-missing-main-landmark-accessibility-missing-landmark-https--uk.staging.epcastingportal.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Low | Accessibility | accessibility | Duplicate accessible name | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/low-accessibility-duplicate-accessible-name-accessibility-duplicate-accessible-name-https--uk.staging.epcast.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Medium | Accessibility | accessibility | Possible low contrast text | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-possible-low-contrast-text-accessibility-low-contrast-https--uk.staging.epcastingportal.com.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Medium | Accessibility | accessibility | Heading levels should only increase by one | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-heading-levels-should-only-increase-by-one-accessibility-axe-heading-order-https--uk.staging.epcastingporta.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Medium | Accessibility | accessibility | Document should have one main landmark | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-document-should-have-one-main-landmark-accessibility-axe-landmark-one-main-https--uk.staging.epcastingp.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Medium | Accessibility | accessibility | Landmarks should have a unique role or role/label/title (i.e. accessible name) combination | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-landmarks-should-have-a-unique-role-or-role-label-title-i.e.-acc-accessibility-axe-landmark-unique-https--uk.staging.epcastingpor.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/application_hub | AccessibilityAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| Low | Visual | visual-anomaly | Overlapping elements detected | https://uk.staging.epcastingportal.com/my/application_hub | VisualAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/low-visual-overlapping-elements-detected-visual-anomaly-overlapping-elements-desktop-https--uk.staging.ep.md) | [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) |
| High | Console Error | console-error | Console error detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-console-error-console-error-detected-console-error-failed-to-load-resource--net-err-failed.md) |  |
| Medium | Network Error | network-failure | Blocked network request detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-network-error-blocked-network-request-detected-network-failure-blocked-request-https--uk.staging.epcastingporta.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing accessible name | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-missing-accessible-name-accessibility-missing-accessible-name-https--uk.staging.epcastin.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Link without useful text | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-link-without-useful-text-accessibility-link-without-useful-text-https--uk.staging.epcasti.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing main landmark | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-missing-main-landmark-accessibility-missing-landmark-https--uk.staging.epcastingportal.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Possible low contrast text | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-possible-low-contrast-text-accessibility-low-contrast-https--uk.staging.epcastingportal.com.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Document should have one main landmark | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-document-should-have-one-main-landmark-accessibility-axe-landmark-one-main-https--uk.staging.epcastingp.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Links must have discernible text | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-links-must-have-discernible-text-accessibility-axe-link-name-https--uk.staging.epcastingportal.co.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | <ul> and <ol> must only directly contain <li>, <script> or <template> elements | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-ul-and-ol-must-only-directly-contain-li-script-or-template-eleme-accessibility-axe-list-https--uk.staging.epcastingportal.com-my.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Low | Visual | visual-anomaly | Overlapping elements detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/low-visual-overlapping-elements-detected-visual-anomaly-overlapping-elements-desktop-https--uk.staging.ep.md) | [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Functional | flow-failure | Functional risk detected during exploration | https://uk.staging.epcastingportal.com/my/profiles | ExplorerAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-functional-functional-risk-detected-during-exploration-explorer-https--uk.staging.epcastingportal.com-my-profiles-funct.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Console Error | console-error | New console error after action | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-console-error-new-console-error-after-action-console-error-step-001-new-console-error-after-action.md) | [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png), [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Network Error | network-failure | Blocked network request detected | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-network-error-blocked-network-request-detected-network-failure-blocked-request-https--uk.staging.epcastingporta.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Network Error | network-failure | Repeated polling loop detected | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-network-error-repeated-polling-loop-detected-network-failure-polling-loop-https--uk.staging.epcastingportal.c.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing accessible name | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-missing-accessible-name-accessibility-missing-accessible-name-https--uk.staging.epcastin.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Link without useful text | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-link-without-useful-text-accessibility-link-without-useful-text-https--uk.staging.epcasti.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Missing main landmark | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-missing-main-landmark-accessibility-missing-landmark-https--uk.staging.epcastingportal.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Possible low contrast text | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-possible-low-contrast-text-accessibility-low-contrast-https--uk.staging.epcastingportal.com.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Elements must meet minimum color contrast ratio thresholds | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-elements-must-meet-minimum-color-contrast-ratio-thresholds-accessibility-axe-color-contrast-https--uk.staging.epcastingport.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | Document should have one main landmark | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-document-should-have-one-main-landmark-accessibility-axe-landmark-one-main-https--uk.staging.epcastingp.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | Links must have discernible text | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-links-must-have-discernible-text-accessibility-axe-link-name-https--uk.staging.epcastingportal.co.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Accessibility | accessibility | <ul> and <ol> must only directly contain <li>, <script> or <template> elements | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-accessibility-ul-and-ol-must-only-directly-contain-li-script-or-template-eleme-accessibility-axe-list-https--uk.staging.epcastingportal.com-my.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Accessibility | accessibility | All page content should be contained by landmarks | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-accessibility-all-page-content-should-be-contained-by-landmarks-accessibility-axe-region-https--uk.staging.epcastingportal.com-m.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Low | Visual | visual-anomaly | Overlapping elements detected | https://uk.staging.epcastingportal.com/my/profiles# |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/low-visual-overlapping-elements-detected-visual-anomaly-overlapping-elements-desktop-https--uk.staging.ep.md) | [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Network Error | network-failure | Unexpected redirect detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-network-error-unexpected-redirect-detected-network-failure-unexpected-redirect-https--uk.staging.epcastingp.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| Medium | Network Error | network-failure | Repeated polling loop detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/medium-network-error-repeated-polling-loop-detected-network-failure-polling-loop-https--uk.staging.epcastingportal.c.md) | [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) |
| High | Functional | loop-detected | Repeated exploration loop detected | https://uk.staging.epcastingportal.com/my/profiles |  | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-functional-repeated-exploration-loop-detected-loop-detected-https--uk.staging.epcastingportal.com-my-profiles.md) |  |
| High | Functional | flow-failure | Flow degraded on https://uk.staging.epcastingportal.com/my/profiles# | https://uk.staging.epcastingportal.com/my/profiles# | NetworkAgent | [bug report](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/bugs/high-functional-flow-degraded-on-https-uk.staging.epcastingportal.com-my-profile-flow-degraded-https-uk.staging.epcastingportal.com-my-profiles.md) |  |


## Accessibility Summary

- Total accessibility issues: 36
- Severity breakdown: critical 0, high 12, medium 22, low 2
- Affected pages: https://uk.staging.epcastingportal.com/my/application_hub, https://uk.staging.epcastingportal.com/my/profiles, https://uk.staging.epcastingportal.com/my/profiles#
- WCAG references: wcag2aa, wcag2a, WCAG 2.2 4.1.2 Name, Role, Value, WCAG 2.2 2.4.4 Link Purpose (In Context), WCAG 2.2 1.3.1 Info and Relationships, WCAG 2.2 1.4.3 Contrast (Minimum), cat.semantics, cat.keyboard
- Keyboard trap detected: no
- Repeated actions prevented: 0

| Title | Severity | WCAG | Selector | Role | Recommendation | Screenshot |
| --- | --- | --- | --- | --- | --- | --- |
| Elements must meet minimum color contrast ratio thresholds | High | wcag2aa | .views-casting_portal-my-application_hub-styles-MyApplicationHub__help-text___oFATO |  | Elements must meet minimum color contrast ratio thresholds | yes |
| Elements must meet minimum color contrast ratio thresholds | High | wcag2aa | .views-casting_portal-my-application_hub-styles-ApplicationHubTabs__tab-link___fsF0E[href$="contact"] |  | Elements must meet minimum color contrast ratio thresholds | yes |
| Elements must meet minimum color contrast ratio thresholds | High | wcag2aa | a[href$="experience"] |  | Elements must meet minimum color contrast ratio thresholds | yes |
| Links must have discernible text | High | wcag2a | .dropdown-toggle |  | Links must have discernible text | yes |
| Missing accessible name | Medium | WCAG 2.2 4.1.2 Name, Role, Value | a | a | Provide visible text, aria-label, aria-labelledby, or an associated label element. | yes |
| Link without useful text | Medium | WCAG 2.2 2.4.4 Link Purpose (In Context) | a | link | Use descriptive link text that explains the destination or action. | yes |
| Skipped heading level | Low | WCAG 2.2 1.3.1 Info and Relationships |  |  | Use consecutive heading levels to preserve document outline. | yes |
| Missing main landmark | Medium | WCAG 2.2 1.3.1 Info and Relationships |  |  | Wrap primary content in <main> or role="main". | yes |
| Duplicate accessible name | Low | WCAG 2.2 1.3.1 Info and Relationships | a |  | Differentiate control names so assistive technology users can distinguish actions. | yes |
| Possible low contrast text | Medium | WCAG 2.2 1.4.3 Contrast (Minimum) | nav |  | Increase foreground/background contrast for body text. | yes |
| Heading levels should only increase by one | Medium | cat.semantics | .panel-heading > h3 |  | Heading levels should only increase by one | yes |
| Document should have one main landmark | Medium | cat.semantics | html |  | Document should have one main landmark | yes |
| Landmarks should have a unique role or role/label/title (i.e. accessible name) combination | Medium | cat.semantics | .navbar |  | Landmarks should have a unique role or role/label/title (i.e. accessible name) combination | yes |
| All page content should be contained by landmarks | Medium | cat.keyboard | .text-center |  | All page content should be contained by landmarks | yes |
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
- Polling loops: GET:https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css, GET:https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/views_profile_containers_MyProfilesPage_tsx.css

| Title | Severity | Classification | Method | URL | Response Time | Recommendation |
| --- | --- | --- | --- | --- | --- | --- |
| Blocked network request detected | Medium | blocked-request | GET | https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css |  | Check browser extensions, CSP, mixed content, and network policies. |
| Blocked network request detected | Medium | blocked-request | GET | https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css |  | Check browser extensions, CSP, mixed content, and network policies. |
| Repeated polling loop detected | Medium | polling-loop | GET | https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css |  | Reduce polling frequency or use push updates. |
| Unexpected redirect detected | Medium | unexpected-redirect | GET | https://uk.staging.epcastingportal.com/my/profiles/dashboard | 95ms | Confirm redirect targets and auth middleware behavior. |
| Repeated polling loop detected | Medium | polling-loop | GET | https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css |  | Reduce polling frequency or use push updates. |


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
- Last replan: none

### Strategies used

- navigation-focused (Initial strategy selected for session start.)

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
- Affected pages: https://uk.staging.epcastingportal.com/my/application_hub, https://uk.staging.epcastingportal.com/my/profiles, https://uk.staging.epcastingportal.com/my/profiles#

### Screenshots by viewport

- desktop (1440x900): /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png
- desktop (1440x900): /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
- desktop (1440x900): /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
- desktop (1440x900): /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
- desktop (1440x900): /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
- desktop (1440x900): /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
- desktop (1440x900): /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png

### Visual diffs

No visual diffs exceeded the configured threshold.

### Detected layout issues

| Title | Severity | Viewport | Issue | Selector | Recommendation | Screenshot |
| --- | --- | --- | --- | --- | --- | --- |
| Overlapping elements detected | Low | desktop | overlapping-elements | html | Adjust spacing, z-index, or responsive layout rules to prevent overlap. | yes |
| Overlapping elements detected | Low | desktop | overlapping-elements | html | Adjust spacing, z-index, or responsive layout rules to prevent overlap. | yes |
| Overlapping elements detected | Low | desktop | overlapping-elements | html | Adjust spacing, z-index, or responsive layout rules to prevent overlap. | yes |




## Reproduction Steps

### Elements must meet minimum color contrast ratio thresholds

Severity: High

Category: Accessibility

Fix any of the following:
  Element has insufficient color contrast of 2.75 (foreground color: #979797, background color: #f8f8f8, font size: 12.4pt (16.5px), font weight: normal). Expected contrast ratio of 4.5:1

1. Open https://uk.staging.epcastingportal.com/my/application_hub
2. Inspect .views-casting_portal-my-application_hub-styles-MyApplicationHub__help-text___oFATO.

Suspected root cause: Elements must meet minimum color contrast ratio thresholds


### Elements must meet minimum color contrast ratio thresholds

Severity: High

Category: Accessibility

Fix any of the following:
  Element has insufficient color contrast of 2.75 (foreground color: #979797, background color: #f8f8f8, font size: 11.3pt (15px), font weight: normal). Expected contrast ratio of 4.5:1

1. Open https://uk.staging.epcastingportal.com/my/application_hub
2. Inspect .views-casting_portal-my-application_hub-styles-ApplicationHubTabs__tab-link___fsF0E[href$="contact"].

Suspected root cause: Elements must meet minimum color contrast ratio thresholds


### Elements must meet minimum color contrast ratio thresholds

Severity: High

Category: Accessibility

Fix any of the following:
  Element has insufficient color contrast of 2.75 (foreground color: #979797, background color: #f8f8f8, font size: 11.3pt (15px), font weight: normal). Expected contrast ratio of 4.5:1

1. Open https://uk.staging.epcastingportal.com/my/application_hub
2. Inspect a[href$="experience"].

Suspected root cause: Elements must meet minimum color contrast ratio thresholds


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

1. Open https://uk.staging.epcastingportal.com/my/application_hub
2. Inspect .dropdown-toggle.

Suspected root cause: Links must have discernible text


### Missing accessible name

Severity: Medium

Category: Accessibility

Visible a has no meaningful accessible name.

1. Open https://uk.staging.epcastingportal.com/my/application_hub
2. Inspect a.

Suspected root cause: Provide visible text, aria-label, aria-labelledby, or an associated label element.


### Link without useful text

Severity: Medium

Category: Accessibility

Link "a" does not provide descriptive link text.

1. Open https://uk.staging.epcastingportal.com/my/application_hub
2. Inspect a.

Suspected root cause: Use descriptive link text that explains the destination or action.


### Skipped heading level

Severity: Low

Category: Accessibility

Heading levels jump from h1 to h3.

1. Open https://uk.staging.epcastingportal.com/my/application_hub
2. Review the affected control with assistive technology or keyboard-only navigation.

Suspected root cause: Use consecutive heading levels to preserve document outline.


### Missing main landmark

Severity: Medium

Category: Accessibility

The page does not expose a main landmark for screen reader navigation.

1. Open https://uk.staging.epcastingportal.com/my/application_hub
2. Review the affected control with assistive technology or keyboard-only navigation.

Suspected root cause: Wrap primary content in <main> or role="main".


### Duplicate accessible name

Severity: Low

Category: Accessibility

Multiple controls share the accessible name "3 incomplete - please update" (a, a, a).

1. Open https://uk.staging.epcastingportal.com/my/application_hub
2. Inspect a.

Suspected root cause: Differentiate control names so assistive technology users can distinguish actions.


### Possible low contrast text

Severity: Medium

Category: Accessibility

Text may not meet 4.5:1 contrast (1.30:1 estimated).

1. Open https://uk.staging.epcastingportal.com/my/application_hub
2. Inspect nav.

Suspected root cause: Increase foreground/background contrast for body text.


### Heading levels should only increase by one

Severity: Medium

Category: Accessibility

Fix any of the following:
  Heading order invalid

1. Open https://uk.staging.epcastingportal.com/my/application_hub
2. Inspect .panel-heading > h3.

Suspected root cause: Heading levels should only increase by one


### Document should have one main landmark

Severity: Medium

Category: Accessibility

Fix all of the following:
  Document does not have a main landmark

1. Open https://uk.staging.epcastingportal.com/my/application_hub
2. Inspect html.

Suspected root cause: Document should have one main landmark


### Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

Severity: Medium

Category: Accessibility

Fix any of the following:
  The landmark must have a unique aria-label, aria-labelledby, or title to make landmarks distinguishable

1. Open https://uk.staging.epcastingportal.com/my/application_hub
2. Inspect .navbar.

Suspected root cause: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination


### All page content should be contained by landmarks

Severity: Medium

Category: Accessibility

Fix any of the following:
  Some page content is not contained by landmarks

1. Open https://uk.staging.epcastingportal.com/my/application_hub
2. Inspect .text-center.

Suspected root cause: All page content should be contained by landmarks


### Overlapping elements detected

Severity: Low

Category: Visual

Elements html and body overlap in the desktop layout.

1. Open https://uk.staging.epcastingportal.com/my/application_hub
2. Review layout at desktop viewport.
3. Inspect html.

Suspected root cause: Elements html and body overlap in the desktop layout.


### Console error detected

Severity: High

Category: Console Error

Failed to load resource: net::ERR_FAILED

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Check browser console output.

Suspected root cause: https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css:0


### Blocked network request detected

Severity: Medium

Category: Network Error

GET https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css (net::ERR_FAILED, unknown duration).

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Reproduce the user interaction that triggered the request.
3. Observe GET https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css.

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

1. Open https://uk.staging.epcastingportal.com/my/application_hub
2. Execute navigate on Profiles.
3. Compare the before and after observations.

Suspected root cause: https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css:0


### Blocked network request detected

Severity: Medium

Category: Network Error

GET https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css (net::ERR_FAILED, unknown duration).

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Reproduce the user interaction that triggered the request.
3. Observe GET https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/views_casting_portal_my_application_hub_index_ts-components_MissingFieldsList_css-components_-d620a1.css.

Suspected root cause: net::ERR_FAILED


### Repeated polling loop detected

Severity: Medium

Category: Network Error

Repeated requests detected for GET:https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css.

1. Open https://uk.staging.epcastingportal.com/my/profiles#
2. Reproduce the user interaction that triggered the request.
3. Observe GET https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css.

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

GET https://uk.staging.epcastingportal.com/my/profiles/dashboard (status 302, 95ms).

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Reproduce the user interaction that triggered the request.
3. Observe GET https://uk.staging.epcastingportal.com/my/profiles/dashboard.

Suspected root cause: content-type=text/html; charset=UTF-8; location=https://uk.staging.epcastingportal.com/my/profiles


### Repeated polling loop detected

Severity: Medium

Category: Network Error

Repeated requests detected for GET:https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css.

1. Open https://uk.staging.epcastingportal.com/my/profiles
2. Reproduce the user interaction that triggered the request.
3. Observe GET https://js.epcastingportal.com/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css.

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

AI reasoning: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found - success - Action validation detected issues.
2. navigate - Navigation target "https://uk.staging.epcastingportal.com/my/profiles#" appears to lead to an important flow.

AI reasoning: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found - success - Action validated without high-severity issues.
3. navigate - Navigation target "Dashboard" appears to lead to an important flow.

AI reasoning: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found - success - Action validated without high-severity issues.
4. stop - All candidate actions were unsafe, external, repeated, unsupported, or unavailable.

AI reasoning: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found - validated - not validated

## Step Observations

### Step 1: navigate

Action: `{"kind":"navigate","url":"https://uk.staging.epcastingportal.com/my/profiles","target":"Profiles","reason":"Follow link \"Profiles\"."}`

Rationale: Navigation target "Profiles" appears to lead to an important flow.

AI reasoning: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found

Expected outcome: The action navigates or reveals a user-relevant area without performing destructive work.

Validation idea: Verify the URL, page title, active menu, or visible heading reflects the selected flow.

Locator strategy used: url=https://uk.staging.epcastingportal.com/my/profiles

Execution: success - Follow link "Profiles".

Actual outcome: navigate executed by MCP client. URL changed. Title changed. Visible UI changed.

Validation result: failed - Action validation detected issues.

Screenshots: [before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png) / [after screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)

Execution errors:

None

Recovery attempts:

None

Validation checks:

- PASS execution completed: navigate executed by MCP client.
- PASS URL change check: https://uk.staging.epcastingportal.com/my/application_hub -> https://uk.staging.epcastingportal.com/my/profiles
- PASS title change check: My Application | Entertainment Partners -> My Profiles | Entertainment Partners
- PASS visible UI change check: Visible text changed.
- FAIL new console errors: 1 new console errors.
- FAIL new network issues after action: 1 new network/API issues introduced by the action.
- FAIL success message check: No success-like message detected.
- PASS new error message check: No error-like text detected.
- FAIL new accessibility issues: 1 new accessibility issues after action.
- PASS new visual issues after action: 0 new visual/responsive issues after action.

Before:

```text
URL: https://uk.staging.epcastingportal.com/my/application_hub
Title: My Application | Entertainment Partners
Visible text: Dashboard Profiles Diary My Payments My Schedule Contracts Job Review FAQ Inbox My Entertainment Partners Application Complete the sections below. If you need to finish a section later, jump directly to it from here at any time. Personal Contact Wardrobe Appearance Experience Photos Documents Summary 14% Application Summary Personal 5 Incomplete - Please update Contact 7 Incomplete - Please update Wardrobe 3 Incomplete - Please update Appearance 3 Incomplete - Please update Documents 3 Incomplete - Please update Photographs 2 Incomplete - Please update Previous Submit EP UK Ltd is registered in England and Wales, company no. 08667465. Registered office: 1010 Eskdale Road, Winnersh Triangle, Wokingham, United Kingdom, RG41 5TS.
Interactive elements: 28
Buttons: 2
Links: 26
Inputs: 0
Forms: 0
Console errors: 0
Failed network requests: 0
Screenshot: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-application-hub-desktop-current.png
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
Screenshot: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
```

### Step 2: navigate

Action: `{"kind":"navigate","url":"https://uk.staging.epcastingportal.com/my/profiles#","target":"https://uk.staging.epcastingportal.com/my/profiles#","reason":"Follow link \"https://uk.staging.epcastingportal.com/my/profiles#\"."}`

Rationale: Navigation target "https://uk.staging.epcastingportal.com/my/profiles#" appears to lead to an important flow.

AI reasoning: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found

Expected outcome: The action navigates or reveals a user-relevant area without performing destructive work.

Validation idea: Verify the URL, page title, active menu, or visible heading reflects the selected flow.

Locator strategy used: url=https://uk.staging.epcastingportal.com/my/profiles#

Execution: success - Follow link "https://uk.staging.epcastingportal.com/my/profiles#".

Actual outcome: navigate executed by MCP client. URL changed.

Validation result: passed - Action validated without high-severity issues.

Screenshots: [before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) / [after screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)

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
Screenshot: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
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
Screenshot: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
```

### Step 3: navigate

Action: `{"kind":"navigate","url":"https://uk.staging.epcastingportal.com/my/profiles/dashboard","target":"Dashboard","reason":"Follow link \"Dashboard\"."}`

Rationale: Navigation target "Dashboard" appears to lead to an important flow.

AI reasoning: LLM provider unavailable; continuing with heuristic authentication-focused planning. Ollama request failed: 404 404 page not found

Expected outcome: The action navigates or reveals a user-relevant area without performing destructive work.

Validation idea: Verify the URL, page title, active menu, or visible heading reflects the selected flow.

Locator strategy used: url=https://uk.staging.epcastingportal.com/my/profiles/dashboard

Execution: success - Follow link "Dashboard".

Actual outcome: navigate executed by MCP client. URL changed.

Validation result: passed - Action validated without high-severity issues.

Screenshots: [before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) / [after screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)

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
Screenshot: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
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
Screenshot: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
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

Screenshots: [before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png) / [after screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png)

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
Screenshot: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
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
Screenshot: /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/evidence/visual/https-uk.staging.epcastingportal.com-my-profiles-desktop-current.png
```


## Generated Tests

| Title | Flow Category | Status | Confidence | File | Last Execution | Failure Reason |
| --- | --- | --- | --- | --- | --- | --- |
| navigate to https://uk.staging.epcastingportal.com/my/profiles/dashboard flow regression test | successful-flow | draft | high | /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/generated-tests/castingportal-dashboard-1779279590160-01-successful-flow.generated.spec.ts | not-run | Generated test execution disabled by configuration. |
| navigation path regression to My Profiles \| Entertainment Partners | navigation-path | draft | high | /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/generated-tests/castingportal-dashboard-1779279590160-02-navigation-path.generated.spec.ts | not-run | Generated test execution disabled by configuration. |
| Reproduce bug: Blocked network request detected | reproduced-bug | draft | high | /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/generated-tests/castingportal-dashboard-1779279590160-03-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts | not-run | Generated test execution disabled by configuration. |
| Reproduce bug: Functional risk detected during exploration | reproduced-bug | draft | high | /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/generated-tests/castingportal-dashboard-1779279590160-04-bug-explorer-https--uk.staging.epcastingportal.com-m.generated.spec.ts | not-run | Generated test execution disabled by configuration. |
| Reproduce bug: New console error after action | reproduced-bug | draft | high | /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/generated-tests/castingportal-dashboard-1779279590160-05-bug-console-error-step-001-new-console-error-after-a.generated.spec.ts | not-run | Generated test execution disabled by configuration. |
| Reproduce bug: Blocked network request detected | reproduced-bug | draft | high | /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/generated-tests/castingportal-dashboard-1779279590160-06-bug-network-failure-blocked-request-https--uk.stagin.generated.spec.ts | not-run | Generated test execution disabled by configuration. |
| Reproduce bug: Repeated polling loop detected | reproduced-bug | draft | high | /Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779279590160/generated-tests/castingportal-dashboard-1779279590160-07-bug-network-failure-polling-loop-https--uk.staging.e.generated.spec.ts | not-run | Generated test execution disabled by configuration. |
