# Permission Denied When Artist Follows came_from Admin URL

| Severity | Medium |
|----------|--------|
| Category | functional |
| Environment | staging |
| URL | https://uk.staging.epcastingportal.com/config/users/edit?id=33011268-cc9d-48bf-ac09-ea0874ee0d3a |

## Summary

When an artist logs in via a URL containing a `came_from` parameter pointing to an admin-only resource (`/config/users/edit`), they are successfully authenticated but then redirected to that admin page and shown a "Permission Denied" error. The `came_from` redirect should validate the destination against the user's role before redirecting, and fall back to the artist dashboard for non-admin users.

## Steps To Reproduce

1. Open the URL: https://uk.staging.epcastingportal.com/login?came_from=%2Fconfig%2Fusers%2Fedit%3Fid%3D33011268-cc9d-48bf-ac09-ea0874ee0d3a
2. Click Log In and authenticate as artist `ukcasting+user1234@ep-uk.testinator.com`
3. Complete the EP auth flow and click Continue on the Welcome back screen
4. Observe the page the user lands on

## Expected Result

After successful artist login, the user should be redirected to their own dashboard (`/my/profiles`) or a safe fallback page, not an admin resource they cannot access.

## Actual Result

The artist is redirected to `/config/users/edit?id=33011268-cc9d-48bf-ac09-ea0874ee0d3a` and sees "Permission Denied — You are not able to access the requested resource."
