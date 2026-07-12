# Service lifecycle

Status: proof of concept, version 0.1.

## Purpose

The service lifecycle communicates Eastern Neon's one-stop capability without implying that every customer must begin with a new signage project.

## Service structure

1. Consultation and design
2. Engineering and permits
3. Fabrication
4. Installation and rope access
5. Maintenance and repair

Maintenance and repair receives the `Direct service` tag because customers can engage Eastern Neon for existing signage independently of the first four stages.

## Anatomy

- Sequence number
- Service name
- Optional entry-point tag
- One-sentence description
- Optional directional action

## Content rules

- Lead with customer-understandable service names.
- Keep descriptions to one sentence.
- Explain outcomes and scope rather than listing equipment.
- Use `Request maintenance` instead of a generic `Learn more` label when the intended action is specific.

## Responsive behaviour

- Desktop uses aligned columns so customers can scan the complete lifecycle.
- Tablet and mobile move descriptions and actions beneath their headings.
- Sequence numbers remain visible at every size.

## Accessibility

- Use ordered numbering in the visible design, but do not imply that customers must complete all steps.
- Use `<article>` for independently understandable service rows.
- Use real links only when a service destination exists; omit the action otherwise.
- Do not use icons alone to represent technical services.
