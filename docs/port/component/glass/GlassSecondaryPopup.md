# GlassSecondaryPopup

`GlassSecondaryPopup` is a glass submenu anchored to a row in a primary menu.

> **Sample Preview:** [Upstream `GlassSecondaryPopup` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glasssecondarypopup) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Warning — Background Sampling:**
> When using background sampling on upstream Compose, `backdrop` must record opaque content behind the component and exclude the glass surface that samples it. See [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass#background-sampling) for setup.

## Import

```tsx
import {
  GlassIconButton,
  GlassTransformPopup,
  GlassSecondaryPopup,
  GlassPopupItem,
  GlassPopupDefaults,
} from "miuix-web";
```

## Basic Usage

The primary popup hosts the trigger row, and `GlassSecondaryPopup` opens the secondary menu beside it:

```tsx
const [show, setShow] = useState(false);
const [secondary, setSecondary] = useState(false);

<div className="relative inline-block">
  <GlassIconButton onClick={() => setShow(true)}>
    <span>⋯</span>
  </GlassIconButton>
  <GlassTransformPopup show={show} onDismissRequest={() => setShow(false)}>
    <GlassPopupItem
      text="Sort by"
      hasSubmenu={true}
      onClick={() => setSecondary(true)}
    />
  </GlassTransformPopup>
  <GlassSecondaryPopup
    open={secondary}
    onDismissRequest={() => setSecondary(false)}
  >
    <GlassPopupItem text="Back" onClick={() => setSecondary(false)} />
    <GlassPopupItem text="Name" onClick={() => setSecondary(false)} />
    <GlassPopupItem text="Date" onClick={() => setSecondary(false)} />
  </GlassSecondaryPopup>
</div>
```

## Properties

### GlassSecondaryPopup Properties

| Property Name     | Type               | Description                                                                                             | Default Value (Web)                       | Upstream Value                                        | Required |
| ----------------- | ------------------ | ------------------------------------------------------------------------------------------------------- | ----------------------------------------- | ----------------------------------------------------- | -------- |
| open / show       | `boolean`          | Whether the secondary menu is open; keep the call mounted during collapse                               | `false`                                   | `-`                                                   | Yes      |
| onDismissRequest  | `() => void`       | Called for outside tap or Escape/Back to return to the primary menu                                     | `-`                                       | `-`                                                   | Yes      |
| align             | `"start" \| "end"` | Horizontal alignment relative to anchor                                                                 | `"end"`                                   | `-`                                                   | No       |
| cornerRadius      | `number`           | Panel corner radius during the transition                                                               | `GlassPopupDefaults.CornerRadius` (`24`)  | `GlassPopupDefaults.CornerRadius` (`24.dp`)           | No       |
| anchorBounds / backdrop / materialAnchor / sizing / visuals | - | Upstream positioning and backdrop sampling options                                          | Parent element + `.miuix-glass`           | `GlassPopupSizing()` / `GlassPopupDefaults.visuals()` | No       |
| onDismissFinished | `() => void`       | Called after collapse completes following an opening; not called for the initial closed state           | `undefined`                               | `null`                                                | No       |
| className         | `string`           | Additional CSS classes applied to the panel                                                             | `undefined`                               | `Modifier`                                            | No       |
| children          | `ReactNode`        | Header row followed by secondary choices                                                                | `-`                                       | `-`                                                   | Yes      |

### Defaults

Sizing and appearance options are documented in [GlassPopup shared defaults](./GlassPopup.md#glasspopupdefaults-object).

## Advanced Usage

Use [`GlassIconDropdownMenu`](./GlassPopup.md) or [`OverlayIconCascadingDropdownMenu`](../extended/OverlayIconCascadingDropdownMenu.md) to manage entries automatically. Pass `entries` for grouped entries with dividers, or `entry` for a single `DropdownEntry`. Its rows render `DropdownItem` icons and summaries, and items with non-empty `children` open a submenu. Set `collapseOnSelection = true` to close both menu levels when an option is selected, or `false` to keep the submenu open.
