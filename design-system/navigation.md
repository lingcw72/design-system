# Header and navigation

Status: proof of concept, version 0.1.

## Anatomy

1. Eastern Neon brand lockup
2. Primary navigation
3. Direct-call action
4. Mobile menu toggle

## Behaviour

- Desktop navigation is displayed from the medium breakpoint upward.
- The phone number remains visible on desktop because calling is the website's primary conversion goal.
- Mobile navigation opens as a full-screen panel.
- Selecting a mobile navigation link closes the menu.
- Page scrolling is disabled while the mobile menu is open.

## Navigation labels

Use short, familiar nouns: Projects, Services, About and Contact. Avoid adding low-priority pages to the main navigation.

## Current-page state

Add `aria-current="page"` to the active navigation link. The visual treatment combines colour and an underline so it does not rely solely on colour.

## Accessibility

- Use a `<nav>` element with an accessible label.
- The mobile control must be a `<button>` with `aria-expanded` and `aria-controls`.
- Keep the focus indicator supplied by the link and button components.
- The menu should close when a destination is selected.
- The menu closes on Escape and returns focus to the menu button.

## Variants

- Overlay: transparent header positioned over a dark hero image.
- Solid: graphite background for internal pages and component documentation.
