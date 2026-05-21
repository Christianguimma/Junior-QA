# Profile Card Click Redirects to Unauthenticated Subdomain

| Severity | High |
|----------|------|
| Category | functional |
| Environment | staging |
| URL | https://uk.staging.epcastingportal.com/my/profiles |

## Summary

When an authenticated artist clicks their profile card on the My Profiles page, they are redirected to a different subdomain (`atmecs.uk.staging.epcastingportal.com`) instead of staying on the current domain (`uk.staging.epcastingportal.com`). The session cookie is not valid on the new subdomain, so the user is presented with an unauthenticated login page and effectively logged out.

## Steps To Reproduce

1. Navigate to https://uk.staging.epcastingportal.com
2. Log in as artist `ukcasting+user1234@ep-uk.testinator.com` with password `April@2026$`
3. Click Dashboard in the nav bar (lands on My Profiles page)
4. Click on the "Matthew Preston" profile card
5. Observe the URL and page title after redirect

## Expected Result

The artist should be taken to their profile detail page on `https://uk.staging.epcastingportal.com/my/profiles/profile?profile_identifier=...` while remaining authenticated.

## Actual Result

The browser is redirected to `https://atmecs.uk.staging.epcastingportal.com/login?came_from=/my/profiles/profile?profile_identifier=...`. The session is lost and the user sees a login page titled "Welcome to Atmecs UK - DO NOT USE".
