# Missing main landmark

| Field | Value |
| --- | --- |
| Severity | Medium |
| Category | Accessibility |
| Environment | local |
| URL | https://uk.staging.epcastingportal.com/login |
| Reproducibility confidence | high |

## Summary

The page does not expose a main landmark for screen reader navigation.

## Steps To Reproduce

1. Open https://uk.staging.epcastingportal.com/login
2. Review the affected control with assistive technology or keyboard-only navigation.

## Expected Result

The control meets WCAG expectations for name, role, value, keyboard access, and visual presentation.

## Actual Result

The page does not expose a main landmark for screen reader navigation.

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

Wrap primary content in <main> or role="main".





## Accessibility Details

| Field | Value |
| --- | --- |
| WCAG reference | WCAG 2.2 1.3.1 Info and Relationships |
| Issue type | missing-landmark |
| Affected selector |  |
| Affected role |  |
| Affected name |  |

### Recommendation

Wrap primary content in <main> or role="main".




## Generated Playwright Tests

- None recorded.
