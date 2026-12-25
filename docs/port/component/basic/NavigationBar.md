# NavigationBar

`NavigationBar` is a bottom navigation bar component in Miuix, used to create navigation menus fixed at the bottom of applications. It supports 2 to 5 navigation items, offering different display modes (icon only, icon and text, icon with selected label).

`FloatingNavigationBar` is a floating-style bottom navigation bar component, also supporting 2 to 5 navigation items, showing icons only.

These components are typically used in conjunction with the `Scaffold` component to maintain consistent layout and behavior across different pages in the application.

> **Sample Preview:** [Upstream `NavigationBar` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/navigationbar) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import {
  NavigationBar,
  NavigationBarDefaults,
  NavigationBarItem,
  FloatingNavigationBar,
  FloatingNavigationBarDefaults,
  FloatingNavigationBarItem,
} from "miuix-web";
```

## Basic Usage

### NavigationBar

The `NavigationBar` component can be used to create bottom navigation menus fixed to the bottom:

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const items = ["Home", "Profile", "Settings"];

<Scaffold
  bottomBar={
    <NavigationBar>
      {items.map((label, index) => (
        <NavigationBarItem
          key={label}
          selected={selectedIndex === index}
          onClick={() => setSelectedIndex(index)}
          icon={<SymbolIcon symbol={MiuixIcons.Settings} />}
          label={label}
        />
      ))}
    </NavigationBar>
  }
/>
```

### FloatingNavigationBar

The `FloatingNavigationBar` component can be used to create floating navigation menus at the bottom:

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const items = ["Home", "Profile", "Settings"];

<Scaffold
  bottomBar={
    <FloatingNavigationBar>
      {items.map((label, index) => (
        <FloatingNavigationBarItem
          key={label}
          selected={selectedIndex === index}
          onClick={() => setSelectedIndex(index)}
          icon={<SymbolIcon symbol={MiuixIcons.Settings} />}
          label={label}
        />
      ))}
    </FloatingNavigationBar>
  }
/>
```

### Custom Colors

Both item components accept `colors` from `NavigationBarDefaults.navigationBarItemColors()`. For example, use the theme's primary color for the selected item:

```tsx
const itemColors = NavigationBarDefaults.navigationBarItemColors({
  unselectedContentColor: "var(--miuix-on-surface-container)",
  selectedContentColor: "var(--miuix-primary)",
});

<NavigationBar>
  {items.map((label, index) => (
    <NavigationBarItem
      key={label}
      selected={selectedIndex === index}
      onClick={() => setSelectedIndex(index)}
      icon={<SymbolIcon symbol={MiuixIcons.Settings} />}
      label={label}
      colors={itemColors}
    />
  ))}
