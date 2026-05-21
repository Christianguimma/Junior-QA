# Possible low contrast text

| Field | Value |
| --- | --- |
| Severity | Medium |
| Category | Accessibility |
| Environment | local |
| URL | https://uk.staging.epcastingportal.com/login |
| Reproducibility confidence | high |

## Summary

Text may not meet 4.5:1 contrast (1.30:1 estimated).

## Steps To Reproduce

1. Open https://uk.staging.epcastingportal.com/login
2. Inspect nav.

## Expected Result

The control meets WCAG expectations for name, role, value, keyboard access, and visual presentation.

## Actual Result

Text may not meet 4.5:1 contrast (1.30:1 estimated).

## Screenshots

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127463751/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127463751/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127463751/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png)

## Evidence

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127463751/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png) (screenshot)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127463751/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png) (screenshot)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127463751/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png) (screenshot)

## Console Logs

- None captured.

## Failed Network Requests

- None captured.

## Suspected Cause

Increase foreground/background contrast for body text.





## Accessibility Details

| Field | Value |
| --- | --- |
| WCAG reference | WCAG 2.2 1.4.3 Contrast (Minimum) |
| Issue type | low-contrast |
| Affected selector | nav |
| Affected role |  |
| Affected name |  |

### Recommendation

Increase foreground/background contrast for body text.




## Generated Playwright Tests

- None recorded.
