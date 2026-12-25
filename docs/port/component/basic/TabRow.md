# TabRow

`TabRow` is a navigation component in Miuix used to create horizontally scrollable tabs. It provides two variants: standard style and contour style, suitable for content categorization and navigation scenarios.

> **Sample Preview:** [Upstream `TabRow` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/tabrow) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { TabRow, TabRowWithContour, TabRowDefaults } from "miuix-web";
```

## Basic Usage

### Standard Style

```tsx
const tabs = ["Recommended", "Following", "Popular", "Featured"];
const [selectedTabIndex, setSelectedTabIndex] = useState(0);

<TabRow
  tabs={tabs}
  selectedTabIndex={selectedTabIndex}
  onTabSelected={setSelectedTabIndex}
/>
```

### Contour Style

```tsx
const tabs = ["All", "Photos", "Videos", "Documents"];
const [selectedTabIndex, setSelectedTabIndex] = useState(0);

<TabRowWithContour
  tabs={tabs}
  selectedTabIndex={selectedTabIndex}
  onTabSelected={setSelectedTabIndex}
/>
```

### Preserve Scroll Position

```tsx
const tabs = ["Tab 1", "Tab 2", "Tab 3", "Tab 4", "Tab 5"];
const [selectedTabIndex, setSelectedTabIndex] = useState(3);

<TabRowWithContour
  tabs={tabs}
  selectedTabIndex={selectedTabIndex}
  onTabSelected={setSelectedTabIndex}
