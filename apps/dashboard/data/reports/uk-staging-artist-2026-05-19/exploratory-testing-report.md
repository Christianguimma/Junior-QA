# Exploratory Testing Report
## UK Cluster — Artist Persona — Autonomous MCP Session

| Field | Value |
|-------|-------|
| **Date** | 2026-05-19 |
| **Tester** | AI QA Agent (Autonomous) |
| **Persona** | `uk_artist_matthew` — Matthew Preston |
| **Environment** | `https://uk.staging.epcastingportal.com` |
| **Auth Provider** | `https://auth-uat.ep.com` (PingOne / DaVinci) |
| **Session Duration** | ~25 minutes |
| **MCP Tools Used** | browser_navigate, browser_snapshot, browser_click, browser_type, browser_evaluate, browser_take_screenshot, browser_network_requests, browser_console_messages, browser_handle_dialog |

---

## Executive Summary

A fully autonomous exploratory testing session was conducted across the UK staging Casting Portal using the `uk_artist_matthew` persona. The session covered all main navigation sections, authentication flow, application hub, inbox, contracts, diary, payments, schedule, and account settings.

**14 findings were identified**: 2 High severity, 7 Medium severity, 5 Low severity.

The most critical issues are:
1. The Diary section renders **177 rows without pagination** — a significant performance risk on real accounts.
2. The **FullCalendar Scheduler license key** is expired/outdated, displaying a warning banner to all users.

No security vulnerabilities (XSS execution, IDOR, admin escalation) were confirmed.

---

## Tested Areas

| Section | URL | Status |
|---------|-----|--------|
| Login page | `/login` | ✅ Explored |
| OAuth authentication | `auth-uat.ep.com` | ✅ Explored |
| Application Hub | `/my/application_hub` | ✅ Explored |
| Profiles | `/my/profiles` | ✅ Explored |
| Diary | `/my/diary` | ✅ Explored |
| My Payments | `/my/payments` | ✅ Explored |
| My Schedule | `/my/schedule` | ✅ Explored |
| Contracts | `/my/contracts` | ✅ Explored |
| DocuSign Integration | `demo.docusign.net` | ✅ Explored |
| Inbox / Messages | `/messages` | ✅ Explored |
| Job Review | `/my/review` | ✅ Explored |
| Account Settings | `/account` | ✅ Explored |
| Account Documents | `/account/documents` | ✅ Explored |
| FAQ | `/faq` | ✅ Explored |
| Error/404 pages | `/admin`, `/my/nonexistent-*` | ✅ Explored |
| Application Hub Personal | `/my/application_hub/personal` | ✅ Explored |

---

## Findings

### 🔴 HIGH Severity

---

#### FINDING-004 — Diary: 177 rows rendered without pagination
**Severity:** HIGH  
**Page:** `/my/diary`  
**Screenshot:** `05-diary-page.png`

**Description:**  
The Diary section renders all diary entries server-side in a single table with no pagination, virtual scrolling, or infinite scroll. In this test session, 177 rows were rendered — all from the same date (9 Jun 2025). On a real artist account with years of diary entries, this could render thousands of rows simultaneously.

**Observed:**
- Row count: 177 rows
- Unique dates: 1 (9 Jun 2025 only — test data not cleaned)
- Unique projects: 2 (Playwright Chitless, PACT Equity)
- No pagination controls
- No date/project filters
- No sort controls
- Data loaded server-side (no lazy API call on scroll)

**Impact:**  
- Page load time degrades significantly with row count (linear DOM growth)
- Memory usage spikes with large datasets
- Poor UX: users cannot filter to relevant work dates
- No way to navigate to historical entries efficiently

**Reproduction Steps:**
1. Log in as `uk_artist_matthew`
2. Navigate to `/my/diary`
3. Observe all entries loaded at once with no pagination

**Recommendation:**  
Implement server-side pagination (page size ~25 rows), add date-range filter, and add project filter. Alternatively, implement client-side virtual scrolling for large datasets.

---

#### FINDING-005 — Schedule: FullCalendar Scheduler license key expired
**Severity:** HIGH  
**Page:** `/my/schedule`  
**Screenshots:** `08-schedule-license-warning.png`, `09-schedule-month-view.png`

**Description:**  
The Schedule page displays a persistent warning banner at the bottom of the calendar:  
> _"Your license key is too old to work with this version. [More Info](https://fullcalendar.io/docs/schedulerLicenseKey#outdated)"_

This is rendered by the `@fullcalendar/scheduler` package when the current license key does not support the installed library version.

