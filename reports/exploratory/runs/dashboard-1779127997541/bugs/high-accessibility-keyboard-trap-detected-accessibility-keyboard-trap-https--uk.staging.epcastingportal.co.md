# Keyboard trap detected

| Field | Value |
| --- | --- |
| Severity | High |
| Category | Accessibility |
| Environment | local |
| URL | https://uk.staging.epcastingportal.com/login |
| Reproducibility confidence | high |

## Summary

Tab navigation appears to cycle within the same controls without escape.

## Steps To Reproduce

1. Open https://uk.staging.epcastingportal.com/login
2. Review the affected control with assistive technology or keyboard-only navigation.

## Expected Result

The control meets WCAG expectations for name, role, value, keyboard access, and visual presentation.

## Actual Result

Tab navigation appears to cycle within the same controls without escape.

## Screenshots

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127997541/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127997541/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127997541/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png)

## Evidence

- [Screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127997541/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png) (screenshot)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127997541/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png) (screenshot)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/dashboard-1779127997541/evidence/visual/https-uk.staging.epcastingportal.com-login-desktop-current.png) (screenshot)

## Console Logs

- None captured.

## Failed Network Requests

- None captured.

## Suspected Cause

Ensure users can tab out of all components, especially modals and widgets.





## Accessibility Details

| Field | Value |
| --- | --- |
| WCAG reference | WCAG 2.2 2.1.2 No Keyboard Trap |
| Issue type | keyboard-trap |
| Affected selector |  |
| Affected role |  |
| Affected name |  |

### Recommendation

Ensure users can tab out of all components, especially modals and widgets.




## Generated Playwright Tests

- None recorded.
