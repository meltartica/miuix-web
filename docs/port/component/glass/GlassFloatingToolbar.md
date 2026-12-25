# GlassFloatingToolbar

`GlassFloatingToolbar` is a floating glass container for toolbar actions, typically hosted in a [Scaffold](../basic/Scaffold.md).

> **Sample Preview:** [Upstream `GlassFloatingToolbar` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glassfloatingtoolbar) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Warning — Background Sampling:**
> On upstream Compose, record an opaque background without the glass surface itself. See [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass#background-sampling).

## Import

```tsx
import {
  GlassFloatingToolbar,
  GlassFloatingToolbarDefaults,
} from "miuix-web";
```

## Basic Usage

```tsx
<GlassFloatingToolbar cornerRadius={20}>
  <div className="flex items-center gap-2 p-2">
    <IconButton onClick={onEdit}>
      <Icon symbol={MiuixIcons.Edit} contentDescription="Edit" />
    </IconButton>
    <IconButton onClick={onDelete}>
      <Icon symbol={MiuixIcons.Delete} contentDescription="Delete" />
    </IconButton>
  </div>
</GlassFloatingToolbar>
```

## Properties

### GlassFloatingToolbar Properties

| Property Name  | Type                         | Description                                      | Default Value (Web)                                | Upstream Value                              | Required |
| -------------- | ---------------------------- | ------------------------------------------------ | -------------------------------------------------- | ------------------------------------------- | -------- |
| backdrop       | -                            | CSS `backdrop-filter` used automatically on Web  | `-`                                                | `null`                                      | No       |
| cornerRadius   | `number`                     | Corner radius used to build `shape`              | `GlassFloatingToolbarDefaults.CornerRadius` (`50`) | `GlassFloatingToolbarDefaults.CornerRadius` | No       |
| shape          | -                            | Toolbar shape (`borderRadius: cornerRadius`)     | `cornerRadius`                                     | `GlassShape(cornerRadius)`                  | No       |
| outSidePadding | `string`                     | Padding outside the toolbar                      | `GlassFloatingToolbarDefaults.OutSidePadding` (`"8px 12px"`) | `GlassFloatingToolbarDefaults.OutSidePadding` | No |
| surfaceAlpha   | `number`                     | Surface and shadow opacity multiplier            | `1`                                                | `1f`                                        | No       |
| style          | `CSSProperties`              | Inline styles (`GlassStyle` on upstream)         | `undefined`                                        | `GlassDefaults.Style`                       | No       |
| material       | -                            | Glass material applied when `backdrop` is provided | `.miuix-glass` CSS                               | `GlassFloatingToolbarDefaults.material()`   | No       |
| fill           | `string`                     | Fill used without a backdrop                     | `undefined` (`.miuix-glass` CSS)                  | `GlassFloatingToolbarDefaults.fill()`       | No       |
| stroke         | `string \| null`             | Surface stroke; `null` removes it                | `undefined` (`.miuix-glass` CSS)                  | `GlassFloatingToolbarDefaults.stroke()`     | No       |
| shadow         | `string \| null`             | Toolbar shadow; `null` removes it                | `undefined` (`.miuix-glass` CSS)                  | `GlassShadows.Regular`                      | No       |
| orientation    | `"horizontal" \| "vertical"` | Layout orientation convenience prop              | `"horizontal"`                                     | `-` (web convenience)                       | No       |
| className      | `string`                     | Additional CSS classes applied to the toolbar    | `undefined`                                        | `Modifier`                                  | No       |
| children       | `ReactNode`                  | Toolbar content                                  | `-`                                                | `-`                                         | Yes      |

### GlassFloatingToolbarDefaults Object

#### Constants

| Name             | Type     | Description            | Value (Web)  | Upstream Value          |
| ---------------- | -------- | ---------------------- | ------------ | ----------------------- |
| `CornerRadius`   | `number` | Default corner radius  | `50` (`50px`) | `50.dp`                |
| `OutSidePadding` | `string` | Default outside padding | `"8px 12px"` | `PaddingValues(12.dp, 8.dp)` |

#### Functions

| Name         | Return Type | Description |
| ------------ | ----------- | ----------- |
| `material()` | -           | Thin glass material (`GlassMaterials.puredThinGlass`) |
| `stroke()`   | `string`    | Theme-adaptive bloom stroke (`GlassEdgeStrokes.forTheme`) |
| `fill()`     | `string`    | Fallback fill (`var(--miuix-surface-container)` / `MiuixTheme.colorScheme.surfaceContainer`) |
