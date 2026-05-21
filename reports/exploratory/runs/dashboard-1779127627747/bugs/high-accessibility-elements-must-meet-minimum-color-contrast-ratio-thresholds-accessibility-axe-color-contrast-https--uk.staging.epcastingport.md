# Elements must meet minimum color contrast ratio thresholds

| Field | Value |
| --- | --- |
| Severity | High |
| Category | Accessibility |
| Environment | local |
| URL | https://uk.staging.epcastingportal.com/login |
| Reproducibility confidence | high |

## Summary

Fix any of the following:
  Element has insufficient color contrast of 3.39 (foreground color: #777777, background color: #e0e0e0, font size: 6.8pt (9px), font weight: normal). Expected contrast ratio of 4.5:1

## Steps To Reproduce

1. Open https://uk.staging.epcastingportal.com/login
2. Inspect .footer-smallprint > p.

## Expected Result

The control meets WCAG expectations for name, role, value, keyboard access, and visual presentation.

## Actual Result

Fix any of the following:
  Element has insufficient color contrast of 3.39 (foreground color: #777777, background color: #e0e0e0, font size: 6.8pt (9px), font weight: normal). Expected contrast ratio of 4.5:1

## Screenshots

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127627747/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127627747/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127627747/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png)

## Evidence

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127627747/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png) (screenshot)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127627747/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png) (screenshot)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127627747/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png) (screenshot)

## Console Logs

- None captured.

## Failed Network Requests

- None captured.

## Suspected Cause

Elements must meet minimum color contrast ratio thresholds





## Accessibility Details

| Field | Value |
| --- | --- |
| WCAG reference | wcag2aa |
| Issue type | axe-color-contrast |
| Affected selector | .footer-smallprint > p |
| Affected role |  |
| Affected name |  |

### Recommendation

Elements must meet minimum color contrast ratio thresholds




## Generated Playwright Tests

- None recorded.
