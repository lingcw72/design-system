# Buttons and links

Status: proof of concept, version 0.1.

## Hierarchy

- Primary: the single most important action in a section, such as calling Eastern Neon.
- Secondary: a supporting action, such as viewing projects.
- Secondary inverse: use on graphite and photographic surfaces.
- Quiet: low-emphasis interface actions.
- Directional link: navigation to supporting content.
- Inline link: links appearing within body copy.

Do not place more than one primary button in the same action group.

## Sizes

- Small: dense controls and filters.
- Default: general interface actions.
- Large: high-priority standalone calls to action.

All default and large buttons meet the 44px minimum touch-target recommendation. Small buttons should be used only where surrounding spacing preserves an adequate target area.

## Labels

- Begin with a clear action: `Call 6841 6411`, `View our projects`, `Request maintenance`.
- Avoid vague labels such as `Learn more` when a specific destination can be named.
- Keep labels concise and do not add a full stop.

## Accessibility

- Use `<button>` for actions that change the current interface.
- Use `<a>` for navigation and phone links.
- Preserve the supplied focus indicator.
- Do not rely on colour alone to distinguish an action.
- Native disabled buttons should use the `disabled` attribute.
- Links made unavailable with `aria-disabled="true"` must also be removed from interaction in the implementation.
- Icon-only buttons require an accessible name and are not part of the initial SME component set.

## Mobile

Add `en-button--mobile-block` when buttons should span the container below the small breakpoint.
