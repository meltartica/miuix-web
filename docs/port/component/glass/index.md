# Glass Components

`miuix-glass` (`miuix-web`) provides glass buttons, navigation bars and rails, tabs, menus, dialogs and bottom sheets.

> **Upstream Documentation:** [Glass Components](https://compose-miuix-ui.github.io/miuix/components/glass/) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Components

| Component | Description | Common Usage |
| --- | --- | --- |
| [GlassIconButton](./GlassIconButton.md) | Round glass icon action | Toolbar and floating actions |
| [GlassFloatingActionButton](./GlassFloatingActionButton.md) | Round glass floating action button | Primary floating actions |
| [GlassFloatingToolbar](./GlassFloatingToolbar.md) | Floating glass toolbar container | Floating action groups |
| [GlassTextField](./GlassTextField.md) | Text input field styled for translucent glass surfaces | Prompts and sheet inputs |
| [GlassTopAppBar](./GlassTopAppBar.md) | Collapsing glass top bar | Page titles and actions |
| [GlassNavigationBar](./GlassNavigationBar.md) | Floating glass navigation bar | Top-level destinations |
| [GlassNavigationRail](./GlassNavigationRail.md) | Floating glass sidebar collapsing into the navigation bar | Wide-layout destination switching |
| [GlassSearchOverlay](./GlassSearchOverlay.md) | Full-screen glass search overlay with progressive blur header | In-page search mode |
| [GlassTabRow](./GlassTabRow.md) | Independent glass tab pills | Content categories |
| [GlassTransformPopup](./GlassTransformPopup.md) | Menu transforming from its button | Toolbar overflow actions |
| [GlassPopup](./GlassPopup.md) | Anchored glass menu | Action selection |
| [GlassSecondaryPopup](./GlassSecondaryPopup.md) | Submenu beside a primary menu | Cascading menus |
| [GlassDropdownPopup](./GlassDropdownPopup.md) | Glass dropdown from a settings row | Option selection |
| [GlassDropdownPreference](./GlassDropdownPreference.md) | Preference row with a managed glass dropdown | Settings selection |
| [GlassDialog](./GlassDialog.md) | Glass dialog over a scrim | Prompts and confirmation |
| [GlassDialogButton](./GlassDialog.md#glassdialogbutton) | Action over shared dialog material | Dialog actions |
| [GlassBottomSheet](./GlassBottomSheet.md) | Attached glass bottom sheet | Additional content and actions |
| [GlassCard](./GlassCard.md) | Translucent card for content on glass surfaces | Grouping content in sheets and dialogs |

## Setup

Import glass components directly from `miuix-web`:

```tsx
import {
  GlassTopAppBar,
  GlassIconButton,
  GlassNavigationBar,
  GlassFloatingActionButton,
} from "miuix-web";
```

See [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass#setup) for upstream Compose dependencies and background sampling setup. The optional `miuix-icons-symbol` module provides variable symbol icons through `MiuixIcons.Symbol`.

## Usage Requirements

- Buttons, bars and tabs can be used directly in layouts.
- Popup menus require a full-page `BoxScope` on upstream; anchors are reported in window coordinates and the popup subtracts its host's window offset.
- `GlassDialog`, `GlassBottomSheet` and `GlassDropdownPreference` require a Miuix [Scaffold](../basic/Scaffold.md) on upstream.

The sampled backdrop must exclude the glass surface itself. See [Background Sampling](https://compose-miuix-ui.github.io/miuix/guide/glass#background-sampling).

## Related Documentation

- [Material](https://compose-miuix-ui.github.io/miuix/guide/material): render primitives, material definitions and the edge stroke.
- [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass): surfaces, modifiers and background sampling.
- [Icon System](https://compose-miuix-ui.github.io/miuix/guide/icons): Glass icon imports and weights.
