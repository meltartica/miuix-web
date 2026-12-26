# miuix-web

React + Tailwind CSS v4 port of [compose-miuix-ui/miuix](https://github.com/compose-miuix-ui/miuix) for Next.js, Vite, Remix, Astro, and any React 18/19 + Tailwind app.

## Quick Start

- Always compare against the upstream Kotlin reference when porting or fixing components, styles, and motion physics.
- When porting or fixing a component, locate the right upstream `.kt` component file and recursively trace and check all of its imports and subcomponents (materials, strokes, shadows, motion specs, defaults) before implementing.
- Port the **complete** component behavior — not just static styles or layout: include all pointer/drag gestures, press feedback/scaling, spring animations, state transitions, and related helper/subcomponents used by upstream.
- Put library fixes inside `src/` components rather than patching around them in `demo/src/App.tsx`; keep demo usage declarative.
- Run library build, demo typecheck, and demo build after edits before handing work off.

## Key Commands

| Action | Command |
| :--- | :--- |
| Build library (`dist/` + CSS) | `npm run build` |
| Typecheck library | `npm run typecheck` |
| Typecheck demo | `npm --prefix demo exec tsc -- --noEmit` |
| Build demo | `npm run demo:build` |
| Run demo dev server | `npm run demo:dev` |
| Preview built demo | `npm run demo:preview` |

## Repository Structure

| Directory | Purpose |
| :--- | :--- |
| `src/` | Published React + Tailwind component library (`dist/` built via `tsup` + `@tailwindcss/cli`) |
| `demo/` | Vite + React showcase app (`demo/src/App.tsx`, `pages/`, `components/`) |
| `.github/` | GitHub Pages deployment workflow for `demo/` |

### Library Source Layout (`src/`)

| Subdir | Contents |
| :--- | :--- |
| `anim/` | `folmeSpring` damped-oscillator physics (`useFolmeSpring`, `MiuixSpringPresets`), easings, `Transforms` |
| `basic/` | Core components (`Button`, `Switch`, `Slider`, `TextField`, `Card`, `Scaffold`, `TopAppBar`, `NavigationBar`, `FloatingToolbar`, `Badge`, `PullToRefresh`, `ListPopup`, …) |
| `preference/` | Preference rows (`ArrowPreference`, `SwitchPreference`, `CheckboxPreference`, `RadioButtonPreference`, `SliderPreference`, `OverlayDropdownPreference`, …) |
| `glass/` | Glass surfaces and components (`GlassCard`, `GlassTopAppBar`, `GlassNavigationBar`, `GlassFloatingToolbar`, `GlassIconButton`, `GlassDialog`, `GlassBottomSheet`, `GlassPopup`, `GlassSearchOverlay`, …) |
| `material/` | Glass material specs, `EdgeStroke` presets (`GlassEdgeStrokes`), `GlassShadows`, `GlassStyle` |
| `blur/` | `BlurSurface`, `ProgressiveBlur`, backdrop helpers |
| `squircle/` | `SquircleProvider`, `SquircleSurface`, squircle SVG path utilities |
| `theme/` | `MiuixTheme`, `Colors` (light/dark/dynamic schemes), `monetColorScheme` (Material Color Spec2021 & Spec2025), `TextStyles` |
| `color/` | `Hsv`, `OkLab`, `OkLch` color space conversions |
| `icons/` | `MiuixIcons`, `SymbolIcon`, `SymbolWeights`, `Icon` |
| `nav/` | `NavDisplay`, `NavTransitions`, `useNavController` (`MiuixDefault`, `AOSP`, `Expansion`, `Modal`, `None`) |
| `window/` | `DesktopWindow`, `WindowCaptionBar` |
| `fonts/` | Bundled `MiSans` font assets |
| `utils/` | `cn` (`clsx` + `tailwind-merge`), `platform` helpers |

## Code & Styling Conventions

- **Theme tokens first**: Use CSS custom properties (`var(--miuix-surface)`, `var(--miuix-surface-container)`, `var(--miuix-primary)`, `var(--miuix-on-surface)`, etc.) and `useMiuixTheme()` (`resolvedDark`, `isDynamicColor`), never hardcoded hex colors for themed surfaces/text.
- **Defaults & Colors objects**: Mirror upstream `ComponentDefaults` (`ButtonDefaults`, `FloatingToolbarDefaults`, `GlassBottomSheetDefaults`, …) with constant dimensions, `color()` / `colors()` factories, and exported `*Props` / `*Colors` TypeScript interfaces.
- **Barrel exports**: Export public components, defaults, and types from `src/index.ts`.
- **Styling**: Tailwind CSS v4 utility classes merged with `cn(...)` from `src/utils/cn.ts`, plus shared keyframes and CSS variables in `src/styles.css`.

## Critical Web / CSS Invariants

1. **Never put `opacity < 1` on an ancestor of `backdrop-filter` or `Badge`.**
   - In Chromium/WebKit, `opacity < 1` creates a Backdrop Root that breaks `backdrop-filter` on descendants (`TopAppBar` progressive blur, `GlassIconButton`).
   - In navigation items (`NavigationBarItem`, `FloatingNavigationBarItem`, `GlassNavigationBar`), apply unselected/pressed `opacity` only to the icon and label `<span>`s, never to `<BadgedBox>` or its wrapper.
2. **Keep `.miuix-no-blur` fallbacks intact.**
   - `src/styles.css` defines `.miuix-no-blur` overrides (`--miuix-surface-container`, `--miuix-surface-container-high`, `--miuix-primary`, `TopAppBarFixedFadeBrush`) so disabling blur preserves proper opaque/gradient surfaces rather than leaving transparent boxes.
3. **Never leave `transform` or `overflow-hidden` on settled navigation pages.**
   - In `NavDisplay`, apply transition classes and corner clipping (`rounded-l-[24px]` / `rounded-[24px]`) only while a push/pop transition is active; settled pages must have neither `transform` nor `overflow-hidden` so `position: sticky` (`TopAppBar`) and `position: fixed` continue to work.
   - Leave `fullScreen` `false` when `NavDisplay` is nested inside a scrollable page or card.
4. **No duplicate `Scaffold` padding for render-prop `content(padding)`.**
   - When `Scaffold` receives `content` as a function, pass `resolvedContentPadding` to the callback and omit `paddingTop`/`paddingBottom` on `<main>` so outer `Scaffold` + `HorizontalPager` + inner page `Scaffold`s do not double-pad or clip.
5. **Respect `outSidePadding` in `Scaffold` overlay slots.**
   - `FloatingToolbar` and `GlassFloatingToolbar` own their `8px 12px` `outSidePadding`; `Scaffold` positions them at `left-0` / `right-0` rather than adding extra `12px` horizontal offsets.
