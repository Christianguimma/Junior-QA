# Overlapping elements detected

| Field | Value |
| --- | --- |
| Severity | Low |
| Category | Visual |
| Environment | staging |
| URL | https://demo.playwright.dev/todomvc/#/ |
| Reproducibility confidence | high |

## Summary

Elements html and body overlap in the desktop layout.

## Steps To Reproduce

1. Open https://demo.playwright.dev/todomvc/#/
2. Review layout at desktop viewport.
3. Inspect html.

## Expected Result

Layout renders cleanly without overlap, clipping, or viewport overflow.

## Actual Result

Elements html and body overlap in the desktop layout.

## Screenshots

- [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779116547702/evidence/visual/https-demo.playwright.dev-todomvc-desktop-current.png)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779116547702/evidence/visual/https-demo.playwright.dev-todomvc-desktop-current.png)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779116547702/evidence/visual/https-demo.playwright.dev-todomvc-desktop-current.png)

## Evidence

- [Screenshot (desktop)](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779116547702/evidence/visual/https-demo.playwright.dev-todomvc-desktop-current.png) (screenshot)
- [Before screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779116547702/evidence/visual/https-demo.playwright.dev-todomvc-desktop-current.png) (screenshot)
- [After screenshot](/Users/christian/Desktop/qa-automation/castingportal/ai_agent/reports/exploratory/runs/castingportal-1779116547702/evidence/visual/https-demo.playwright.dev-todomvc-desktop-current.png) (screenshot)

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