**Observed:**
- Warning text visible in DOM: `"Your license key is too old to work with this version."`
- Links to FullCalendar's documentation about outdated keys
- The calendar grid renders, but premium scheduler features (resource views, timeline) may be disabled or watermarked

**Impact:**  
- Legal/compliance: using premium FullCalendar features without a valid license
- Visible user-facing watermark/warning damages professional appearance
- Risk of scheduler features breaking on next FullCalendar update

**Reproduction Steps:**
1. Log in as `uk_artist_matthew`
2. Navigate to `/my/schedule`
3. Observe the license warning in the page body

**Recommendation:**  
Update the FullCalendar Scheduler license key to match the installed version. Contact FullCalendar support or purchase an updated license. Alternatively, downgrade the `@fullcalendar/scheduler` package to match the current license.

---

### 🟡 MEDIUM Severity

---

#### FINDING-002 — Dashboard nav link redirects to /my/profiles (no dedicated dashboard)
**Severity:** MEDIUM / UX  
**Page:** `/my/profiles/dashboard` → redirects to `/my/profiles`

**Description:**  
The "Dashboard" navigation link targets `/my/profiles/dashboard` but the server returns the `/my/profiles` page instead. There is no dedicated artist dashboard view.

**Impact:**  
- Confusing for users who click "Dashboard" expecting a home/overview screen
- The nav label "Dashboard" is misleading if the destination is the Profiles list

**Recommendation:**  
Either implement a dedicated dashboard at `/my/profiles/dashboard` (or `/my/dashboard`) or rename the nav link to "Profiles" to accurately reflect the destination.

---

#### FINDING-007 — Inbox message body shows "Dear None," (name interpolation bug)
**Severity:** MEDIUM  
**Page:** `/messages`  
**Screenshot:** `13-inbox-message-open.png`

**Description:**  
Opening the "Please sign agreement for Playwright Chitless" inbox message shows the salutation:  
> _"Dear None,"_

The artist's first name (`Matthew`) is not being interpolated into the email template. The value `None` suggests a Python/template rendering `None` value where the name was expected.

**Impact:**  
- All artists receiving this notification type see "Dear None," instead of their name
- Damages brand trust and professional appearance
- Indicates a systemic templating bug potentially affecting multiple message types

**Reproduction Steps:**
1. Log in as `uk_artist_matthew`
2. Navigate to `/messages`
3. Click the subject "Please sign agreement for Playwright Chitless"
4. Observe "Dear None," in the greeting

**Recommendation:**  
Review the email/message template for contract notifications. Ensure the artist's `first_name` (or `preferred_name`/`known_as`) is correctly passed to the template renderer. Add a fallback (e.g., "Dear Artist,") if the name is unavailable.

---

#### FINDING-009 — Job Review shows "Connection lost" toast after DocuSign redirect
**Severity:** MEDIUM  
**Page:** `/my/review`  
**Screenshot:** `15-job-review-connection-error.png`  
**Console:** `Failed to load resource: net::ERR_NETWORK_CHANGED @ /my/review/projects?profile_id=3476729`

**Description:**  
When navigating to `/my/review` immediately after returning from the DocuSign signing session, the page displays a persistent toast: _"Connection lost or timed out — Could not establish a connection, are you still connected to the internet?"_

This is caused by `ERR_NETWORK_CHANGED` on the `/my/review/projects?profile_id=3476729` API call. The error is transient — a page reload resolves it. However, the toast persists until manually dismissed by clicking "×".

**Impact:**  
- Confuses users returning from DocuSign signing
- Users may incorrectly believe they've lost their internet connection
- The error clears on reload but the toast doesn't auto-dismiss

**Reproduction Steps:**
1. Log in as `uk_artist_matthew`
2. Go to `/my/contracts` and click "Sign contract"
3. DocuSign loads; dismiss the beforeunload dialog to return
4. Navigate directly to `/my/review`
5. Observe the "Connection lost" error toast

**Recommendation:**  
Add retry logic on the `ERR_NETWORK_CHANGED` error with a brief delay (e.g., 2 retries after 1s). Auto-dismiss the toast after a successful retry. Consider using a reconnection indicator rather than a persistent error toast for transient network changes.

---

#### FINDING-010 — Application Hub Personal form: "Next" allows invalid date to bypass validation
**Severity:** MEDIUM  
**Page:** `/my/application_hub/personal`  
**Screenshot:** `17-form-injection-boundary-test.png`

**Description:**  
The "Next" button on the Personal section of the Application Hub navigates to the Contact section without validating the current form's inputs. An invalid date of birth (`99/99/9999`) is accepted and the user proceeds to the next step.