</NavigationBar>
```

Pass the same `colors = itemColors` to `FloatingNavigationBarItem` inside a `FloatingNavigationBar` to customize its icons.

Colors are base colors: their alpha is multiplied by `0.4` when unselected, `0.6` when unselected and pressed, and `0.5` when selected and pressed. Selected, unpressed content uses the supplied color unchanged. `Color.Transparent` (`"transparent"`) stays transparent in every state.

## Component States

### Selected State

`NavigationBarItem` automatically handles the visual style of the selected item, displaying it with bold text and highlighting the icon/text. `FloatingNavigationBarItem` highlights the icon when selected.

## Properties

### NavigationBar Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the nav bar | `undefined` | `Modifier` | No |
| `color` | `string` | Background color of the nav bar | `"var(--miuix-surface)"` | `MiuixTheme.colorScheme.surface` | No |
| `showDivider` | `boolean` | Show top divider line or not | `true` | `true` | No |
| `defaultWindowInsetsPadding` | `boolean` | Apply window insets and a corner-based bottom gap | `true` | `true` | No |
| `mode` | `NavigationBarDisplayMode` | Display mode for items | `"IconAndText"` | `NavigationBarDisplayMode.IconAndText` | No |
| `content` / `children` / `items` | `React.ReactNode` / `NavigationItem[]` | The content of the nav bar | `undefined` | `-` | Yes |

### NavigationBarItem Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `selected` | `boolean` | Whether the item is selected | `-` | `-` | Yes |
| `onClick` | `() => void` | Callback when the item is clicked | `-` | `-` | Yes |
| `icon` | `React.ReactNode` | Icon of the item | `-` | `-` | Yes |
| `label` | `string` | Label of the item | `-` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the item | `undefined` | `Modifier` | No |
| `enabled` | `boolean` | Whether the item is enabled | `true` | `true` | No |
| `colors` | `NavigationBarItemColors` | Icon and label base colors | `NavigationBarDefaults.navigationBarItemColors()` | `NavigationBarDefaults.navigationBarItemColors()` | No |
| `badge` | `React.ReactNode` | Optional badge shown on the item's icon, e.g. a `Badge` | `undefined` | `null` | No |

### FloatingNavigationBar Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the nav bar | `undefined` | `Modifier` | No |
| `color` | `string` | Background color of the nav bar | `"var(--miuix-surface-container)"` | `MiuixTheme.colorScheme.surfaceContainer` | No |
| `cornerRadius` | `number` | Corner radius of the nav bar | `9999` (pill) | `FloatingToolbarDefaults.CornerRadius` | No |
| `horizontalAlignment` (`position` alias) | `"center" \| "start" \| "end"` | Horizontal alignment within its parent | `"center"` | `CenterHorizontally` | No |
| `horizontalOutSidePadding` | `number` | Horizontal padding outside the nav bar | `FloatingNavigationBarDefaults.HorizontalOutSidePadding` (`36`) | `FloatingNavigationBarDefaults.HorizontalOutSidePadding` | No |
| `shadowElevation` | `number` | The shadow elevation of the nav bar | `FloatingNavigationBarDefaults.ShadowElevation` (`1`) | `FloatingNavigationBarDefaults.ShadowElevation` | No |
| `showDivider` | `boolean` | Show divider line around the nav bar | `false` | `false` | No |
| `defaultWindowInsetsPadding` | `boolean` | Apply window insets and bottom gap (`21px` default) | `true` | `true` | No |
| `content` / `children` / `items` | `React.ReactNode` / `NavigationItem[]` | The content of the nav bar | `undefined` | `-` | Yes |

### FloatingNavigationBarItem Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `selected` | `boolean` | Whether the item is selected | `-` | `-` | Yes |
| `onClick` | `() => void` | Callback when the item is clicked | `-` | `-` | Yes |
| `icon` | `React.ReactNode` | Icon of the item | `-` | `-` | Yes |
| `label` | `string` | Label of the item | `-` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the item | `undefined` | `Modifier` | No |
| `enabled` | `boolean` | Whether the item is enabled | `true` | `true` | No |
| `colors` | `NavigationBarItemColors` | Icon and label base colors | `NavigationBarDefaults.navigationBarItemColors()` | `NavigationBarDefaults.navigationBarItemColors()` | No |
| `badge` | `React.ReactNode` | Optional badge shown on the item's icon, e.g. a `Badge` | `undefined` | `null` | No |

### NavigationBarDefaults Object

The `NavigationBarDefaults` object provides default values for `NavigationBar` and `NavigationBarItem` components.

#### Constants

| Constant Name | Type | Description | Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `ItemHeight` | `number` | Baseline item height | `56` | `56.dp` |
| `IconSize` | `number` | Icon size | `26` | `26.dp` |
| `LabelFontSize` | `number` | Label font size | `12` | `12.sp` |
| `IconTopPadding` | `number` | Top padding for the icon | `8` | `8.dp` |
| `BottomPadding` | `number` | Maximum reduction in item height | `8` | `8.dp` |
| `SelectedPressedAlpha` | `number` | Alpha value for selected item when pressed | `0.5` | `0.5f` |
| `UnselectedPressedAlpha` | `number` | Alpha value for unselected item when pressed | `0.6` | `0.6f` |
| `UnselectedAlpha` | `number` | Alpha value for unselected item | `0.4` | `0.4f` |

#### `navigationBarItemColors()`

A factory returning a `NavigationBarItemColors` object, shared by both navigation item components. Omitting `colors` preserves the default theme appearance.

| Parameter | Type | Description | Default Value (Web) | Upstream Value |
| :--- | :--- | :--- | :--- | :--- |
| `unselectedContentColor` | `string` | Base color for unselected content | `"var(--miuix-on-surface-container)"` | `MiuixTheme.colorScheme.onSurfaceContainer` |
| `selectedContentColor` | `string` | Base color for selected content | `"var(--miuix-on-surface-container)"` | `MiuixTheme.colorScheme.onSurfaceContainer` |

### FloatingNavigationBarDefaults Object

The `FloatingNavigationBarDefaults` object provides default values for `FloatingNavigationBar` and `FloatingNavigationBarItem` components.

#### Constants

| Constant Name | Type | Description | Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `HorizontalOutSidePadding` | `number` | Horizontal outside padding | `36` | `36.dp` |
| `ShadowElevation` | `number` | Shadow elevation | `1` | `1.dp` |
| `HorizontalPadding` | `number` | Horizontal padding inside the bar | `12` | `12.dp` |
| `ItemSpacing` | `number` | Spacing between items | `12` | `12.dp` |
| `IconSize` | `number` | Icon size | `28` | `28.dp` |
| `IconPadding` | `number` | Padding around the icon | `10` | `10.dp` |
| `SelectedPressedAlpha` | `number` | Alpha for selected pressed item | `0.5` | `0.5f` |
| `UnselectedPressedAlpha` | `number` | Alpha for unselected pressed item | `0.6` | `0.6f` |
| `UnselectedAlpha` | `number` | Alpha value for unselected item | `0.4` | `0.4f` |

### NavigationBarDisplayMode Enum

| Value | Description |
| :--- | :--- |
| `"IconAndText"` | Show both icon and text |
| `"IconOnly"` | Show icon only |
| `"IconWithSelectedLabel"` | Show icon always, show text only when selected |

## Advanced Usage

### NavigationBar

#### Custom Colors

```tsx
<NavigationBar color="rgba(255, 0, 0, 0.3)">
  {/* items */}
