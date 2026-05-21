# Overlapping elements detected

| Field | Value |
| --- | --- |
| Severity | Low |
| Category | Visual |
| Environment | local |
| URL | https://uk.staging.epcastingportal.com/login |
| Reproducibility confidence | high |

## Summary

Elements html and body overlap in the desktop layout.

## Steps To Reproduce

1. Open https://uk.staging.epcastingportal.com/login
2. Review layout at desktop viewport.
3. Inspect html.

## Expected Result

Layout renders cleanly without overlap, clipping, or viewport overflow.

## Actual Result

Elements html and body overlap in the desktop layout.

## Screenshots

- [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127997541/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127997541/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127997541/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png)

## Evidence

- [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127997541/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png) (screenshot)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127997541/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png) (screenshot)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127997541/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png) (screenshot)

## Console Logs

- None captured.

## Failed Network Requests

- None captured.

## Suspected Cause

Elements html and body overlap in the desktop layout.



## Visual Details

| Field | Value |
| --- | --- |
| Viewport | desktop |
| Issue type | overlapping-elements |
| Affected selector | html |
| Visual diff ratio | n/a |

### Recommendation

Adjust spacing, z-index, or responsive layout rules to prevent overlap.






## Generated Playwright Tests

- None recorded.