**Observed:**  
- DOB field accepts `99/99/9999` without error
- "Next" navigates to `/my/application_hub/contact`
- No inline validation message shown

**Impact:**  
- Corrupt data may be submitted at the final Submit step
- Server-side validation may catch it but the UX is poor — errors surface late

**Recommendation:**  
Add per-step client-side validation before allowing "Next" navigation. Validate date format (DD/MM/YYYY), future date rejection, and plausible age range (e.g., > 16 years old).

---

#### FINDING-011 — Application Hub: form state not persisted on browser back navigation
**Severity:** MEDIUM / UX  
**Page:** `/my/application_hub/personal`

**Description:**  
Data entered into the Personal section form is lost when the user navigates forward then uses the browser's Back button to return to the same section.

**Observed:**  
- Enter data in DOB field (`99/99/9999`) and First Name
- Click "Next" → navigated to Contact
- Click browser Back → Personal page re-renders with empty fields

**Impact:**  
- Frustrating UX for users filling out multi-step applications
- Users may re-enter data multiple times if they need to revisit earlier steps

**Recommendation:**  
Persist form state using browser `sessionStorage` or `history.state` on navigate-forward, and restore it on popstate. Alternatively, auto-save each section as the user progresses.

---

#### FINDING-012 — User account dropdown menu not accessible via ARIA tree
**Severity:** MEDIUM / Accessibility  
**Page:** All authenticated pages  
**Screenshot:** `18-user-menu-dropdown.png`

**Description:**  
The user account dropdown menu (containing "Account settings", "Documents", "Log out") is not exposed in the ARIA accessibility tree. The `browser_snapshot` accessibility tool (which reads the ARIA tree) does not detect the dropdown items.

**Observed:**
- Dropdown uses Bootstrap CSS classes (`.dropdown`, `.dropdown-menu`, `.dropdown-toggle`)
- No `aria-haspopup="true"`, `aria-expanded`, or `role="menu"` attributes on the trigger
- Menu items have no `role="menuitem"` attributes
- Screen readers would see only an empty/icon link with no indication that a menu exists

**Impact:**  
- Screen reader users cannot discover "Account settings", "Documents", or "Log out"
- Keyboard navigation to these options is not guaranteed
- WCAG 2.1 AA failure: Success Criterion 4.1.2 (Name, Role, Value)

**Recommendation:**  
Add `aria-haspopup="true"` and `aria-expanded="false/true"` to the toggle button. Add `role="menu"` to the dropdown container and `role="menuitem"` to each `<a>` inside. Provide a descriptive `aria-label` on the trigger button (e.g., `aria-label="Account menu, Matthew Preston"`).

---

#### FINDING-013 — Account Settings: timezone not pre-selected for UK cluster
**Severity:** MEDIUM  
**Page:** `/account`

**Description:**  
The Timezone dropdown in Account Settings defaults to "Please choose one..." for UK cluster accounts. Since the portal knows the user is on the UK cluster, it should pre-select "GMT+01:00 United Kingdom Time" as a sensible default.

**Impact:**  
- Users who don't select a timezone will receive time-based notifications in an incorrect timezone
- UK artists may receive scheduling emails with wrong time representations

**Recommendation:**  
Pre-populate the timezone based on cluster context (UK → `Europe/London`). Prompt the user to confirm/change if needed.

---

### 🔵 LOW Severity

---

#### FINDING-001 — Auth page: 403 on CSS resources + WebGL context overflow
**Severity:** LOW  
**Page:** `https://auth-uat.ep.com` (OAuth login)  
**Console:**
```
[ERROR] Failed to load resource: 403 @ https://auth-uat.ep.com/as/tailwindcss
[ERROR] Failed to load resource: 403 @ https://auth-uat.ep.com/as/tw-animate-css
[WARNING] Too many active WebGL contexts. Oldest context will be lost. (x4)
```

**Description:**  
The PingOne/DaVinci auth page has 403 errors on `tailwindcss` and `tw-animate-css` CSS resource endpoints. These appear to be internal DaVinci platform resources that are not properly served. Additionally, 4 WebGL context overflow warnings come from the PingOne Signals fraud detection SDK.

**Impact:**  
- Low: CSS resources failing on the auth provider's side (not our codebase)
- Auth page may have minor styling degradation

**Recommendation:**  
Report to the PingOne/DaVinci platform team. Monitor whether CSS failures affect auth page rendering.

---

#### FINDING-003 — Profile card links to different subdomain (atmecs.uk.staging)
**Severity:** LOW  
**Page:** `/my/profiles`

