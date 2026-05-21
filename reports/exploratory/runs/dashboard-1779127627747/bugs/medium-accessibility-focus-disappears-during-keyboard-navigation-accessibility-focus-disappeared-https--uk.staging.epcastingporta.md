# Focus disappears during keyboard navigation

| Field | Value |
| --- | --- |
| Severity | Medium |
| Category | Accessibility |
| Environment | local |
| URL | https://uk.staging.epcastingportal.com/login |
| Reproducibility confidence | high |

## Summary

Focus repeatedly returns to the document body while tabbing.

## Steps To Reproduce

1. Open https://uk.staging.epcastingportal.com/login
2. Review the affected control with assistive technology or keyboard-only navigation.

## Expected Result

The control meets WCAG expectations for name, role, value, keyboard access, and visual presentation.

## Actual Result

Focus repeatedly returns to the document body while tabbing.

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

Keep focus visible on interactive elements and avoid tabindex misuse.





## Accessibility Details

| Field | Value |
| --- | --- |
| WCAG reference | WCAG 2.2 2.4.3 Focus Order |
| Issue type | focus-disappeared |
| Affected selector |  |
| Affected role |  |
| Affected name |  |

### Recommendation

Keep focus visible on interactive elements and avoid tabindex misuse.




## Generated Playwright Tests

- None recorded.
