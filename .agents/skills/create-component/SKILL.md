---
name: create-component
description: Add a new public React + Tailwind UI component to miuix-web (ported from compose-miuix-ui/miuix), including barrel exports, demo app integration, and build/typecheck verification.
---

# Create a miuix-web Component

Read the repository's `AGENTS.md` for architecture, theme tokens, CSS invariants, and verification commands. Before writing code, locate the matching upstream Kotlin component in `D:\Dev\Projects\miuix` and recursively trace all of its imports and subcomponents (materials, strokes, shadows, motion specs, defaults, gestures) so behavior is ported completely rather than styles alone. Ask for input when an unresolved choice would materially change the public API or interaction.

## Library source (`src/`)

Place the component in the owning subdirectory under `src/`:

| Component | Directory | Starting point |
| --- | --- | --- |
| Basic control, container, or layout | `src/basic/` | `Button.tsx`, `Card.tsx`, or `NavigationRail.tsx` |
| Overlay, sheet, dialog, or portal popup | `src/basic/` | `Dialog.tsx`, `BottomSheet.tsx`, or `ListPopup.tsx` |
| Preference row or dropdown preference | `src/preference/` | `SwitchPreference.tsx`, `DropdownPreference.tsx`, or `DropdownPopup.tsx` |
| Glass component | `src/glass/` | `GlassCard.tsx` for a wrapper, `GlassNavigationRail.tsx` or `GlassActionBar.tsx` for a floating glass bar, or `GlassSearchOverlay.tsx` for hoisted overlay state |
| Shared primitive (material, blur, squircle, nav, window) | `src/material/`, `src/blur/`, `src/squircle/`, `src/nav/`, `src/window/` | `GlassShape.ts`, `Backdrop.tsx`, `SquircleSurface.tsx`, or `NavController.tsx` |

- Mirror the nearest public API: export `<Name>`, `<Name>Defaults` (constant dimensions + `color()`/`colors()` factories), `<Name>Props`, and `<Name>Colors` from the module and re-export them from `src/index.ts`.
- Use CSS custom properties (`var(--miuix-surface)`, `var(--miuix-surface-container)`, `var(--miuix-primary)`, `var(--miuix-on-surface)`, etc.) and `useMiuixTheme()` (`resolvedDark`, `isDynamicColor`) instead of hardcoded themed hex colors. Merge Tailwind v4 classes with `cn(...)` from `src/utils/cn.ts`.
- Use `useSquircleClip({ cornerRadius })` or `SquircleSurface` for rounded/continuous surfaces so `SquircleProvider` controls them consistently. Use `GlassShape` (`extension` in `1..2`, default `1.1`) rather than deprecated `smoothing`.
- Use `useFolmeSpring()` / `GlassMotion` for spring and transition physics matching upstream specs.
- Import icons only from leaf symbol modules (`../icons/symbols/<Name>`) inside `src/` so consumers stay tree-shakeable. Never import `icons/all` inside `src/`.
- Match semantics, ARIA roles, `disabled` handling, keyboard navigation (`Escape`, arrow/Enter keys), pointer/drag gestures, and RTL mirroring (`rtl:-scale-x-100`, logical start/end spacing). Trigger haptics only from user actions or gestures, never programmatic updates.
- For exiting overlays, popups, and nav layers, apply `pointer-events-none` immediately when dismissal starts so touches pass through to underlying content and closing items cannot be re-clicked.
- Preserve `AGENTS.md` Web/CSS invariants: never apply `opacity < 1` on an ancestor of `backdrop-filter` or `<BadgedBox>`, keep `.miuix-no-blur` fallbacks intact, never leave `transform` or `overflow-hidden` on settled `NavDisplay` pages, avoid double-padding render-prop `Scaffold` `content(padding)`, and respect `outSidePadding` in `Scaffold` overlay slots.

## Demo app (`demo/src/`)

Integrate the component where it naturally belongs using declarative props (keep fixes inside `src/`, not workarounds in `demo/`):

- **Inline control**: Add or extend a section in `demo/src/pages/HomePage.tsx`.
- **Dedicated page**: Add or extend a showcase component in `demo/src/pages/ComponentPages.tsx` (or a standalone file under `demo/src/pages/`) and wire it from `demo/src/pages/HomePage.tsx` or `demo/src/App.tsx`.
- **Glass component**: Add it to `demo/src/pages/GlassPage.tsx` (using its Layout card switches when toggleable, e.g. `ActionBar`, and forwarding active `material`, `stroke`, `alpha`, and `cornerRadius`). For app-shell navigation bars or rails, integrate it directly in `demo/src/App.tsx`.
- Import demo icons from `"miuix-web/icons"` (named imports). Keep `"miuix-web/icons/all"` restricted to the lazy-loaded `demo/src/pages/IconPage.tsx`.

Demonstrate default behavior plus meaningful states (disabled, selected, expanded, error, RTL, or narrow vs wide).

## Verify

1. Build and typecheck both library and demo:
   - `npm run build` (ESM, CJS, DTS, tree-shakeable `dist/icons/`, and Tailwind CSS)
   - `npm run typecheck`
   - `npm --prefix demo exec tsc -- --noEmit`
   - `npm run demo:build` (confirm `IconPage-*.js` stays a separate lazy chunk)
2. Check the component interactively with `npm run demo:dev` or `npm run demo:preview` (light/dark, dynamic color, blur on/off, squircle on/off, pointer/keyboard interactions, and exit transition touch release). Report any interactive checks you could not run.
