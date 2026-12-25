# GlassTabRow

`GlassTabRow` displays equal-width glass tabs with primary or neutral colors. `GlassScrollableTabRow` sizes each pill to its label with a minimum width and scrolls horizontally. `GlassSegmentedTabRow` uses a joined track and sliding indicator. All three use caller-owned selection state.

> **Sample Preview:** [Upstream `GlassTabRow` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glasstabrow) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Warning — Background Sampling:**
> On upstream Compose, record an opaque background without the glass surface itself. See [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass#background-sampling).

## Import

```tsx
import {
  GlassTabRow,
  GlassScrollableTabRow,
  GlassSegmentedTabRow,
  GlassTabRowDefaults,
  GlassSegmentedTabRowDefaults,
  type GlassTabColors,
} from "miuix-web";
```

## Basic Usage

`GlassTabRow` accepts a nullable backdrop on upstream; `GlassSegmentedTabRow` requires a non-null backdrop on upstream.

### Primary Pills

```tsx
const tabs = ["Home", "Widgets", "Themes"];
const [selectedIndex, setSelectedIndex] = useState(0);

<GlassTabRow
  tabs={tabs}
  selectedIndex={selectedIndex}
  onSelect={setSelectedIndex}
  className="w-full"
/>
```

Primary colors use the theme's primary color for the selected tab.

### Neutral Pills

Choose neutral colors when page content already carries the accent. Set the shorter height separately:

```tsx
<GlassTabRow
  tabs={tabs}
  selectedIndex={selectedIndex}
  onSelect={setSelectedIndex}
  className="w-full"
  height={GlassTabRowDefaults.NeutralHeight}
  colors={GlassTabRowDefaults.neutralColors()}
/>
```

### Scrollable Pills

```tsx
const scrollableTabs = ["All", "Apps", "Games", "Media", "Tools", "Updates"];
const [selectedIndex, setSelectedIndex] = useState(0);

<GlassScrollableTabRow
  tabs={scrollableTabs}
  selectedIndex={selectedIndex}
  onSelect={setSelectedIndex}
  className="w-full"
/>
```

Each pill sizes to its label with a `minTabWidth` floor and scrolls horizontally when tabs overflow.

### Joined Segmented Track

```tsx
<GlassSegmentedTabRow
  tabs={tabs}
  selectedIndex={selectedIndex}
  onSelect={setSelectedIndex}
  className="w-full"
/>
```

Provide bounded width and distinct labels. Tabs select on click or horizontal drag, share the available width and truncate long labels.

## Component States

### Resting and Glass Surfaces

`surfaceAlpha` controls material progress when a backdrop is present. Without a backdrop, it affects the whole tab; zero opacity does not disable clicks.

## Properties

### GlassTabRow Properties

| Property Name          | Type                  | Description                                        | Default Value (Web)                 | Upstream Value                      | Required |
| ---------------------- | --------------------- | -------------------------------------------------- | ----------------------------------- | ----------------------------------- | -------- |
| tabs                   | `string[]`            | Ordered, distinct tab labels                       | `-`                                 | `-`                                 | Yes      |
| selectedIndex / selectedTabIndex | `number`    | Current tab index                                  | `0`                                 | `-`                                 | Yes      |
| onSelect / onTabSelected | `(index: number) => void` | Callback with the clicked tab index         | `undefined`                         | `-`                                 | Yes      |
| backdrop               | -                     | CSS `backdrop-filter` used automatically on Web    | `-`                                 | `null`                              | No       |
| style                  | `CSSProperties`       | Inline styles                                      | `undefined`                         | `GlassDefaults.Style`               | No       |
| alpha                  | `number`              | Material color-layer, stroke and shadow opacity multiplier | `1`                         | `1f`                                | No       |
| surfaceAlpha           | `number`              | Material progress, clamped to 0–1                  | `1`                                 | `1f`                                | No       |
| stroke / shadow / material | -                 | Pill surface overrides                             | `.miuix-glass` CSS                  | `GlassTabRowDefaults.*`             | No       |
| height                 | `number`              | Fixed pill height                                  | `GlassTabRowDefaults.Height` (`40`) | `GlassTabRowDefaults.Height`        | No       |
| tabGap                 | `number`              | Gap between pills                                  | `GlassTabRowDefaults.TabGap` (`12`) | `GlassTabRowDefaults.TabGap`        | No       |
| colors                 | `GlassTabColors`      | Selection, resting and press colors                | `GlassTabRowDefaults.primaryColors()` | `GlassTabRowDefaults.primaryColors()` | No   |
| className              | `string`              | Additional CSS classes applied to the row          | `undefined`                         | `Modifier`                          | No       |

### GlassScrollableTabRow Properties

Same properties as `GlassTabRow`, plus `minTabWidth` (`GlassTabRowDefaults.MinTabWidth = 64`) and `contentPadding`.

### GlassSegmentedTabRow Properties

Same properties as `GlassTabRow`, plus:

| Property Name        | Type     | Description            | Default Value (Web)                                | Upstream Value                                  |
| -------------------- | -------- | ---------------------- | -------------------------------------------------- | ----------------------------------------------- |
| height               | `number` | Fixed track height     | `GlassSegmentedTabRowDefaults.Height` (`40`)       | `GlassSegmentedTabRowDefaults.Height`           |
| indicatorColor       | `string` | Sliding indicator fill | `GlassSegmentedTabRowDefaults.indicatorColor()`    | `GlassSegmentedTabRowDefaults.indicatorColor()` |
| selectedContentColor | `string` | Selected label color   | `"var(--miuix-on-surface)"`                        | `MiuixTheme.colorScheme.onSurface`              |
| contentColor         | `string` | Unselected label color | `"var(--miuix-on-surface)"`                        | `MiuixTheme.colorScheme.onSurface`              |

### GlassTabColors Properties

All constructor fields are required. Use a defaults factory (`primaryColors()` / `neutralColors()`) when customizing a few colors.

| Property Name            | Type     | Description                                       |
| ------------------------ | -------- | ------------------------------------------------- |
| `selectedContainerColor` | `string` | Selected pill fill                                |
| `selectedContentColor`   | `string` | Selected label color                              |
| `restingContainerColor`  | `string` | Unselected fill at zero material progress         |
| `containerColor`         | `string` | Unselected fill at full material progress         |
| `contentColor`           | `string` | Unselected label color                            |
| `pressedOverlayColor`    | `string` | Overlay on a pressed pill, selected or not        |
| `restingStrokeAlpha`     | `number` | Extra resting stroke strength for unselected pills |

### GlassTabRowDefaults Object

#### Constants

| Constant Name          | Type     | Description                | Value (Web) | Upstream Value |
| ---------------------- | -------- | -------------------------- | ----------- | -------------- |
| `Height`               | `number` | Primary pill height        | `40`        | `40.dp`        |
| `NeutralHeight`        | `number` | Height paired with neutral colors | `35` | `35.dp`        |
| `TabGap`               | `number` | Gap between pills          | `12`        | `12.dp`        |
| `TabPaddingHorizontal` | `number` | Horizontal content padding | `16`        | `16.dp`        |
| `TabPaddingVertical`   | `number` | Vertical content padding   | `6`         | `6.dp`         |
| `MinTabWidth`          | `number` | Scrollable pill min width  | `64`        | `64.dp`        |

#### Methods

| Method Name       | Return Type      | Description |
| ----------------- | ---------------- | ----------- |
| `primaryColors()` | `GlassTabColors` | Accented palette; selected fill `var(--miuix-primary)` |
| `neutralColors()` | `GlassTabColors` | Neutral palette; selected fill `#383838` |

### GlassSegmentedTabRowDefaults Object

#### Constants

| Constant Name          | Type     | Description                   | Value (Web) | Upstream Value |
| ---------------------- | -------- | ----------------------------- | ----------- | -------------- |
| `Height`               | `number` | Track height                  | `40`        | `40.dp`        |
| `TrackPadding`         | `number` | Inset around tabs and indicator | `3`       | `3.dp`         |
| `TabGap`               | `number` | Gap between tab slots         | `8`         | `8.dp`         |
| `TabPaddingHorizontal` | `number` | Horizontal tab content padding | `16`       | `16.dp`        |

#### Methods

| Method Name               | Return Type | Description |
| ------------------------- | ----------- | ----------- |
| `restingTrackColor()`     | `string`    | Translucent track fill |
| `indicatorColor()`        | `string`    | Black at 0.06 alpha in light mode; white at 0.133 alpha in dark mode |
| `indicatorPressedColor()` | `string`    | Black at 0.14 alpha in light mode; white at 0.26 alpha in dark mode |

## Advanced Usage

### Custom Colors

```tsx
<GlassTabRow
  tabs={tabs}
  selectedIndex={selectedIndex}
  onSelect={setSelectedIndex}
  className="w-full"
  colors={GlassTabRowDefaults.primaryColors({
    selectedContainerColor: "var(--miuix-primary-container)",
    selectedContentColor: "var(--miuix-on-primary-container)",
  })}
/>
```

### Inside GlassTopAppBar

Nested tabs inherit the top bar's backdrop and blur, but retain their own material colors and `surfaceAlpha`:

```tsx
<GlassTopAppBar
  title="Library"
  isContentScrolled={isContentScrolled}
  scrollBehavior={scrollBehavior}
  bottomContent={
    <GlassTabRow
      tabs={tabs}
      selectedIndex={selectedIndex}
      onSelect={setSelectedIndex}
      surfaceAlpha={isContentScrolled ? 1 : 0}
      className="w-full px-3"
    />
  }
/>
```

Drive `surfaceAlpha` from page scroll state; tabs do not share the bar's material transition automatically.
