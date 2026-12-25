# BreadcrumbBar

`BreadcrumbBar` is a horizontal navigation component in Miuix that displays a trail of path segments as capsule-shaped items separated by arrow icons. When the content overflows the available width, it scrolls horizontally instead of collapsing (given that miuix is typically used on mobile devices).

The `highlightIndex` is decoupled from the `items` list: the caller may show the full path while highlighting any segment (e.g. the current directory or a parent the user navigated back to). The bar automatically scrolls to keep the highlighted item visible.

> **Sample Preview:** [Upstream `BreadcrumbBar` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/breadcrumbbar) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import {
  BreadcrumbBar,
  BreadcrumbBarDefaults,
  joinToPath,
} from "miuix-web";
```

## Basic Usage

```tsx
const items = [
  { path: "/storage/emulated/0", text: "Internal storage" },
  { path: "DataBackup" },
  { path: "apps" },
  { path: "com.tencent.mobileqq" },
  { path: "user_0" },
];

<BreadcrumbBar
  items={items}
  onItemClick={(index) => {
    /* Navigate to segment at index */
  }}
/>
```

## Highlight Control

The `highlightIndex` parameter is decoupled from the `items` list. You can show the full path while highlighting any segment:

```tsx
const [highlightIndex, setHighlightIndex] = useState(items.length - 1);

<BreadcrumbBar
  items={items}
  onItemClick={(index) => setHighlightIndex(index)}
  highlightIndex={highlightIndex}
/>
```

## Joining Path Segments

Use the `joinToPath` function to reconstruct the full path from a list of `BreadcrumbItem`s:

```tsx
const fullPath = joinToPath(items, "/");
// Result: "/storage/emulated/0/DataBackup/apps/com.tencent.mobileqq/user_0"

const windowsPath = joinToPath(items, "\\");
// Result: "/storage/emulated/0\\DataBackup\\apps\\com.tencent.mobileqq\\user_0"
```

## Component States

### Disabled State

```tsx
<BreadcrumbBar items={items} onItemClick={() => {}} enabled={false} />
```

## Properties

### BreadcrumbBar Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `items` | `BreadcrumbItem[]` | List of breadcrumb items to display | `-` | `-` | Yes |
| `onItemClick` | `(index: number) => void` | Callback invoked with the index of the clicked item | `undefined` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the breadcrumb bar | `undefined` | `Modifier` | No |
| `highlightIndex` | `number` | Index of the highlighted segment; negative to disable highlight and auto-scroll | `items.length - 1` | `items.lastIndex` | No |
| `enabled` | `boolean` | Whether items are clickable; horizontal scrolling remains active when disabled | `true` | `true` | No |
| `colors` | `BreadcrumbBarColors` | Color configuration for the breadcrumb bar | `BreadcrumbBarDefaults.breadcrumbBarColors()` | `BreadcrumbBarDefaults.breadcrumbBarColors()` | No |
| `insideMargin` | `string \| number` | Internal padding of the breadcrumb bar | `BreadcrumbBarDefaults.InsideMargin` (`"8px 12px"`) | `BreadcrumbBarDefaults.InsideMargin` | No |
| `itemMaxWidth` | `number` | Maximum width of each capsule-shaped item; text beyond this is truncated | `BreadcrumbBarDefaults.ItemMaxWidth` (`160`) | `BreadcrumbBarDefaults.ItemMaxWidth` | No |
| `listState` | — | Lazy list state for horizontal scrolling; pass an externally hoisted state to preserve scroll position across recompositions | Internal `scrollRef` | `null` | No |
| `interactionSource` | — | Interaction source for the items | Omitted (DOM button) | `null` | No |
| `indication` | — | Indication for click interactions | Omitted (CSS transition) | `LocalIndication.current` | No |

### BreadcrumbItem Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `path` | `string` | The path segment, used by `joinToPath` to reconstruct the full path | `undefined` (`label` alias supported) | `-` | Yes |
| `text` | `string` | The display text. If null/undefined, `path` is used for display | `undefined` | `null` | No |

### BreadcrumbBarDefaults Object

The `BreadcrumbBarDefaults` object provides default values and color configurations for breadcrumb bar components.

#### Constants

| Constant Name | Type | Description | Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `InsideMargin` | `string` | Internal padding of the breadcrumb bar | `"8px 12px"` | `PaddingValues(horizontal = 12.dp, vertical = 8.dp)` |
| `ItemHeight` | `number` | Height of each capsule-shaped item | `32` | `32.dp` |
| `ItemHorizontalPadding` | `number` | Horizontal padding of each item (equals the corner radius for full semicircle ends) | `10` | `10.dp` |
| `ItemMaxWidth` | `number` | Maximum width of each capsule-shaped item; text beyond this is truncated | `160` | `160.dp` |

#### Methods

| Method Name | Type | Description |
| :--- | :--- | :--- |
| `breadcrumbBarColors()` | `BreadcrumbBarColors` | Creates color configuration for the breadcrumb bar |

### BreadcrumbBarColors

| Property Name | Type | Description | Default Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `color` | `string` | Text color of normal segments | `onBackground` @ `55%` | `onBackground.copy(alpha = 0.55f)` |
| `highlightColor` | `string` | Text color of the highlighted segment | `var(--miuix-primary)` | `primary` / `onPrimaryContainer` (Monet) |
| `disabledColor` | `string` | Text color when disabled | `var(--miuix-disabled-on-secondary-variant)` | `disabledOnSecondaryVariant` |
| `separatorColor` | `string` | Color of the arrow separators | `var(--miuix-on-surface-variant-actions)` | `onSurfaceVariantActions` |
| `backgroundColor` | `string` | Background color of normal segments | `onBackground` @ `10%` | `onBackground.copy(alpha = 0.1f)` |
| `highlightBackgroundColor` | `string` | Background color of the highlighted segment | `primary` @ `20%` | `primary.copy(alpha = 0.2f)` / `primaryContainer` (Monet) |
| `disabledBackgroundColor` | `string` | Background color when disabled | `var(--miuix-disabled-secondary-variant)` | `disabledSecondaryVariant` |

## Advanced Usage

### Custom Colors

```tsx
<BreadcrumbBar
  items={items}
  onItemClick={() => {
    /* Handle click */
  }}
  colors={BreadcrumbBarDefaults.breadcrumbBarColors({
    color: "color-mix(in srgb, var(--miuix-on-background) 55%, transparent)",
    highlightColor: "var(--miuix-primary)",
    backgroundColor: "color-mix(in srgb, var(--miuix-on-background) 10%, transparent)",
    highlightBackgroundColor: "color-mix(in srgb, var(--miuix-primary) 20%, transparent)",
  })}
/>
```

### Decoupled Highlight and Navigation

The `highlightIndex` is independent from the `items` list, enabling scenarios where you show the full path but highlight a parent segment:

```tsx
// Full path: /storage/emulated/0/DataBackup/apps/com.tencent.mobileqq/user_0
// Highlight on "apps" (index 2) to indicate the user navigated back
const [highlightIndex, setHighlightIndex] = useState(2);

<BreadcrumbBar
  items={items}
  onItemClick={(index) => {
    // Update items and highlightIndex as needed
    setHighlightIndex(index);
  }}
  highlightIndex={highlightIndex}
/>
```