/>
```

## Properties

### TabRow Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `tabs` | `string[]` | List of tab texts | `-` | `-` | Yes |
| `selectedTabIndex` | `number` | Current selected tab index | `-` | `-` | Yes |
| `onTabSelected` | `(index: number) => void` | Callback when tab is selected | `-` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier for the tab row | `undefined` | `Modifier` | No |
| `colors` | `TabRowColors` | Color configuration | `TabRowDefaults.tabRowColors()` | `TabRowDefaults.tabRowColors()` | No |
| `minWidth` | `number` | Minimum width of each tab | `TabRowDefaults.TabRowMinWidth` (`76`) | `TabRowDefaults.TabRowMinWidth` | No |
| `maxWidth` | `number` | Maximum width of each tab | `TabRowDefaults.TabRowMaxWidth` (`98`) | `TabRowDefaults.TabRowMaxWidth` | No |
| `height` | `number` | Height of the tab row | `TabRowDefaults.TabRowHeight` (`42`) | `TabRowDefaults.TabRowHeight` | No |
| `cornerRadius` | `number` | Corner radius of tabs | `TabRowDefaults.TabRowCornerRadius` (`12`) | `TabRowDefaults.TabRowCornerRadius` | No |
| `itemSpacing` | `number` | Spacing between tabs | `9` | `9.dp` | No |
| `contentAlignment` | `"start" \| "center" \| "end"` | Alignment of tab content | `"center"` | `Alignment.Center` | No |
| `listState` | — | External scroll state for tabs | Internal `ResizeObserver` + scroll container | `null` | No |
| `interactionSource` | — | Interaction source for tab items | Omitted (DOM button) | `null` | No |
| `indication` | — | Indication for tab items | Omitted (CSS transition) | `null` | No |

### TabRowWithContour Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `tabs` | `string[]` | List of tab texts | `-` | `-` | Yes |
| `selectedTabIndex` | `number` | Current selected tab index | `-` | `-` | Yes |
| `onTabSelected` | `(index: number) => void` | Callback when tab is selected | `-` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier for the tab row | `undefined` | `Modifier` | No |
| `colors` | `TabRowColors` | Color configuration | `TabRowDefaults.tabRowColors()` | `TabRowDefaults.tabRowColors()` | No |
| `minWidth` | `number` | Minimum width of each tab | `TabRowDefaults.TabRowWithContourMinWidth` (`62`) | `TabRowDefaults.TabRowWithContourMinWidth` | No |
| `maxWidth` | `number` | Maximum width of each tab | `TabRowDefaults.TabRowWithContourMaxWidth` (`84`) | `TabRowDefaults.TabRowWithContourMaxWidth` | No |
| `height` | `number` | Height of the tab row | `TabRowDefaults.TabRowWithContourHeight` (`45`) | `TabRowDefaults.TabRowWithContourHeight` | No |
| `cornerRadius` | `number` | Corner radius of tabs | `TabRowDefaults.TabRowWithContourCornerRadius` (`8`) | `TabRowDefaults.TabRowWithContourCornerRadius` | No |
| `itemSpacing` | `number` | Spacing between tabs | `5` | `5.dp` | No |
| `contentAlignment` | `"start" \| "center" \| "end"` | Alignment of tab content | `"center"` | `Alignment.Center` | No |
| `listState` | — | External scroll state for tabs | Internal `ResizeObserver` + scroll container | `null` | No |
| `interactionSource` | — | Interaction source for tab items | Omitted (DOM button) | `null` | No |
| `indication` | — | Indication for tab items | Omitted (CSS transition) | `null` | No |

### TabRowDefaults Object

The `TabRowDefaults` object provides default configurations for the `TabRow` component.

#### Constants

| Constant Name | Type | Description | Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `TabRowHeight` | `number` | Default height of tab row for standard style | `42` | `42.dp` |
| `TabRowWithContourHeight` | `number` | Default height of tab row for contour style | `45` | `45.dp` |
| `TabRowCornerRadius` | `number` | Default corner radius for standard style | `12` | `12.dp` |
| `TabRowWithContourCornerRadius` | `number` | Default corner radius for contour style | `8` | `8.dp` |
| `TabRowMinWidth` | `number` | Min width of tabs for standard style | `76` | `76.dp` |
| `TabRowWithContourMinWidth` | `number` | Min width of tabs for contour style | `62` | `62.dp` |
| `TabRowMaxWidth` | `number` | Max width of tabs for standard style | `98` | `98.dp` |
| `TabRowWithContourMaxWidth` | `number` | Max width of tabs for contour style | `84` | `84.dp` |

#### Methods

| Method Name | Type | Description |
| :--- | :--- | :--- |
| `tabRowColors()` | `TabRowColors` | Create default color configuration |

### TabRowColors

| Property Name | Type | Description | Default Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `backgroundColor` | `string` | Default background color of tabs | `"var(--miuix-surface)"` | `MiuixTheme.colorScheme.surface` |
| `contentColor` | `string` | Default content color of tabs | `"var(--miuix-on-surface-variant-summary)"` | `MiuixTheme.colorScheme.onSurfaceVariantSummary` |
| `selectedBackgroundColor` | `string` | Background color of selected tab | `"var(--miuix-surface-container)"` | `MiuixTheme.colorScheme.surfaceContainer` |
| `selectedContentColor` | `string` | Content color of selected tab | `"var(--miuix-on-background)"` | `MiuixTheme.colorScheme.onBackground` |

## Advanced Usage

### Custom Colors

```tsx
const tabs = ["Latest", "Popular", "Following"];
const [selectedTabIndex, setSelectedTabIndex] = useState(0);

<TabRow
  tabs={tabs}
  selectedTabIndex={selectedTabIndex}
  onTabSelected={setSelectedTabIndex}
  colors={TabRowDefaults.tabRowColors({
    backgroundColor: "rgba(211, 211, 211, 0.5)",
    contentColor: "gray",
    selectedBackgroundColor: "var(--miuix-primary)",
    selectedContentColor: "white",
  })}
/>
```

### Custom Dimensions

```tsx
const tabs = ["Short Videos", "Live", "Articles"];
const [selectedTabIndex, setSelectedTabIndex] = useState(0);

<TabRowWithContour
  tabs={tabs}
  selectedTabIndex={selectedTabIndex}
  onTabSelected={setSelectedTabIndex}
  minWidth={100}
  height={50}
  cornerRadius={15}
/>
```

### Using with Pager

```tsx
const tabs = ["Page 1", "Page 2", "Page 3"];
const [page, setPage] = useState(0);

<Surface>
  <div className="flex flex-col">
    <TabRow
      tabs={tabs}
      selectedTabIndex={page}
      onTabSelected={setPage}
    />
    <div className="flex h-64 items-center justify-center">
      <Text text={`Page Content ${page + 1}`} />
    </div>
  </div>
</Surface>
```
