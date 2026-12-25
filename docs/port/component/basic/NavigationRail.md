# NavigationRail

`NavigationRail` is a side navigation component for wide screens. It supports fixed collapsed, fixed expanded, and state-controlled layouts.

> **Sample Preview:** [Upstream `NavigationRail` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/navigationrail) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import {
  NavigationRail,
  NavigationRailItem,
  NavigationRailDefaults,
  NavigationRailValue,
  rememberNavigationRailState,
} from "miuix-web";
```

## Basic Usage

By default, `NavigationRail` uses the collapsed layout:

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const items = ["Home", "Profile", "Settings"];

<div className="flex h-screen">
  <NavigationRail>
    {items.map((label, index) => (
      <NavigationRailItem
        key={label}
        selected={selectedIndex === index}
        onClick={() => setSelectedIndex(index)}
        icon={<SymbolIcon symbol={MiuixIcons.Settings} />}
        label={label}
      />
    ))}
  </NavigationRail>
  <div className="flex-1">{/* Content area */}</div>
</div>
```

## Layout Modes

Use the fixed-layout prop `expanded` to choose its layout:

```tsx
<NavigationRail expanded>
  {/* NavigationRailItem content */}
</NavigationRail>
```

Use `rememberNavigationRailState()` and `state` to show a toggle and animate between layouts:

```tsx
const railState = rememberNavigationRailState();

<NavigationRail state={railState}>
  {/* NavigationRailItem(...) */}
</NavigationRail>
```

Use `railState.expand()`, `railState.collapse()`, or `railState.toggle()` to control the layout programmatically. Omit both `state` and `expanded` for a fixed collapsed rail.

## Properties

### NavigationRail Overloads

`NavigationRail` supports two layout modes (corresponding to upstream's two overloads). Use one of them:

#### Fixed Layout

| Parameter | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `expanded` | `boolean` | Use the expanded layout | `false` | `false` | No |

#### Expandable Layout

| Parameter | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `state` | `NavigationRailState` | Controls the layout and displays the toggle | `undefined` | `-` | Yes (expandable mode) |
| `expandContentDescription` | `string` | Toggle description when collapsed | `NavigationRailDefaults.ExpandContentDescription` | `NavigationRailDefaults.ExpandContentDescription` | No |
| `collapseContentDescription` | `string` | Toggle description when expanded | `NavigationRailDefaults.CollapseContentDescription` | `NavigationRailDefaults.CollapseContentDescription` | No |

### Common NavigationRail Parameters

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the rail | `undefined` | `Modifier` | No |
| `header` | `React.ReactNode` | Header content (e.g. FAB or Logo) | `undefined` | `null` | No |
| `color` | `string` | Background color of the rail | `"var(--miuix-surface)"` | `MiuixTheme.colorScheme.surface` | No |
| `showDivider` | `boolean` | Show divider line between rail and content | `true` | `true` | No |
| `defaultWindowInsetsPadding` | `boolean` | Apply default window insets padding | `true` | `true` | No |
| `minWidth` | `number` | Minimum (collapsed) width of the rail | `NavigationRailDefaults.MinWidth` (`80`) | `NavigationRailDefaults.MinWidth` | No |
| `expandedWidth` | `number` | Width of the rail when expanded | `NavigationRailDefaults.ExpandedWidth` (`240`) | `NavigationRailDefaults.ExpandedWidth` | No |
| `scrollState` | — | Scroll state of the rail's content column | Native container scroll | `rememberScrollState()` | No |
| `content` / `children` / `items` | `React.ReactNode` / `NavigationItem[]` | The content of the rail | `undefined` | `-` | Yes |

### NavigationRailItem Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `selected` | `boolean` | Whether the item is selected | `-` | `-` | Yes |
| `onClick` | `() => void` | Callback when the item is clicked | `-` | `-` | Yes |
| `icon` | `React.ReactNode` | Icon of the item | `-` | `-` | Yes |
| `label` | `string` | Label of the item | `-` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the item | `undefined` | `Modifier` | No |
| `enabled` | `boolean` | Whether the item is enabled | `true` | `true` | No |
| `badge` | `React.ReactNode` | Optional badge shown on the item's icon, e.g. a `Badge` | `undefined` | `null` | No |

### NavigationRailDefaults Object

The `NavigationRailDefaults` object provides default values for `NavigationRail` and `NavigationRailItem` components.

#### Constants

| Constant Name | Type | Description | Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `MinWidth` | `number` | Minimum (collapsed) width of the rail | `80` | `80.dp` |
| `ExpandedWidth` | `number` | Width of the rail when expanded | `240` | `240.dp` |
| `VerticalPadding` | `number` | Vertical padding of the content | `24` | `24.dp` |
| `HeaderSpacing` | `number` | Spacing after the header | `24` | `24.dp` |
| `IconSize` | `number` | Icon size | `28` | `28.dp` |
| `IconTextSpacing` | `number` | Spacing between icon and text | `4` | `4.dp` |
| `ItemVerticalPadding` | `number` | Vertical padding for each item | `12` | `12.dp` |
| `LabelFontSize` | `number` | Label font size | `12` | `12.sp` |
| `ExpandedLabelFontSize` | `number` | Label font size when expanded | `16` | `16.sp` |
| `ExpandedItemHorizontalMargin` | `number` | Margin between an expanded item and edges | `12` | `12.dp` |
| `ExpandedItemCornerRadius` | `number` | Corner radius of the selected pill | `16` | `16.dp` |
| `CollapsedIndicatorVerticalPadding` | `number` | Padding of a collapsed item's indicator around its icon | `4` | `4.dp` |
| `ExpandedItemContentHorizontalPadding` | `number` | Horizontal padding inside an expanded item | `14` | `14.dp` |
| `ExpandedItemContentVerticalPadding` | `number` | Vertical padding inside an expanded item | `14` | `14.dp` |
| `ExpandedItemIconTextSpacing` | `number` | Spacing between icon and label (expanded) | `16` | `16.dp` |
| `ExpandContentDescription` | `string` | Toggle description while collapsed | `"Expand navigation rail"` | `"Expand navigation rail"` |
| `CollapseContentDescription` | `string` | Toggle description while expanded | `"Collapse navigation rail"` | `"Collapse navigation rail"` |

### NavigationRailState

Create it with `rememberNavigationRailState(initialValue)` and pass it to `NavigationRail` to make the rail expandable.

| Member | Type | Description |
| :--- | :--- | :--- |
| `currentValue` | `NavigationRailValue` | The current expansion value |
| `isExpanded` | `boolean` | Whether the rail is currently expanded |
| `expand()` | `() => void` | Expands the rail |
| `collapse()` | `() => void` | Collapses the rail |
| `toggle()` | `() => void` | Toggles between collapsed and expanded |

### NavigationRailValue

| Value | Description |
| :--- | :--- |
| `Collapsed` | The rail is collapsed to `MinWidth`. |
| `Expanded` | The rail is expanded to `ExpandedWidth`. |
