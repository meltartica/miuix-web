# Icon

`Icon` is a fundamental icon component in Miuix used to display various vector icons, bitmap icons, or custom drawn content in the interface. It provides multiple ways to render icons to accommodate different icon resource types.

By default, `tint` resolves to `currentColor` (mirroring `LocalContentColor.current` in Compose), so the icon follows the content color provided by parent components such as `Button` or `Surface`. Pass an explicit color (for example `"var(--miuix-on-background)"`) when you need to override that, or `null` / `"none"` / `"unspecified"` to disable tinting and keep the source colors.

`Icon` is an opinionated component designed for **single-color** icons that should be tinted to match their surroundings. If you need to render a multicolored image untouched, or an image that should not follow the recommended icon size, use `<img>` or an inline `<svg>` directly instead. For a clickable icon, wrap it with `IconButton`.

> **Sample Preview:** [Upstream `Icon` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/icon) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { Icon, MiuixIcons, SymbolWeights } from "miuix-web";
```

## Basic Usage

The Icon component can be used to display icons:

```tsx
<Icon
  symbol={MiuixIcons.Favorites}
  contentDescription="Favorites"
/>
```

## Icon Types

Miuix Icon supports multiple types of icon resources:

### Vector Icon

```tsx
<Icon
  symbol={MiuixIcons.Settings}
  contentDescription="Settings Icon"
/>
```

### Custom SVG / Children

Pass custom `<svg>` or React nodes as `children` when `symbol` is not provided:

```tsx
<Icon contentDescription="Custom Icon" tint={null}>
  <svg viewBox="0 0 24 24" width="24" height="24">
    <circle cx="12" cy="12" r="10" fill="#3482FF" />
  </svg>
</Icon>
```

## Tinting

### Custom Color

```tsx
<Icon
  symbol={MiuixIcons.Contacts}
  contentDescription="Personal Icon"
  tint="red"
/>
```

### Original Color (No Tinting)

```tsx
<Icon
  symbol={MiuixIcons.Favorites}
  contentDescription="Favorites"
  tint={null} // Disable tinting and keep the source colors (also accepts "none" or "unspecified")
/>
```

## Properties

| Parameter Name     | Type           | Description                                                                 | Default Value (Web) | Upstream Value            | Required |
| ------------------ | -------------- | --------------------------------------------------------------------------- | ------------------- | ------------------------- | -------- |
| symbol             | `VariableSymbol` | Miuix symbol token (`MiuixIcons.*`) rendered via `SymbolIcon`               | `undefined`         | `imageVector` / `painter` / `bitmap` | No |
| size               | `number`       | Icon width and height in pixels                                             | `24` (`24px`)       | `24.dp` (`Modifier.size(24.dp)`) | No |
| weight             | `number`       | Stroke/optical weight (`SymbolWeights.*`) for `SymbolIcon`                  | `SymbolWeights.Regular` | `Painter`                 | No       |
| tint               | `string \| null` | Color tint applied to the icon. If `null`, `"none"`, or `"unspecified"` is provided, no tint is applied | `"currentColor"` | `LocalContentColor.current` (`Color.Unspecified` disables) | No |
| contentDescription | `string`       | Accessibility description text (`aria-label`). Sets `aria-hidden="true"` when omitted | `undefined` | `null` (or string)        | No       |
| className          | `string`       | Additional CSS classes applied to the icon                                  | `undefined`         | `Modifier`                | No       |
| style              | `CSSProperties` | Inline styles applied to the icon                                          | `undefined`         | `Modifier`                | No       |
| children           | `ReactNode`    | Custom SVG or React node when `symbol` is not provided                      | `undefined`         | `-`                       | No       |

## Advanced Usage

### Custom Size

```tsx
<Icon
  symbol={MiuixIcons.Favorites}
  contentDescription="Favorites"
  size={32}
/>
```

### Using with Other Components

```tsx
<Button onClick={() => { /* Handle click event */ }}>
  <Icon
    symbol={MiuixIcons.Save}
    contentDescription="Download Icon"
  />
  <span style={{ marginLeft: 8 }}>Download</span>
</Button>
```

### Custom Style

```tsx
<Icon
  symbol={MiuixIcons.Info}
  contentDescription="Warning Icon"
  tint="#FFA500"
  size={48}
  style={{
    backgroundColor: "rgba(211, 211, 211, 0.3)",
    borderRadius: "9999px",
    padding: 8,
  }}
/>
```

### Dynamic Icon

Wrap the `Icon` in an `IconButton` to make it clickable while keeping the Miuix touch feedback:

```tsx
const [isSelected, setIsSelected] = useState(false);

<IconButton onClick={() => setIsSelected((v) => !v)}>
  <Icon
    symbol={isSelected ? MiuixIcons.FavoritesFill : MiuixIcons.Favorites}
    contentDescription="Favorites"
  />
</IconButton>
```

### Custom Weight

```tsx
<Icon
  symbol={MiuixIcons.Search}
  size={32}
  weight={SymbolWeights.Medium}
  contentDescription="Search"
/>
```

### Frequently Changing Tint

Upstream Compose provides a `Painter` + `ColorProducer` overload so tint colors that change every frame (animations, gesture-driven values, selection transitions) are read at draw time without recomposing `Icon`. On Web, pass the reactive color string directly to `tint` (or a CSS transition on `color`):

```tsx
const [isSelected, setIsSelected] = useState(false);

<Icon
  symbol={MiuixIcons.Favorites}
  tint={isSelected ? "var(--miuix-primary)" : "var(--miuix-on-background)"}
  contentDescription="Favorites"
  style={{ transition: "color 150ms ease" }}
/>
```
