# ADR-002 — Overlay Accessibility Infrastructure

Status: Accepted

## Context

MAGASEEN requiere múltiples interfaces superpuestas:

- Modal dialogs.
- Mobile navigation.
- Search drawer.
- Cart drawer.
- Confirmation dialogs.
- Future filtering panels.

Implementar manualmente focus trapping, keyboard navigation, focus restoration, ARIA semantics and portal rendering increases complexity and accessibility risk.

## Decision

Use Radix Dialog primitives as the accessibility foundation for MAGASEEN overlay-based components.

MAGASEEN will expose its own Design System components:

- Modal
- Drawer
- Overlay

Application features will depend on MAGASEEN components rather than consuming Radix directly.

## Reasons

- Focus management.
- Keyboard navigation.
- Escape handling.
- Focus restoration.
- Portal rendering.
- Accessible dialog semantics.
- Controlled component support.

## Architectural Rule

Feature code must not import `@radix-ui/react-dialog` directly.

Radix must remain an implementation detail of the MAGASEEN Design System.

Correct:

features/cart
→ Drawer
→ Radix Dialog

Incorrect:

features/cart
→ Radix Dialog

## Consequences

### Positive

- Consistent overlay behavior.
- Better accessibility.
- Reduced duplicated infrastructure.
- Easier future maintenance.
- Underlying implementation can be replaced without rewriting features.

### Negative

- Adds an external dependency.
- Requires maintaining a Design System wrapper.

## Result

Accepted.