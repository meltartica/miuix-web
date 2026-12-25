# GlassPopup

`GlassPopup` is a glass menu anchored to a measured control.

> **Sample Preview:** [Upstream `GlassPopup` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glasspopup) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Warning — Background Sampling:**
> When using background sampling on upstream Compose, `backdrop` must record opaque content behind the component and exclude the glass surface that samples it. See [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass#background-sampling) for setup.

## Import

```tsx
import {
  GlassPopup,
  GlassPopupItem,
  GlassPopupDefaults,
} from "miuix-web";
```

## Basic Usage

Place `GlassPopup` inside the anchor wrapper and control visibility with `show` (or `open`):

```tsx
const [show, setShow] = useState(false);

<div className="relative inline-block">
  <TextButton text="Actions" onClick={() => setShow(true)} />
  <GlassPopup
    show={show}
    onDismissRequest={() => setShow(false)}
  >
    <GlassPopupItem
      text="Share"
      icon={<Icon symbol={MiuixIcons.Share} size={20} />}
      onClick={() => setShow(false)}
    />
    <GlassPopupItem
      text="Favorite"
      selected={true}
      onClick={() => setShow(false)}
    />
    <GlassPopupItem
      text="More options"
      summary="Detailed preferences"
      showArrow={true}
      onClick={() => setShow(false)}
    />
    <GlassPopupItem
      text="Unavailable"
      enabled={false}
      onClick={() => {}}
    />
  </GlassPopup>
</div>
```

### Menu Items (`GlassPopupItem`)

`GlassPopupItem` builds an interactive menu row with optional icons, summaries, selection ticks, and submenu arrows.

```tsx
<GlassPopupItem
  text="Sort by"
  summary="Name"
  showArrow={true}
  onClick={() => { /* Open submenu */ }}
/>
```

## Properties

### GlassPopup Properties

| Property Name    | Type               | Description                                              | Default Value (Web)                      | Upstream Value                  | Required |
| ---------------- | ------------------ | -------------------------------------------------------- | ---------------------------------------- | ------------------------------- | -------- |
| show / open      | `boolean`          | Whether the menu is open                                 | `false`                                  | `-`                             | Yes      |
| onDismissRequest | `() => void`       | Called for an outside tap or Escape/Back request         | `-`                                      | `-`                             | Yes      |
| align            | `"start" \| "end"` | Horizontal alignment of the panel relative to anchor     | `"end"`                                  | `Alignment.End`                 | No       |
| cornerRadius     | `number`           | Settled panel corner radius                              | `GlassPopupDefaults.CornerRadius` (`24`) | `GlassPopupDefaults.CornerRadius` | No     |
| className        | `string`           | Additional CSS classes applied to the panel              | `undefined`                              | `Modifier`                      | No       |
| children         | `ReactNode`        | Menu rows (`GlassPopupItem`)                             | `-`                                      | `-`                             | Yes      |

### GlassPopupItem Properties

| Property Name        | Type         | Description                                                                        | Default Value (Web)                           | Upstream Value                                   | Required |
| -------------------- | ------------ | ---------------------------------------------------------------------------------- | --------------------------------------------- | ------------------------------------------------ | -------- |
| text                 | `string`     | Single-line row label                                                              | `-`                                           | `-`                                              | Yes      |
| onClick              | `() => void` | Called when an enabled row is tapped                                               | `-`                                           | `-`                                              | Yes      |
| icon                 | `ReactNode`  | Optional leading icon                                                              | `undefined`                                   | `null`                                           | No       |
| summary              | `string`     | Optional single-line second label                                                  | `undefined`                                   | `null`                                           | No       |
| enabled              | `boolean`    | Whether the row responds to taps                                                   | `true`                                        | `true`                                           | No       |
| selected             | `boolean`    | Shows a trailing tick; uses selected label and leading-icon color when enabled     | `false`                                       | `false`                                          | No       |
| showArrow            | `boolean`    | Shows a trailing submenu chevron                                                   | `false`                                       | `false`                                          | No       |
| contentColor         | `string`     | Label and icon color                                                               | `"var(--miuix-on-surface-container)"`         | `MiuixTheme.colorScheme.onSurfaceContainer`      | No       |
| summaryColor         | `string`     | Summary and arrow color                                                            | `"var(--miuix-on-surface-container-variant)"` | `MiuixTheme.colorScheme.onSurfaceContainerVariant` | No     |
| selectedContentColor | `string`     | Enabled selected label and leading-icon color; selection tick color even when disabled | `"var(--miuix-primary)"`                  | `MiuixTheme.colorScheme.primary`                 | No       |
| className            | `string`     | Additional CSS classes applied to the row                                          | `undefined`                                   | `Modifier`                                       | No       |

### GlassPopupDefaults Object

`GlassPopupDefaults` provides shared sizing, row, surface, and stacking defaults.

#### Constants

| Constant Name              | Type     | Description                                                        | Value (Web) | Upstream Value |
| -------------------------- | -------- | ------------------------------------------------------------------ | ----------- | -------------- |
| `MinWidth`                 | `number` | Narrowest popup width                                              | `200`       | `200.dp`       |
| `MaxWidth`                 | `number` | Widest popup width                                                 | `288`       | `288.dp`       |
| `MaxHeight`                | `number` | Height before rows scroll                                          | `416`       | `416.dp`       |
| `SafeMargin`               | `number` | Window/host edge margin                                            | `12`        | `12.dp`        |
| `ContentPaddingVertical`   | `number` | Vertical panel padding                                             | `8`         | `8.dp`         |
| `CornerRadius`             | `number` | Anchored popup radius                                              | `24`        | `24.dp`        |
| `ItemMinHeight`            | `number` | Minimum row height                                                 | `44`        | `44.dp`        |
| `ItemPaddingHorizontal`    | `number` | Row horizontal padding                                             | `20`        | `20.dp`        |
| `ItemPaddingVertical`      | `number` | Row vertical padding                                               | `10`        | `10.dp`        |
| `ItemIconSize`             | `number` | Minimum leading icon size; larger intrinsic dimensions are preserved | `24`      | `24.dp`        |
| `ItemIconGap`              | `number` | Gap around row icons                                               | `8`         | `8.dp`         |
| `ItemTickSize`             | `number` | Selection tick size                                                | `16`        | `24.dp`        |
| `ItemArrowSize`            | `number` | Submenu arrow size                                                 | `32`        | `16.dp`        |
| `ItemPressInset`           | `number` | Press-fill inset                                                   | `7`         | `7.dp`         |
| `ItemPressRadius`          | `number` | Press highlight corner radius                                      | `15`        | `15.dp`        |

## Advanced Usage

Use [`GlassSecondaryPopup`](./GlassSecondaryPopup.md) instead of `secondary = true` when a submenu must share a transforming primary menu's material and Back progress.
