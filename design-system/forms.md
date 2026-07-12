# Forms and validation

Status: proof of concept, version 0.1.

## Principles

- Ask only for information needed to respond to an enquiry.
- Keep calling Eastern Neon available as an alternative.
- Use familiar labels above fields; do not rely on placeholders as labels.
- Clearly identify optional fields. Required is the default.
- Never submit or store data without an approved endpoint and privacy process.

## Included controls

- Text, telephone and email inputs
- Select menu
- Text area
- Consent checkbox
- Helper text
- Error messages
- Success or status message

## Validation

- Validate after submission and when an invalid field changes.
- Set `aria-invalid="true"` on invalid fields.
- Connect error messages using `aria-describedby`.
- Move focus to the first invalid field after submission.
- Error messages must say how to fix the problem.
- Do not clear entered information after an error.

## Content

- Prefer `Work email` over ambiguous labels such as `Contact`.
- Use `Service needed` to route enquiries.
- Keep project details optional during the proof of concept.
- Consent wording must be reviewed against the final privacy policy and data-handling process.

## Accessibility

- Use native controls and associated `<label>` elements.
- Preserve browser autofill through appropriate `autocomplete` attributes.
- Use `inputmode="tel"` for telephone numbers.
- Maintain visible focus indicators.
- Do not communicate errors using colour alone.

## Production requirements

Before connecting this form to a real service:

1. Approve the data fields and privacy notice.
2. Choose a secure submission endpoint.
3. Add spam protection that does not obstruct accessibility.
4. Define retention and deletion rules.
5. Provide success, failure and offline states.