**Description:**  
The artist profile card links to `https://atmecs.uk.staging.epcastingportal.com/my/profiles/profile?...` — a different subdomain from the current portal (`uk.staging.epcastingportal.com`).

**Impact:**  
- May trigger a session redirect or re-authentication if subdomains don't share session cookies
- Inconsistent URL pattern for the same logical resource

**Recommendation:**  
Verify that the profile detail link should be on `atmecs.uk.staging.epcastingportal.com` or if it should use the current subdomain `uk.staging.epcastingportal.com`.

---

#### FINDING-006 — DocuSign beforeunload dialog blocks portal navigation
**Severity:** LOW  
**Page:** DocuSign → `uk.staging.epcastingportal.com`

**Description:**  
After clicking "Sign contract" and landing on DocuSign, navigating back to the portal via `page.goBack()` or `page.goto()` times out because DocuSign shows a `beforeunload` dialog. Automation must call `browser_handle_dialog` to accept/dismiss before navigation completes.

**Impact:**  
- Low for end users (the dialog is expected UX)
- High for E2E automation: any test that clicks "Sign contract" must handle the beforeunload dialog

**Recommendation:**  
In Playwright tests, add `page.on('dialog', d => d.accept())` before clicking the "Sign contract" link to prevent automation timeouts.

---

#### FINDING-008 — FAQ link in inbox messages goes to wrong subdomain
**Severity:** LOW  
**Page:** `/messages` (message body modal)

**Description:**  
The contract notification message includes:  
> _"Please see our [FAQ](https://atmecs.uk.staging.epcastingportal.com/faq) if you have questions..."_  

The FAQ link uses `atmecs.uk.staging.epcastingportal.com` instead of `uk.staging.epcastingportal.com`.

**Impact:**  
- Minor inconsistency; both subdomains may serve the same content
- Could cause session issues if subdomains handle auth separately

**Recommendation:**  
Ensure email templates use the primary portal URL (`uk.staging.epcastingportal.com`) for all links.

---

#### FINDING-015 — Inbox badge: no numerical unread count or ARIA label
**Severity:** LOW / Accessibility  
**Page:** All authenticated pages (nav bar)

**Description:**  
The "Inbox" nav item shows a FontAwesome envelope icon when there are unread messages, but:
- No numerical count of unread messages
- No `aria-label` indicating count (e.g., "3 unread messages")
- Screen readers would announce "Inbox" only

**Impact:**  
- Screen reader users cannot determine unread message count
- Visual users must navigate to the inbox to discover how many messages await

**Recommendation:**  
Add unread count text (e.g., `<span aria-label="3 unread messages">3</span>`) to the badge. Fetch this from the existing `/api/account/v1/inbox_counts` endpoint (which already returns 200 on each page load).

---

## Security Testing Summary

| Test | Result |
|------|--------|
| Admin route access (`/admin`) | ✅ 404 — correctly blocked |
| IDOR — guessed payment UUID | ✅ 404 — correctly blocked |
| Path traversal (`../`) | ✅ Resolved safely to valid route |
| XSS in form input (`<script>alert()`) | ✅ Not executed — no console alert |
| SQL injection string in form input | ✅ Accepted as plain text — no error |
| Login redirect protection | ✅ `/login` while authenticated → app hub |
| Session persistence across pages | ✅ Session maintained across all navigation |

---

## Network/API Monitoring Summary

| Page | 4xx/5xx Errors |
|------|---------------|
| Login | None |
| Application Hub | None |
| Diary | None |
| Payments | None |
| Schedule | None |
| Contracts | None |
| Inbox | None |
| Job Review | `ERR_NETWORK_CHANGED` (transient, post-DocuSign) |
| Account Settings | None |
| Auth Page | 403 on `tailwindcss`/`tw-animate-css` (PingOne CDN) |

All portal APIs (inbox_counts, pusher_auth, payments data, review) return 200 under normal navigation.

---

## Accessibility Observations

| Observation | WCAG Criterion | Severity |
|-------------|---------------|---------|
| User account dropdown not in ARIA tree | 4.1.2 Name/Role/Value | Medium |
| Inbox unread badge icon-only, no aria-label | 1.1.1 Non-text Content | Low |
| No skip-to-content link observed on any page | 2.4.1 Bypass Blocks | Low |
| Form labels use custom `generic` elements (not `<label for=>`) | 1.3.1 Info & Relationships | Informational |

---

## Recommended Regression Coverage

Based on findings, the following should be in the permanent regression suite:

