# GlassNavigationRail

`GlassNavigationRail` is a floating glass sidebar for wide layouts. Expanded, it is a panel at the start edge listing destinations as icon and label. Collapsed, it becomes a top-centred, labels-only capsule with an expand toggle and the same drag-to-select interaction as `GlassNavigationBar`.

> **Sample Preview:** [Upstream `GlassNavigationRail` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glassnavigationrail) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Warning — Background Sampling:**
> On upstream Compose, record an opaque background without the glass surface itself. See [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass#background-sampling).

## Import

```tsx
import {
  GlassNavigationRail,
  GlassNavigationRailDefaults,
  GlassNavigationRailItem,
  rememberGlassNavigationRailState,
  useGlassNavigationRailState,
  type NavigationItem,
} from "miuix-web";
```

## Basic Usage

The rail overlays the page and accounts for insets the parent already applies.

```tsx
const [selectedId, setSelectedId] = useState("home");
const railState = rememberGlassNavigationRailState(true);
const items: NavigationItem[] = [
  { id: "home", label: "Home", icon: <Icon symbol={MiuixIcons.Home} /> },
  { id: "library", label: "Library", icon: <Icon symbol={MiuixIcons.Store} /> },
  { id: "settings", label: "Settings", icon: <Icon symbol={MiuixIcons.Settings} /> },
];

<div className="flex h-full">
  <GlassNavigationRail
    items={items}
    selectedId={selectedId}
    onSelect={setSelectedId}
    expanded={railState.expanded}
    onExpandedChange={railState.setExpanded}
    expandedWidth={GlassNavigationRailDefaults.ExpandedWidth}
  />
  <main className="flex-1">{/* Page content */}</main>
</div>
```

`railState.progress` ranges from `0` (collapsed) to `1` (expanded). Read it during layout or drawing to avoid recomposition on each animation frame.

Expanded rows use the theme's `MiuixIndication` and scroll vertically. The collapsed capsule supports horizontal drag-to-select. Presses survive the morph without replacing the destination nodes.

## Component States

### Collapsed

```tsx
const railState = rememberGlassNavigationRailState(false);
```

Collapsed, the page regains its width and the capsule sits at the top bar's centre. Set the `GlassTopAppBar`'s `titleAlpha={() => railState.progress}` to hide the covered title. Side reserves are fixed; narrow containers or wide action groups may cause overlap.

### No Toggle

```tsx
<GlassNavigationRail
  items={items}
  selectedId={selectedId}
  onSelect={setSelectedId}
  expanded={railState.expanded}
  expandable={false}
/>
```

Hide the built-in toggle and drive `railState.expanded` yourself.

## Advanced Usage

### Scrollable Column

```tsx
<GlassNavigationRail
  items={items}
  selectedId={selectedId}
  onSelect={setSelectedId}
  expanded={railState.expanded}
  className="overflow-y-auto"
/>
```

Once the panel has settled, the destination column scrolls under the toggle header; the surface itself stays put.

## Properties

### GlassNavigationRail Properties

| Property Name              | Type                         | Description                                                             | Default Value (Web)                        | Upstream Value                                        | Required |
| -------------------------- | ---------------------------- | ----------------------------------------------------------------------- | ------------------------------------------ | ----------------------------------------------------- | -------- |
| items                      | `NavigationItem[]`           | Ordered destinations                                                    | `undefined` (or `children`)                | `-`                                                   | Yes      |
| selectedId                 | `string`                     | Current destination id                                                  | `undefined`                                | `selectedIndex`                                       | Yes      |
| onSelect                   | `(id: string) => void`       | Called with the destination the user selected                           | `undefined`                                | `(Int) -> Unit`                                       | Yes      |
| backdrop                   | -                            | CSS `backdrop-filter` used automatically on Web                         | `-`                                        | `-`                                                   | No       |
| state / expanded           | `GlassNavigationRailState` / `boolean` | Expanded state and morph progress                             | `false` (`defaultExpanded`)                | `rememberGlassNavigationRailState()`                  | No       |
| secondaryItems             | -                            | Optional secondary destinations shown below a divider while expanded    | `children`                                 | `emptyList()`                                         | No       |
| showToggle / expandable    | `boolean`                    | Show the built-in expand/collapse toggle                                | `false` (`expandable`)                     | `true`                                                | No       |
| defaultWindowInsetsPadding | `boolean`                    | Apply default window insets padding                                     | `true`                                     | `true`                                                | No       |
| collapsedTop               | `number`                     | Capsule top offset within the available area                            | `GlassNavigationRailDefaults.CollapsedTop` (`4`) | `GlassNavigationRailDefaults.CollapsedTop`     | No       |
| expandedWidth              | `number`                     | Panel width while expanded                                              | `240` (`GlassNavigationRailDefaults.ExpandedWidth = 250`) | `GlassNavigationRailDefaults.ExpandedWidth` | No |
| minWidth                   | `number`                     | Collapsed rail width on Web                                             | `80`                                       | `-`                                                   | No       |
| style / alpha / material / stroke / shadow | -            | Surface styling (`.miuix-glass` CSS on Web)                             | `.miuix-glass`                             | `GlassNavigationRailDefaults.*`                       | No       |
| selectedColor / unselectedColor / indicatorColor | -      | Color overrides                                                         | CSS theme variables                        | `MiuixTheme.colorScheme.onSurface`                    | No       |
| expandContentDescription / collapseContentDescription | `string` | Toggle descriptions                                                | `"Expand navigation rail"` / `"Collapse navigation rail"` | `GlassNavigationRailDefaults.*`      | No       |
| className                  | `string`                     | Additional CSS classes applied to the rail                              | `undefined`                                | `Modifier`                                            | No       |

### GlassNavigationItem Properties

| Property Name      | Type        | Description                                        | Default Value (Web) | Upstream Value | Required |
| ------------------ | ----------- | -------------------------------------------------- | ------------------- | -------------- | -------- |
| icon               | `ReactNode` | Destination icon                                   | `-`                 | `-`            | Yes      |
| label              | `string`    | Label of the item                                  | `undefined`         | `null`         | No       |
| contentDescription | `string`    | Accessibility description; falls back to label     | `undefined`         | `null`         | No       |
| badge              | `ReactNode` | Optional badge shown on the item's icon, e.g. `Badge` | `undefined`      | `null`         | No       |

### GlassNavigationRailState

Create it with `rememberGlassNavigationRailState(initialExpanded = true)`.

| Member     | Type     | Description |
| ---------- | -------- | ----------- |
| `expanded` | `boolean` | Whether the rail is the expanded panel; setting it starts the morph |
| `progress` | `number` | Morph position, `0` for the capsule and `1` for the panel; read it in layout or draw |

### GlassNavigationRailDefaults Object

#### Constants

| Constant Name                | Type     | Description                                              | Value (Web)                | Upstream Value |
| ---------------------------- | -------- | -------------------------------------------------------- | -------------------------- | -------------- |
| `ExpandedWidth`              | `number` | Panel width while expanded                               | `250` (`250px`)            | `250.dp`       |
| `Margin`                     | `number` | Expanded panel start margin and minimum bottom spacing   | `12` (`12px`)              | `12.dp`        |
| `CollapsedHeight`            | `number` | Height of the collapsed capsule                          | `44` (`44px`)              | `44.dp`        |
| `CollapsedTop`               | `number` | Default capsule top offset and expanded panel's top spacing | `4` (`4px`)             | `4.dp`         |
| `MinTopInset`                | `number` | Minimum top inset before the rail offset                 | `8` (`8px`)                | `8.dp`         |
| `ExpandContentDescription`   | `string` | Default toggle description while collapsed               | `"Expand navigation rail"` | `"Expand navigation rail"` |
| `CollapseContentDescription` | `string` | Default toggle description while expanded                | `"Collapse navigation rail"` | `"Collapse navigation rail"` |

#### Methods

| Method Name  | Return Type | Description |
| ------------ | ----------- | ----------- |
| `material()` | -           | Theme-selected `GlassMaterials.puredThinGlass` |
| `stroke()`   | -           | `GlassEdgeStrokes.MiddleLight` in light mode; `MiddleDark` in dark mode |
