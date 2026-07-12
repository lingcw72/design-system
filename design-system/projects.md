# Project cards and filters

Status: proof of concept, version 0.1.

## Purpose

Project cards provide visual evidence of Eastern Neon's experience. Building type is the primary classification because building owners look first for work relevant to their property.

## Anatomy

1. Project image
2. Optional proof-of-concept notice
3. Project or concept name
4. Building type
5. Completion year or proof-of-concept status
6. Directional affordance when the card links to details

## Content

- Real work: use the verified project name, building type and completion year.
- Concept work: use a generic descriptive name and label it `Concept image`.
- Never place AI-generated imagery beneath a real client's name.
- Avoid vague project categories such as `Other`.

## Imagery

- Use a consistent architectural crop and nighttime colour treatment.
- Keep signage legible as the visual focus.
- Preserve material detail and realistic light spill.
- Avoid overlaying body copy on project photography.

## Filters

- Filters use native buttons with `aria-pressed`.
- `All` is selected by default.
- Use building types as filter values.
- Hide categories that have no projects.
- Do not add filters until the gallery contains enough projects to justify them.

## Accessibility

- Write alt text that describes the building, signage and viewing context.
- Do not repeat the project name in alt text when it is already adjacent.
- Decorative arrows are hidden from assistive technology.
- The selected filter is communicated by both `aria-pressed` and visual treatment.
