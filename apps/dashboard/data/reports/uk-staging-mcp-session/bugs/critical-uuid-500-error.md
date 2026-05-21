# [P1 CRITICAL] Valid UUID Profile Identifier Returns HTTP 500 Internal Server Error

**ID:** F-13  
**Severity:** Critical (P1)  
**Type:** Unhandled Server Exception / Missing Null-Check  
**Environment:** UK Staging (`uk.staging.epcastingportal.com`)  
**Tested as:** Artist — Matthew Preston  
**Date:** 2026-05-19  
**Screenshot:** `25-invalid-profile-uuid-500.png`

---

## Description

Navigating to the profile detail page with a valid UUID format that does not correspond to any existing profile causes an unhandled HTTP 500 Internal Server Error. The error is displayed raw on the page with the heading "Internal Server Error".

This contrasts with a non-UUID string (e.g., `INVALID_NOT_A_UUID`) which correctly returns a user-friendly HTTP 404 "Not Found" page — indicating that UUID format validation exists, but the database lookup for a valid-format but non-existent UUID is not handling the null/empty result gracefully.

---

## Steps to Reproduce

1. Log in to `https://uk.staging.epcastingportal.com`.
2. Navigate to:  
   `https://uk.staging.epcastingportal.com/my/profiles/profile?profile_identifier=00000000-0000-0000-0000-000000000000`
3. Observe HTTP 500 error page.

**Comparison (works correctly):**  
`https://uk.staging.epcastingportal.com/my/profiles/profile?profile_identifier=INVALID_NOT_A_UUID`  
→ Returns proper 404 "Not Found" page.

---

## Expected Result

- HTTP 404 response with a user-friendly error page: "Profile not found."
- Optionally: a redirect to `/my/profiles` with an error message.

## Actual Result

- Page heading: "Internal Server Error"
- HTTP Status: 500
- Console error: `Failed to load resource: the server responded with a status of 500`

---

## Root Cause (Hypothesis)

The server-side controller validates that `profile_identifier` matches UUID format, then performs a database lookup. When no row is found for a valid UUID, the code does not check for null/empty result before proceeding, causing an unhandled exception/500.

**Code pattern likely missing:**
```python
# Missing null check after DB lookup:
profile = db.find(profile_identifier)
if not profile:
    raise Http404  # <-- this is not happening for valid UUIDs
```

---

## Impact

- **Security Risk:** In production, 500 errors may expose stack traces, framework version information, or internal paths.
- **UX Impact:** Confusing raw error page with no recovery path.
- **IDOR surface:** A malicious user could enumerate UUIDs to detect when a 500 vs 404 is returned, potentially inferring information about internal data.

---

## Suggested Fix

Add a null/404 check after the database lookup for any valid UUID that resolves to no record:

```python
profile = db.find_by_uuid(profile_identifier)
if profile is None:
    return render_404("Profile not found")
```