| Test | Priority | Finding |
|------|----------|---------|
| Diary row count stays within paginated limit | HIGH | FINDING-004 |
| Schedule page has no license warning | HIGH | FINDING-005 |
| Inbox message salutation contains artist name, not "None" | HIGH | FINDING-007 |
| "Next" on personal form validates DOB format | MEDIUM | FINDING-010 |
| Login page loads without console errors | MEDIUM | Auth |
| All nav sections load without 4xx/5xx | HIGH | General |
| Admin route returns 404 for artist | HIGH | Security |
| DocuSign redirect completes for contract | MEDIUM | Contracts |
| Inbox year filter changes results | MEDIUM | Inbox |
| Archive tab shows correct count | LOW | Inbox |
| Session persists after refresh | HIGH | Auth |

---

## Screenshots Index

| File | Description |
|------|-------------|
| `01-uk-login-page.png` | UK cluster login page |
| `02-oauth-signon-page.png` | PingOne OAuth sign-on with email pre-filled |
| `03-post-login-application-hub.png` | Application Hub after authentication |
| `04-profiles-page.png` | Profiles section (cross-subdomain link noted) |
| `05-diary-page.png` | Diary — full page with 177 unpaginated rows |
| `06-payments-page.png` | Payments with filter table (0 rows) |
| `07-schedule-page.png` | Schedule week view |
| `08-schedule-license-warning.png` | FullCalendar license warning visible |
| `09-schedule-month-view.png` | Schedule month view |
| `10-contracts-page.png` | Contracts — pending contract visible |
| `11-docusign-redirect.png` | DocuSign signing page after redirect |
| `12-inbox-page.png` | Inbox with contract notification |
| `13-inbox-message-open.png` | Message modal — "Dear None," visible |
| `14-job-review-page.png` | Job Review — no reviews for test account |
| `15-job-review-connection-error.png` | Connection lost toast after DocuSign session |
| `16-application-personal.png` | Personal section form |
| `17-form-injection-boundary-test.png` | XSS/SQL injection test inputs |
| `18-user-menu-dropdown.png` | Account dropdown menu (CSS only, no ARIA) |
| `19-account-settings.png` | Account settings — timezone not pre-selected |
| `20-account-documents.png` | Account documents — T&C PDF link |
| `21-404-error-page.png` | 404 error page |

---

## Generated Playwright Tests

**File:** `ai-generated-tests/uk-artist-exploratory-session-2026-05-19.generated.spec.ts`

### Test suite breakdown:

| Describe block | Tests |
|----------------|-------|
| Authentication — UK artist | 5 tests |
| Navigation — UK artist post-login | 8 tests |
| Diary — UK artist | 2 tests |
| Payments — UK artist | 4 tests |
| Schedule — UK artist | 3 tests |
| Contracts — UK artist | 3 tests |
| Inbox — UK artist | 5 tests |
| Account Settings — UK artist | 3 tests |
| Security & authorisation | 4 tests |
| Application Hub — form boundary tests | 3 tests |
| Error pages | 1 test |
| **Total** | **41 tests** |

---

## Suggested Improvements

### Immediate (before next release)
1. **Fix "Dear None,"** in contract notification email template
2. **Update FullCalendar Scheduler license key** to eliminate the visible warning

### Short term (within sprint)
3. **Implement Diary pagination** (server-side, max 25 rows per page)
4. **Pre-select UK timezone** in Account Settings for UK cluster
5. **Add per-step form validation** in Application Hub before "Next" navigation
6. **Add form state persistence** using sessionStorage in Application Hub

### Medium term (technical debt)
7. **Fix ARIA accessibility** of user account dropdown (`aria-haspopup`, `aria-expanded`, `role="menu"`)
8. **Add numerical unread count** to inbox badge with ARIA label
9. **Add retry logic** for transient network errors on `/my/review`
10. **Persist form state** on browser back navigation across all multi-step forms

### Long term / monitoring
11. Monitor `ERR_NETWORK_CHANGED` error rate on Job Review after DocuSign flows
12. Track if PingOne CDN 403 errors affect auth page rendering
13. Add skip-to-content navigation link on all pages

---

## Risk Areas Identified

| Area | Risk | Likelihood | Impact |
|------|------|------------|--------|
| Diary unpaginated data | Production accounts may have 1000+ rows | High | High |
| FullCalendar license | May break on next upgrade | Medium | Medium |
| Email template personalization | "None" bug likely affects all contract emails | High | Medium |
| Timezone default | Users in UK may have incorrect time notifications | High | Low |
| Form validation bypass | Invalid application data submitted | Medium | Medium |

---

*Report generated by autonomous AI QA agent using MCP-driven Playwright browser automation.*
