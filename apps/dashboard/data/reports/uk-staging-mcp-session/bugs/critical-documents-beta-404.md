# [P1 CRITICAL] "Documents Beta" Navigation Tab Returns HTTP 404

**ID:** F-06  
**Severity:** Critical (P1)  
**Type:** Broken Navigation / Server Error  
**Environment:** UK Staging (`uk.staging.epcastingportal.com`)  
**Tested as:** Artist — Matthew Preston  
**Date:** 2026-05-19  
**Screenshot:** `19-documents-error.png`

---

## Description

The "Documents Beta" tab in the artist profile sub-navigation links to `/my/documents`. When navigated to, the server returns an HTTP 404 error with page title "Error | Entertainment Partners" and the message "The page or resource you are looking for could not be found." A console error is also generated.

This is a navigable link in the primary UI that leads to a dead-end error page — users attempting to manage their identity documents encounter a server error with no recovery path.

---

## Steps to Reproduce

1. Log in to `https://uk.staging.epcastingportal.com` as an artist.
2. Navigate to **Profiles** → click the profile card.
3. From the profile sub-navigation, click **"Documents Beta"**.
4. Observe the HTTP 404 error page.

**Alternatively:** Navigate directly to `https://uk.staging.epcastingportal.com/my/documents`.

---

## Expected Result

A functioning document management page where artists can upload and manage their identity documents (passport, proof of address, visa, DBS certificate).

## Actual Result

- Page title: "Error | Entertainment Partners"
- Page heading: "Not Found"
- Body: "The page or resource you are looking for could not be found."
- Console: `Failed to load resource: the server responded with a status of 404`
- HTTP Status: 404

---

## Additional Context

- The Application Hub wizard step `/my/application_hub/documents` works correctly and shows the same document upload fields — confirming the backend exists.
- The profile sub-nav link is pointing to the wrong URL (`/my/documents` instead of `/my/application_hub/documents` or a dedicated endpoint).
- The "Documents Beta" label suggests this may be a feature in active development, but it should either work or be hidden from production navigation.

---

## Impact

- **User Impact:** Artists cannot access their document management area from the profile navigation.
- **Compliance Risk:** Document upload is required for right-to-work verification. Blocked access could delay onboarding.

---

## Suggested Fix

Either:
1. Implement the `/my/documents` route with proper document management functionality, OR
2. Remove the "Documents Beta" tab from the profile sub-navigation until the feature is ready, OR
3. Redirect `/my/documents` to the equivalent page in the Application Hub (`/my/application_hub/documents`).
