# Exploratory Testing Report — UK Cluster (Artist)
**Date:** 2026-05-19  
**Agent:** Autonomous MCP QA Agent  
**Persona:** Artist — Matthew Preston (`ukcasting+user1234@ep-uk.testinator.com`)  
**Cluster:** `https://uk.staging.epcastingportal.com`  
**Session Type:** Full exploratory — MCP-driven browser automation  
**Profile ID:** `b2988f33-bea7-4aca-af08-4c0f848f8835` (Profile #3476729)

---

## Executive Summary

The agent successfully authenticated, mapped all primary navigation routes, and performed deep exploratory testing across profile management, application wizard, messaging, payments, contracts, and account settings. A total of **19 findings** were identified — 3 critical (P1), 5 high (P2), 7 medium (P3), 4 low/informational.

---

## Tested Areas

| Area | URL | Status |
|------|-----|--------|
| Login (OAuth) | `/login` → `auth-uat.ep.com` | ✅ Passes |
| My Profiles list | `/my/profiles` | ✅ Passes |
| Profile Details | `/my/profiles/profile?profile_identifier=...` | ✅ Passes with findings |
| Photographs | `/my/profiles/photographs?profile_identifier=...` | ✅ Passes |
| Training | `/my/profiles/training?profile_id=...` | ✅ Passes |
| Documents Beta | `/my/documents` | ❌ 404 Broken |
| Forms | `/my/profiles/forms?profile_identifier=...` | ✅ Passes with findings |
| Diary | `/my/diary` | ✅ Passes |
| Payments | `/my/payments` | ✅ Passes with findings |
| My Schedule | `/my/schedule` | ✅ Passes |
| Contracts | `/my/contracts` | ✅ Passes |
| Job Review | `/my/review` | ✅ Passes |
| Inbox / Messages | `/messages` | ✅ Passes |
| Account Settings | `/account` | ✅ Passes with findings |
| Account Documents | `/account/documents` | ✅ Passes |
| FAQ | `/faq` | ✅ Passes |
| Manage Profiles | `/my/profiles/manage` | ✅ Passes |
| Dashboard link | `/my/profiles/dashboard` | ❌ Redirects to profiles list |
| Application Hub (wizard) | `/my/application_hub` | ✅ Passes with findings |
| Logout page | `/logout_page` | ✅ Passes |

---

## Findings

### F-01 · [P2 HIGH] Cross-Subdomain Profile Link Requires Re-Authentication
**Severity:** High  
**Area:** My Profiles  
**Screenshot:** `05-my-profiles.png`

**Description:**  
From `/my/profiles`, clicking on the profile card navigates to `https://atmecs.uk.staging.epcastingportal.com/my/profiles/profile?...` (a different subdomain). The user is immediately redirected to the login page of that subdomain and must re-authenticate.

**Steps to Reproduce:**
1. Log in to `uk.staging.epcastingportal.com` as an artist.
2. Navigate to **Profiles**.
3. Click the profile card for "Matthew Preston — Atmecs UK".
4. Observe redirect to `atmecs.uk.staging.epcastingportal.com/login`.

**Expected:** SSO/session sharing between `uk.staging` and `atmecs.uk.staging` subdomains OR a single-domain experience.  
**Actual:** User forced to re-authenticate on a different subdomain.

---

### F-02 · [P3 MEDIUM] Section Expand/Collapse Icon State Inverted on Profile Page
**Severity:** Medium  
**Area:** Profile Details — Collapsible Sections  
**Screenshot:** `12-profile-details.png`

**Description:**  
On initial load of the profile page, all section headings display the `expand_less` (upward chevron) icon — which conventionally means "currently open / click to collapse" — yet no content is visible inside the sections. Clicking a heading changes the icon to `expand_more` (downward chevron) while content becomes visible. The icon state is the inverse of standard UX convention.

**Steps to Reproduce:**
1. Navigate to profile details page.
2. Observe section headers showing `expand_less` icon with no content.
3. Click a section header; content appears but icon now shows `expand_more`.

**Expected:** `expand_more` when collapsed; `expand_less` when expanded.  
**Actual:** Icons are inverted relative to visible content state.

---

### F-03 · [P3 MEDIUM] Unsaved Profile Data Persists Across Navigation Without Explicit Save
**Severity:** Medium  
**Area:** Profile Details — Key Information  

**Description:**  
Data entered into the Stage Name field persisted to the server on Tab/blur (auto-save) without any explicit Save button, confirmation, or save indicator. The auto-save sends a POST to `/my/profiles/profile/update` silently. Users have no confirmation their data was saved and no undo mechanism.

**Steps to Reproduce:**
1. Open the profile details page and expand "Key Information".
2. Enter text into the "Stage name" field (e.g., `Test Name`).
3. Tab to the next field.
4. Observe: data is silently POSTed to server (no toast, no indicator).

**Expected:** A save indicator (spinner, "Saved ✓" toast, or an explicit Save button) should appear.  
**Actual:** Silent auto-save with no feedback.

---

### F-04 · [P2 HIGH] Auto-Save Profile Update: No Visual Feedback
**Severity:** High  
**Area:** Profile Details  
**Network:** `POST /my/profiles/profile/update → 200`

**Description:**  
Same as F-03 in cause. The auto-save mechanism provides zero user feedback. If the save fails (network error, server error), the user has no indication. If it succeeds, the user may navigate away thinking their data was not saved and attempt to re-enter it.

**Expected:** Success/failure indicators after auto-save.  
**Actual:** No UI change on save.

---

### F-05 · [P3 MEDIUM] Training Page Has No "Add Training" Button
**Severity:** Medium  
**Area:** Profile — Training  
**Screenshot:** (captured via training page navigation)

**Description:**  
The Training page shows a table with columns: Course, Provider, Category, Enrollment Date, Expiry Date, Status — but no button to add a new training record. The only way to view the table controls is via pagination. The UI is read-only with no create flow.

**Expected:** An "Add Training" button or similar CTA to create new records.  
**Actual:** Table with no add functionality visible.

---

### F-06 · [P1 CRITICAL] "Documents Beta" Profile Tab Returns HTTP 404
**Severity:** Critical  
**Area:** Profile Navigation  
**Screenshot:** `19-documents-error.png`  
**Console Error:** `Failed to load resource: the server responded with a status of 404`

**Description:**  
The "Documents Beta" link in the profile sub-navigation points to `/my/documents`, which returns a 404 Not Found error with the page title "Error | Entertainment Partners". This is a broken navigation link that leads to a dead-end error page.

**Steps to Reproduce:**
1. Navigate to profile details (`/my/profiles/profile?profile_identifier=...`).
2. Click the "Documents Beta" tab.
3. Observe HTTP 404 error page.

**Expected:** A functioning documents management page.  
**Actual:** 404 error page with console error.

---

### F-07 · [P3 MEDIUM] Profile Sub-Nav Tabs Render as Non-Semantic `<div>` on Forms Page
**Severity:** Medium  
**Area:** Profile — Forms  

**Description:**  
On the Forms page (`/my/profiles/forms?...`), the profile sub-navigation tabs (Details, Photographs, Training, Documents Beta, Forms) are rendered as generic `<div>` elements with `cursor: pointer`, instead of `<a>` link elements as they appear on other profile pages. This breaks keyboard navigation (no Tab focus, no Enter key activation) and screen reader accessibility.

**Expected:** Consistent `<a>` link elements for navigation tabs across all sub-pages.  
**Actual:** `<div>` elements on Forms page; `<a>` elements on other pages.

---

### F-08 · [P3 MEDIUM] Account Settings Email Field Uses `type="text"` Instead of `type="email"`
**Severity:** Medium  
**Area:** Account Settings  
**Screenshot:** `20-account-settings.png`

**Description:**  
The email address input on `/account` uses `<input type="text">` instead of `<input type="email">`. This means:
- No browser-native email format validation.
- Mobile users do not get the email keyboard layout.
- Accessibility tools may not announce the field as an email input.

**Expected:** `<input type="email">` for the email field.  
**Actual:** `<input type="text">`.

---

### F-09 · [P2 HIGH] Dashboard Nav Link Redirects to Profiles List Instead of a Dashboard View
**Severity:** High  
**Area:** Navigation  

**Description:**  
The top navigation "Dashboard" link has `href="/my/profiles/dashboard"` but navigating to this URL redirects to `/my/profiles` (the profiles list). No dedicated artist dashboard page exists. The label "Dashboard" creates a misleading expectation.

**Steps to Reproduce:**
1. Click "Dashboard" in the top navigation.
2. Observe redirect to `/my/profiles`.

**Expected:** A dedicated dashboard showing booking status, recent activity, profile completeness, upcoming work.  
**Actual:** Redirect to the profiles list page.

---

### F-10 · [P2 HIGH] Payments Table Overflows Horizontally on Mobile Viewport
**Severity:** High  
**Area:** Payments — Responsive Design  
**Screenshot:** `23-mobile-payments.png`

**Description:**  
At 390×844px (iPhone-class viewport), the payments table (`TABLE.components-table-TableComponent`, `THEAD`, `TR`, `TH`) extends beyond the viewport width with no horizontal scroll container. Column headers overflow off-screen, making all data inaccessible on mobile.

**Steps to Reproduce:**
1. Set viewport to 390×844.
2. Navigate to `/my/payments`.
3. Observe horizontal overflow of the table.

**Expected:** Responsive table with horizontal scroll or card-based layout on mobile.  
**Actual:** Raw overflow with no scroll, content clipped off-screen.

---

### F-11 · [P3 MEDIUM] Redirect from `/my/application_hub/personal` to Welcome Page Has No User Message
**Severity:** Medium  
**Area:** Application Hub  

**Description:**  
Directly navigating to `/my/application_hub/personal` (a deep wizard step) silently redirects the user to the welcome page without any explanation. Users bookmarking deep wizard links or following external links will be confused.

**Expected:** A user-friendly message such as "Please accept the Terms & Conditions to continue" with a button to proceed.  
**Actual:** Silent redirect.

---

### F-12 · [P3 MEDIUM] Terms & Conditions Checkboxes Not Accessible (Non-Semantic Elements)
**Severity:** Medium  
**Area:** Application Hub — Welcome  
**Screenshot:** `24-tc-accepted-start-enabled.png`

**Description:**  
The T&C acceptance checkboxes on the Application Hub welcome page are implemented as generic `<div>` elements with `cursor: pointer` and Bootstrap's `glyphicon-unchecked/checked` classes. They are not `<input type="checkbox">` or `role="checkbox"` elements, making them inaccessible via keyboard or screen reader.

**Expected:** `<input type="checkbox">` with associated `<label>`, or ARIA role="checkbox" with keyboard handling.  
**Actual:** Non-semantic div elements.

---

### F-13 · [P1 CRITICAL] Valid UUID Format in Profile URL Returns HTTP 500 Internal Server Error
**Severity:** Critical  
**Area:** Profile — Error Handling  
**Screenshot:** `25-invalid-profile-uuid-500.png`  
**Console Error:** `Failed to load resource: the server responded with a status of 500`

**Description:**  
Accessing `/my/profiles/profile?profile_identifier=00000000-0000-0000-0000-000000000000` (a valid UUID format with no matching record) returns a raw HTTP 500 Internal Server Error displayed directly on the page as "Internal Server Error". 

Contrast: An invalid (non-UUID) string returns a proper 404 page.

**Steps to Reproduce:**
1. Navigate to `/my/profiles/profile?profile_identifier=00000000-0000-0000-0000-000000000000`.
2. Observe HTTP 500 page with "Internal Server Error" heading.

**Expected:** HTTP 404 with a user-friendly "Profile not found" message.  
**Actual:** HTTP 500 exposing an internal server error.

**Security Note:** This could expose implementation details or stack traces in production if error handling is insufficient.

---

### F-14 · [P3 MEDIUM] Payments Table Column Headers Include Raw Icon Names in Accessible Text
**Severity:** Medium  
**Area:** Payments — Accessibility  

**Description:**  
Column header accessible text in the payments table includes raw Material icon ligature names (e.g., "Project Nameswap_vert", "Deposit Datearrow_downward_alt"). Screen readers would announce these verbatim, e.g. "Project Name swap vert" or "Deposit Date arrow downward alt", which is meaningless to blind users.

**Expected:** Icon should be wrapped in a `<span aria-hidden="true">` element so it is excluded from accessible text.  
**Actual:** Icon text is part of the column header's accessible name.

---

### F-15 · [P3 MEDIUM] Profile Page Has No `<h1>` — Broken Heading Hierarchy
**Severity:** Medium  
**Area:** Profile Details — Accessibility  

**Description:**  
The profile detail page starts its heading hierarchy at `<h3>` ("Matthew Preston[3476729]") with no `<h1>` or `<h2>` parent. The heading `<h4>` ("Update calendar availability") is nested under `<h3>`. This breaks WCAG 2.1 (SC 1.3.1 — Info and Relationships) as heading levels must not be skipped, and the page has no primary landmark heading.

**Additionally:** All section headings embed icon names ("Key Information expand_less") in their accessible text via Material icon fonts.

**Expected:** Proper heading hierarchy starting with `<h1>` for the page title; icons excluded from heading text with `aria-hidden`.  
**Actual:** No `<h1>`; headings start at `<h3>`; icon names embedded in heading text.

---

### F-16 · [LOW] Authenticated User Accessing `/login` Redirects to `/my/application_hub`
**Severity:** Low  
**Area:** Authentication — Session Management  

**Description:**  
When an authenticated user navigates to `/login`, they are redirected to `/my/application_hub` instead of a more contextually appropriate destination such as `/my/profiles` or `/my/profiles/dashboard`. The Application Hub is appropriate only for incomplete profiles; for fully active profiles it is not the user's intended home.

**Expected:** Redirect authenticated users to `/my/profiles` or `/my/profiles/dashboard`.  
**Actual:** Redirect to `/my/application_hub`.

---

### F-17 · [P1 CRITICAL] Application Wizard Allows Skipping All Required Fields Without Validation
**Severity:** Critical  
**Area:** Application Hub — Form Validation  
**Screenshot:** `28-validation-bypass.png`

**Description:**  
The Application Hub wizard does not enforce required field validation on the client side. Clicking "Next" on the Personal step with all required fields empty (Title, First name, Surname, Gender, Date of Birth, Nationality) immediately navigates to the Contact step with no error messages. This pattern was confirmed across all wizard steps.

**Steps to Reproduce:**
1. Navigate to `/my/application_hub/personal`.
2. Leave all fields empty (Title, First name, Surname, Gender, Date of Birth, Nationality).
3. Click "Next".
4. Observe navigation to `/my/application_hub/contact` with no validation errors.

**Expected:** Validation errors displayed inline beside required fields; navigation blocked until fields are filled.  
**Actual:** All steps can be skipped; required fields are not enforced.

---

### F-18 · [P2 HIGH] Share Code Dropdown Uses Instructional Text as a Selectable Default Option
**Severity:** High  
**Area:** Application Hub — Documents Step  

**Description:**  
The "Do you have a share code to prove your right to work in the UK?" dropdown has a default option with value `"placeholder"` whose display text is the instructional sentence: *"Non British or Irish nationals are required to provide a Home Office share code."* This instruction text will be submitted as the field's value if users don't change the selection, polluting the data. It should instead use `<option disabled selected value="">` or be shown as a `<label>`.

**Expected:** A proper disabled placeholder ("Please select...") separate from the instructional copy.  
**Actual:** Instructional copy used as a selectable (and submittable) option value.

---

### F-19 · [P2 HIGH] External Links Missing `rel="noopener noreferrer"`
**Severity:** High  
**Area:** Application Hub — Documents Step  

**Description:**  
Two external links on the Documents wizard step lack security attributes:
- The DBS gov.uk link (`target="_blank"`) has no `rel="noopener noreferrer"`, leaving it vulnerable to tab-napping attacks.
- A Google Chrome download link has neither `target="_blank"` nor `rel` attributes, so clicking it navigates the user away from the application.

**Expected:** All external links should have `target="_blank" rel="noopener noreferrer"`.  
**Actual:** Missing `rel` attributes; one link also missing `target="_blank"`.

---

## Inbox UX Finding

The **Inbox page heading** ("Your Inbox") does not update when switching to the "Archive" tab. The heading remains "Your Inbox" even when viewing archived messages. This is a minor UX inconsistency.

---

## Summary Table

| ID | Severity | Area | Description |
|----|----------|------|-------------|
| F-06 | P1 Critical | Profile Navigation | Documents Beta link → 404 |
| F-13 | P1 Critical | Profile Error Handling | Valid UUID → HTTP 500 |
| F-17 | P1 Critical | Application Hub | No form validation on wizard |
| F-01 | P2 High | My Profiles | Cross-subdomain re-auth required |
| F-04 | P2 High | Profile | No save feedback on auto-save |
| F-09 | P2 High | Navigation | Dashboard link → profiles list |
| F-10 | P2 High | Payments | Mobile table overflow |
| F-18 | P2 High | App Hub Documents | Share code placeholder as value |
| F-19 | P2 High | App Hub Documents | External links missing noopener |
| F-02 | P3 Medium | Profile | Expand/collapse icon inverted |
| F-03 | P3 Medium | Profile | Auto-save without feedback |
| F-05 | P3 Medium | Training | No Add Training button |
| F-07 | P3 Medium | Profile Forms | Non-semantic nav tabs |
| F-08 | P3 Medium | Account Settings | Email field type="text" |
| F-11 | P3 Medium | App Hub | Silent redirect without message |
| F-12 | P3 Medium | App Hub | T&C checkboxes not accessible |
| F-14 | P3 Medium | Payments | Icon names in accessible text |
| F-15 | P3 Medium | Profile | No h1, broken heading hierarchy |
| F-16 | Low | Auth | Authenticated /login redirect |

---

## Recommended Regression Coverage

The following flows should be automated with Playwright regression tests:

1. **Login flow** — OAuth redirect, credential entry, "Welcome back" → Continue
2. **Profile navigation** — All 5 sub-tabs load without error
3. **Auto-save** — Field change → blur → verify POST `/my/profiles/profile/update` fires and returns 200
4. **404 handling** — `/my/documents` should not appear as a navigation link (or should return 404 gracefully)
5. **500 on invalid UUID** — Verify graceful 404 handling for valid UUID format with no matching record
6. **Payments table** — Column sort, inline filters, empty state display
7. **Inbox year filter** — Year change triggers correct API call
8. **Application Hub** — Each wizard step loads; "Previous" link works; validation should be added
9. **Mobile responsiveness** — Payments table at 390px viewport
10. **External links** — Security attribute audit (`rel="noopener noreferrer"`)

---

## Accessibility Summary (WCAG 2.1 Observations)

| Criterion | Issue | Pages Affected |
|-----------|-------|----------------|
| SC 1.3.1 Info & Relationships | No `h1`; skipped heading levels | Profile detail |
| SC 4.1.2 Name, Role, Value | Checkboxes as `<div>` | App Hub Welcome |
| SC 4.1.2 Name, Role, Value | Nav tabs as `<div>` on Forms page | Profile Forms |
| SC 1.4.1 Use of Color | Icon-only visual state for expand/collapse | Profile detail |
| SC 2.1.1 Keyboard | Div-based checkboxes not keyboard focusable | App Hub Welcome |

---

## Evidence Files

| File | Description |
|------|-------------|
| `01-login-page.png` | Login page initial state |
| `02-oauth-email.png` | OAuth email entry |
| `03-auth-success.png` | Authentication success screen |
| `04-post-login-welcome.png` | Welcome page post-login |
| `05-my-profiles.png` | My Profiles list |
| `06-diary-empty.png` | Empty diary |
| `07-payments.png` | Payments table |
| `08-payments-filter-xss-test.png` | XSS boundary test in filter |
| `09-contracts.png` | Contracts page |
| `10-inbox.png` | Inbox page |
| `11-manage-profiles.png` | Manage profiles |
| `12-profile-details.png` | Profile detail overview |
| `13-profile-key-info.png` | Key Information section expanded |
| `14-calendar-modal-stuck.png` | Calendar UI investigation |
| `17-profile-default-state.png` | Profile default state |
| `18-photographs.png` | Photographs upload slots |
| `19-documents-error.png` | Documents Beta 404 error |
| `20-account-settings.png` | Account settings |
| `21-faq.png` | FAQ page |
| `22-mobile-profiles.png` | Mobile profiles view |
| `23-mobile-payments.png` | Mobile payments overflow |
| `24-tc-accepted-start-enabled.png` | T&C accepted, Start enabled |
| `25-invalid-profile-uuid-500.png` | HTTP 500 on invalid UUID |
| `26-application-hub.png` | Application Hub summary |
| `27-application-personal.png` | Personal wizard step |
| `28-validation-bypass.png` | Validation bypass evidence |
| `29-documents-step.png` | Documents wizard step |
| `30-logout-page.png` | Logout confirmation |
| `31-appearance-step.png` | Appearance wizard step |
