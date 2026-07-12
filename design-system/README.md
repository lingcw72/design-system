# Eastern Neon Design System

Status: proof of concept, version 0.1.

Open `index.html` in this folder for the unified visual reference.

## Brand principles

Every design decision should reinforce four qualities:

- Established
- Dependable
- Safe
- Technically capable

The visual direction is modern, architectural and engineering-led. Avoid decorative-neon, nightclub, cyberpunk and novelty-signage aesthetics.

## Token structure

Tokens live in `tokens.css` and use the `--en-` namespace.

### Primitive tokens

Primitive tokens describe raw design values. Examples:

- `--en-color-graphite-900`
- `--en-color-red-500`
- `--en-space-6`
- `--en-font-size-400`

Do not use primitive colours directly in components unless documenting a palette swatch. Components should use semantic tokens.

### Semantic tokens

Semantic tokens describe purpose and can change without altering component code. Examples:

- `--en-color-bg-page`
- `--en-color-text-primary`
- `--en-color-action-primary`
- `--en-color-border-default`

## Colour rules

- Graphite is the dominant brand colour.
- Off-white is the primary light surface.
- Signal red is reserved for actions, important highlights and small brand accents.
- Do not use red for large decorative areas unless it is a deliberate call-to-action section.
- Do not use bright red for body copy.
- Test text and interactive states against WCAG contrast requirements.

## Typography

- Display and body: Space Grotesk.
- Traditional Chinese mark: Noto Sans TC until final logo artwork is supplied.
- Use weights 400 and 500 only.
- Headings use tight line height and slightly negative tracking.
- Labels use uppercase text with wider tracking.
- Avoid futuristic, condensed and stencil-style typefaces.

## Spacing

The system uses a 4px base scale. Prefer named spacing tokens over arbitrary pixel values. Larger page sections use `--en-space-section`.

## Shape

The system is intentionally architectural. Components use square corners by default and a maximum radius of 2px for small functional controls.

## Photography

- Lead with finished facade projects at night.
- Preserve architectural verticals and material detail.
- Use controlled highlights and deep but readable shadows.
- Avoid excessive glow, lens flare, haze and nightclub styling.
- AI-generated proof-of-concept images must not be presented as real client work.

## Current implementation

The homepage imports these tokens through `styles.css` and shared component styles through `components.css`.

Completed:

1. Buttons and links
2. Navigation
3. Project cards and filters
4. Service rows
5. Accreditation badges
6. Form controls and validation

Next:

The initial core component set is complete. Next, assemble a design-system index and review components together for consistency.