</NavigationBar>
```

#### Without Divider

```tsx
<NavigationBar showDivider={false}>
  {/* items */}
</NavigationBar>
```

#### Handling Window Insets

With `defaultWindowInsetsPadding = true` (the default), the bar keeps a bottom gap equal to the larger of the system bottom inset (navigation bar, display cutout or caption bar) and a minimum gap derived from the screen corner radius `R`:

| Component | Minimum bottom gap | `R` unknown or `0` |
| :--- | :--- | :--- |
| `NavigationBar` | `min(R × 0.25, 21.dp)` | None, flush with the bottom edge |
| `FloatingNavigationBar` | `(R × 0.38).coerceIn(12.dp, 28.dp)` | `21.dp` |

Android reads the screen corner radius. If it is unknown or `0`, `NavigationBar` adds no minimum gap and `FloatingNavigationBar` uses `21.dp`. `NavigationBar` keeps at least `IconTopPadding` below labels and shrinks items by up to `BottomPadding` when the bottom inset exceeds `21.dp`.

Set `defaultWindowInsetsPadding = false` to handle insets yourself; none of the above is applied then:

```tsx
<NavigationBar defaultWindowInsetsPadding={false}>
  {/* items */}
</NavigationBar>
```

### FloatingNavigationBar

#### Custom Color and Corner Radius

```tsx
<FloatingNavigationBar
  color="var(--miuix-primary-container)"
  cornerRadius={28}
>
  {/* items */}
</FloatingNavigationBar>
```

#### Custom Alignment and Padding

```tsx
<FloatingNavigationBar
  horizontalAlignment="start"
  horizontalOutSidePadding={16}
>
  {/* items */}
</FloatingNavigationBar>
```

### Using with Page Navigation (Using Scaffold)

#### Using NavigationBar

```tsx
const pages = ["Home", "Profile", "Settings"];
const [selectedIndex, setSelectedIndex] = useState(0);

<Scaffold
  bottomBar={
    <NavigationBar>
      {pages.map((label, index) => (
        <NavigationBarItem
          key={label}
          selected={selectedIndex === index}
          onClick={() => setSelectedIndex(index)}
          icon={<SymbolIcon symbol={MiuixIcons.Settings} />}
          label={label}
        />
      ))}
    </NavigationBar>
  }
>
  <div className="flex min-h-[60vh] items-center justify-center">
    <Text text={`Current Page: ${pages[selectedIndex]}`} variant="title1" />
  </div>
</Scaffold>
```

#### Using FloatingNavigationBar

```tsx
<Scaffold
  bottomBar={
    <FloatingNavigationBar>
      {pages.map((label, index) => (
        <FloatingNavigationBarItem
          key={label}
          selected={selectedIndex === index}
          onClick={() => setSelectedIndex(index)}
          icon={<SymbolIcon symbol={MiuixIcons.Settings} />}
          label={label}
        />
      ))}
    </FloatingNavigationBar>
  }
>
  <div className="flex min-h-[60vh] items-center justify-center">
    <Text text={`Current Page: ${pages[selectedIndex]}`} variant="title1" />
  </div>
</Scaffold>
```
