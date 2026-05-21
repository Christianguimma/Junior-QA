# Exploratory Session Report

- Session: uk-staging-artist-2026-05-18
- Goal: Exploratory testing as an artist on UK Staging Casting Portal
- Status: completed
- Started: 2026-05-18T15:35:00.000Z
- Ended: 2026-05-18T15:48:00.000Z
- Environment: staging
- Persona: uk-artist
- Base URL: https://uk.staging.epcastingportal.com

## Findings Summary

| Severity | Category | Type | Title | URL | Bug Report |
|----------|----------|------|-------|-----|------------|
| High | functional | auth-redirect | Profile card click redirects to unauthenticated subdomain causing session loss | https://uk.staging.epcastingportal.com/my/profiles | [bug report](bugs/high-profile-cross-domain-redirect.md) |
| Medium | functional | routing-error | Permission Denied shown when came_from points to admin resource | https://uk.staging.epcastingportal.com/config/users/edit | [bug report](bugs/medium-permission-denied-came-from.md) |
| Low | visual | ui-warning | Scheduler license key warning visible to users on My Schedule | https://uk.staging.epcastingportal.com/my/schedule | [bug report](bugs/low-scheduler-license-key.md) |

## Generated Tests

| Title | Flow Category | Status | Confidence | File Path |
|-------|---------------|--------|------------|-----------|
| Artist login via EP auth flow | authentication | passed | high | tests/uk-artist-login.spec.ts |
| Navigate to Diary and verify work entries | navigation | passed | high | tests/uk-artist-diary.spec.ts |
| Navigate to My Payments and verify table | navigation | passed | high | tests/uk-artist-payments.spec.ts |
| Navigate to My Schedule and view calendar | navigation | passed | medium | tests/uk-artist-schedule.spec.ts |
| Navigate to Contracts and verify pending contract | functional | passed | high | tests/uk-artist-contracts.spec.ts |
| Open Inbox and verify unread message | functional | passed | high | tests/uk-artist-inbox.spec.ts |
| Profile card click stays on same domain | functional | failed | high | tests/uk-artist-profile-redirect.spec.ts |

## Executed Steps

1. navigate - Navigate to UK staging login page - success
2. click - Click Log In button on landing page - success
3. type - Enter artist email address ukcasting+user1234@ep-uk.testinator.com - success
4. click - Click Continue to proceed to password screen - success
5. type - Enter artist password on EP auth screen - success
6. click - Click Sign in button - success
7. click - Click Continue on Welcome back confirmation screen - success
8. navigate - Navigate to Dashboard via nav link - success
9. click - Click Profiles nav link to view My Profiles - success
10. click - Click Diary nav link to view work diary entries - success
11. click - Click My Payments nav link to view payments table - success
12. click - Click My Schedule nav link to view calendar - success
13. click - Click Contracts nav link to view pending contracts - success
14. click - Click Job Review nav link to view provisional job figures - success
15. click - Click Inbox nav link to view messages - success
16. click - Click Matthew Preston profile card - failed

## Step Observations

Step 16 failed: clicking the profile card redirected to `https://atmecs.uk.staging.epcastingportal.com/login` (a different subdomain) instead of staying on `uk.staging.epcastingportal.com`. The user session was lost and a login page for "Atmecs UK - DO NOT USE" was displayed.

## Coverage Summary

- Pages visited: 8
- Explored areas: Login Flow, Dashboard, Profiles, Diary, My Payments, My Schedule, Contracts, Job Review, Inbox
- Unexplored areas: Profile Edit, FAQ, Account Settings, Archive Inbox, Signed Contracts Detail
- Interactive elements explored: 16 / 22 (72%)
