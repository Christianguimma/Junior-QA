# [P1 CRITICAL] Application Hub Wizard Allows Bypassing All Required Field Validation

**ID:** F-17  
**Severity:** Critical (P1)  
**Type:** Missing Form Validation  
**Environment:** UK Staging (`uk.staging.epcastingportal.com`)  
**Tested as:** Artist — Matthew Preston  
**Date:** 2026-05-19  
**Screenshot:** `28-validation-bypass.png`

---

## Description

The Application Hub multi-step wizard has no frontend form validation. All required fields (marked with `*`) on every step can be skipped by clicking "Next" — the wizard navigates to the subsequent step without displaying any validation errors or blocking progress.

This was confirmed across two steps:
- **Personal step**: Title, First name, Surname, Gender, Date of Birth, Nationality — all skippable
- **Contact step**: Mobile, Address, Town, Postcode, County, Emergency contact name/number — all skippable

The pattern is consistent across all 7 wizard steps based on code inspection.

---

## Steps to Reproduce

1. Log in and navigate to `/my/application_hub/personal`.
2. Leave all fields completely empty (do not select Title, do not enter First name, Surname, Date of Birth, Nationality, Gender).
3. Click the "Next" button.
4. Observe: wizard navigates to `/my/application_hub/contact` with no validation errors.
5. Repeat on the Contact step — also fully skippable.

---

## Expected Result

- Inline validation errors appear next to each required field that is empty.
- Navigation to the next step is blocked until all required fields on the current step are completed.
- Error summary at the top or in the wizard step header indicating which fields need attention.

## Actual Result

- "Next" navigates immediately to the next step regardless of field completion.
- No error messages appear.
- Required field asterisks (`*`) are decorative only — no functional validation.

---

## Impact

- **Data Quality:** Artists can complete the entire application flow without providing any mandatory information (name, contact, address, documents). This creates incomplete profiles that Casting Directors cannot use.
- **Business Impact:** Casting Directors may receive incomplete artist profiles; right-to-work verification cannot proceed without documents; payroll cannot proceed without National Insurance numbers.
- **UX:** Artists may believe they have submitted a complete application when they have not.

---

## Observations

The Application Hub summary page does track step completion status ("uncompleted" / "completed") and the progress meter shows 14%, suggesting server-side awareness of incomplete steps. However, this does not prevent users from proceeding through the wizard.

---

## Suggested Fix

1. **Frontend validation**: Add required field checks before the "Next" click handler navigates. Show inline error messages under each invalid field.
2. **Submission blocking**: Disable (or visually warn on) "Next" when required fields are empty.
3. **Server-side validation**: Ensure the server also validates required fields when the step data is submitted, returning validation errors if incomplete.

Example (JavaScript):
```javascript
nextButton.addEventListener('click', (e) => {
  const errors = validateRequiredFields(currentStep);
  if (errors.length > 0) {
    e.preventDefault();
    displayErrors(errors);
    return;
  }
  navigateToNextStep();
});
```
