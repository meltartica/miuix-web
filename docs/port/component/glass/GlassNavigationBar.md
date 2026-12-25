# GlassNavigationBar

`GlassNavigationBar` is a floating glass navigation bar for top-level destinations. The caller owns selection state and page navigation; an optional trailing action sits outside the capsule.

> **Sample Preview:** [Upstream `GlassNavigationBar` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glassnavigationbar) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Warning — Background Sampling:**
> On upstream Compose, record an opaque background without the glass surface itself. See [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass#background-sampling).

## Import

```tsx
import {
  GlassNavigationBar,
  GlassNavigationBarDefaults,
  type NavigationItem,
} from "miuix-web";
```

## Basic Usage

Keep the navigation bar and trailing action outside the backdrop recording. Pass `backdrop = null` on upstream to use the theme's `surfaceContainer` fill instead of background sampling.

```tsx
const [selectedId, setSelectedId] = useState("home");
const items: NavigationItem[] = [
  { id: "home", label: "Home", icon: <Icon symbol={MiuixIcons.Home} /> },
  { id: "library", label: "Library", icon: <Icon symbol={MiuixIcons.Store} /> },
];

<GlassNavigationBar
  items={items}
  selectedId={selectedId}
  onSelect={setSelectedId}
  className="px-6"
/>
```

Destinations share the available width. Labels allow two lines. Pressing and dragging only preview the indicator; `onSelect` fires once with the final destination on release. The indicator settles to the selected destination committed by the caller, including after an external selection change. Cancellation restores the current selection without a callback. Keyboard and accessibility activation still select immediately. Provide `contentDescription` for icon-only items.

## Component States

### Visibility

```tsx
{showNavigation && (
  <GlassNavigationBar
    items={items}
    selectedId={selectedId}
    onSelect={setSelectedId}
  />
)}
```

Use `visible` on upstream to show or hide the group. `alpha` controls material opacity.

## Properties

### GlassNavigationBar Properties

| Property Name              | Type                      | Description                                                                                  | Default Value (Web)                                | Upstream Value                                | Required |
| -------------------------- | ------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------- | --------------------------------------------- | -------- |
| items                      | `NavigationItem[]`        | Ordered destinations                                                                         | `-`                                                | `-`                                           | Yes      |
| selectedId / selectedIndex | `string` / `number`       | Current destination (`selectedId` on Web; `selectedIndex` on upstream)                       | `-`                                                | `-`                                           | Yes      |
| onSelect                   | `(id: string) => void`    | Callback for pointer, keyboard and accessibility selection                                   | `-`                                                | `(Int) -> Unit`                               | Yes      |
| backdrop                   | -                         | CSS `backdrop-filter` used automatically on Web                                              | `-`                                                | `-`                                           | No       |
| mode / showLabel           | `NavigationBarDisplayMode` / `boolean` | Display mode (`"IconAndText"` / `"IconOnly"`)                                  | `"IconAndText"` / `true`                           | `-`                                           | No       |
| defaultWindowInsetsPadding | `boolean`                 | Apply window insets and a corner-based bottom gap, see [Window Insets](#window-insets)       | `true`                                             | `true`                                        | No       |
| style                      | -                         | Rendering style (`GlassDefaults.Style` on upstream)                                          | `.miuix-glass`                                     | `GlassDefaults.Style`                         | No       |
| shape                      | -                         | Capsule shape                                                                                | `rounded-full`                                     | `GlassShape(50, 50, 50, 50)`                  | No       |
| alpha                      | `number`                  | Capsule material opacity multiplier                                                          | `1`                                                | `1f`                                          | No       |
| visible                    | `boolean`                 | Target visibility of the whole group                                                         | `true`                                             | `true`                                        | No       |
| stroke                     | -                         | Capsule stroke; `null` removes it                                                            | `.miuix-glass` border                              | `GlassNavigationBarDefaults.stroke()`         | No       |
| shadow                     | -                         | Capsule shadow; `null` removes it                                                            | `.miuix-glass` shadow                              | `GlassShadows.Float`                          | No       |
| height                     | `number`                  | Minimum capsule height                                                                       | `GlassNavigationBarDefaults.Height` (`54`)         | `GlassNavigationBarDefaults.Height`           | No       |
| material                   | -                         | Capsule body; `null` omits explicit material layers                                          | `.miuix-glass`                                     | `GlassNavigationBarDefaults.material()`       | No       |
| indicatorColor             | `string`                  | Resting indicator fill                                                                       | `rgba(0,0,0,0.06)` / `rgba(255,255,255,0.12)`      | `GlassNavigationBarDefaults.indicatorColor()` | No       |
| indicatorPressedColor      | `string`                  | Pressed indicator fill                                                                       | `rgba(0,0,0,0.16)` / `rgba(255,255,255,0.26)`      | `GlassNavigationBarDefaults.indicatorPressedColor()` | No |
| selectedColor              | `string`                  | Selected icon and label tint                                                                 | `var(--miuix-on-background)`                       | `MiuixTheme.colorScheme.onBackground`         | No       |
| unselectedColor            | `string`                  | Unselected icon and label tint                                                               | `var(--miuix-on-background)`                       | `MiuixTheme.colorScheme.onBackground`         | No       |
| trailingAction             | `ReactNode`               | Independent action outside the capsule; adding or removing it animates scale, opacity, capsule width and spacing | `undefined` | `null` | No |
| className                  | `string`                  | Additional CSS classes applied to the capsule and action group                               | `undefined`                                        | `Modifier`                                    | No       |

### GlassNavigationItem Properties

| Property Name      | Type        | Description                                        | Default Value (Web) | Upstream Value | Required |
| ------------------ | ----------- | -------------------------------------------------- | ------------------- | -------------- | -------- |
| icon               | `ReactNode` | Destination icon                                   | `-`                 | `-`            | Yes      |
| label              | `string`    | Caption below the icon                             | `undefined`         | `null`         | No       |
| contentDescription | `string`    | Accessibility description; falls back to label     | `undefined`         | `null`         | No       |
| badge              | `ReactNode` | Optional badge shown on the item's icon, e.g. `Badge` | `undefined`      | `null`         | No       |

### GlassNavigationBarDefaults Object

#### Constants

| Constant Name              | Type     | Description                                       | Value (Web) | Upstream Value |
| -------------------------- | -------- | ------------------------------------------------- | ----------- | -------------- |
| `Height`                   | `number` | Minimum capsule height                            | `54`        | `54.dp`        |
| `ActionSpacing`            | `number` | Capsule-to-action gap                             | `12`        | `12.dp`        |
| `IconSize`                 | `number` | Destination icon size                             | `25`        | `25.dp`        |
| `LabelSize`                | `number` | Caption size converted to sp using current density | `11`       | `11.dp`        |
| `LargeLabelSize`           | `number` | Caption size when font scale is at least 1.6      | `16` (upstream) | `16.dp`    |
| `ContentPaddingVertical`   | `number` | Vertical padding around icon and caption          | `6`         | `6.dp`         |
| `LabelSpacing`             | `number` | Icon-to-caption gap                               | `0`         | `0.dp`         |
| `IndicatorPaddingVertical` | `number` | Indicator vertical inset                          | `3`         | `3.dp`         |
| `ContentPaddingHorizontal` | `number` | Horizontal destination inset                      | `8`         | `8.dp`         |
| `IndicatorOverhang`        | `number` | Indicator extension on each side of a destination | `5`         | `5.dp`         |
| `PressedAlpha`             | `number` | Pressed destination content opacity               | `0.6`       | `0.6f`         |

#### Methods

| Method Name               | Return Type | Description |
| ------------------------- | ----------- | ----------- |
| `material()`              | -           | Theme-selected `GlassMaterials.puredThinGlass` |
| `stroke()`                | -           | `GlassEdgeStrokes.MiddleLight` in light mode; `MiddleDark` in dark mode |
| `indicatorColor()`        | `string`    | Black at 0.06 alpha in light mode; white at 0.12 alpha in dark mode |
| `indicatorPressedColor()` | `string`    | Black at 0.16 alpha in light mode; white at 0.26 alpha in dark mode |

## Advanced Usage

### Window Insets

With `defaultWindowInsetsPadding = true` (the default), the bar group keeps a bottom gap equal to the larger of the system bottom inset and a minimum gap of `(R × 0.38).coerceIn(12.dp, 28.dp)`, where `R` is the screen corner radius, the same rule as `FloatingNavigationBar`. When `R` is unknown or 0 (all platforms except Android), the minimum gap is 21.dp (`14px` bottom padding on Web). On iOS the bar instead extends 13.dp into the home-indicator inset, keeping at least 21.dp from the bottom edge to match native tab bars.

Set `defaultWindowInsetsPadding = false` to handle insets yourself.

### Independent Trailing Action

Pass a `GlassIconButton` beside the bar or to `trailingAction`:

```tsx
<div className="flex items-center gap-3">
  <GlassNavigationBar
    items={items}
    selectedId={selectedId}
    onSelect={setSelectedId}
  />
  <GlassIconButton
    onClick={openSearch}
    size={GlassNavigationBarDefaults.Height}
  >
    <Icon symbol={MiuixIcons.Search} contentDescription="Search" />
  </GlassIconButton>
</div>
```
