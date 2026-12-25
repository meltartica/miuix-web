# GlassCard

`GlassCard` is a [Card](../basic/Card.md) for content placed on a glass surface such as [GlassBottomSheet](./GlassBottomSheet.md) or [GlassDialog](./GlassDialog.md). It draws a translucent light fill over the glass material instead of an opaque surface color, so the blurred page stays visible through each group.

> **Sample Preview:** [Upstream `GlassCard` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glasscard) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Tip — Material:**
> `GlassCard` does not sample or blur a backdrop itself on upstream. Its fill relies on the glass surface underneath; on an opaque page it looks like a faint tinted card.

## Import

```tsx
import { GlassCard, GlassCardDefaults } from "miuix-web";
```

## Basic Usage

Place cards inside a glass surface body:

```tsx
<GlassBottomSheet
  show={showSheet}
  onDismissRequest={() => setShowSheet(false)}
  title="Wallpaper"
>
  <div className="flex flex-col gap-3">
    <GlassCard
      className="w-full"
      insideMargin="18px 16px"
      onClick={() => { /* Handle click */ }}
    >
      <Text>Choose from gallery</Text>
    </GlassCard>
    <GlassCard className="w-full">
      <ArrowPreference title="Recent wallpapers" onClick={() => {}} />
    </GlassCard>
  </div>
</GlassBottomSheet>
```

## Properties

### GlassCard Properties

| Property Name     | Type                       | Description                                 | Default Value (Web)                       | Upstream Value                 | Required |
| ----------------- | -------------------------- | ------------------------------------------- | ----------------------------------------- | ------------------------------ | -------- |
| cornerRadius      | `number`                   | Card corner radius                          | `GlassCardDefaults.CornerRadius` (`20`)   | `GlassCardDefaults.CornerRadius` | No     |
| insideMargin      | `CSSProperties["padding"]` | Card inner padding                          | `undefined`                               | `GlassCardDefaults.InsideMargin` | No     |
| colors            | `CardColors`               | Fill and content colors                     | `undefined` (`.miuix-glass` CSS)          | `GlassCardDefaults.colors()`   | No       |
| holdDownState     | `boolean`                  | Whether the card is held down               | `false`                                   | `false`                        | No       |
| onClick           | `() => void`               | Click callback                              | `undefined`                               | `null`                         | No       |
| onLongPress       | `() => void`               | Long press callback                         | `undefined`                               | `null`                         | No       |
| className         | `string`                   | Additional CSS classes applied to the card  | `undefined`                               | `Modifier`                     | No       |
| style             | `CSSProperties`            | Inline styles applied to the card           | `undefined`                               | `Modifier`                     | No       |
| children          | `ReactNode`                | Card content                                | `-`                                       | `-`                            | Yes      |

### GlassCardDefaults Object

#### Constants

| Constant Name  | Type     | Description            | Value (Web)             | Upstream Value           |
| -------------- | -------- | ---------------------- | ----------------------- | ------------------------ |
| `CornerRadius` | `number` | Default corner radius  | `20` (`20px`)           | `20.dp`                  |
| `InsideMargin` | `string` | Default inner padding  | `"16px"`                | `CardDefaults.InsideMargin` |

#### Methods

| Method Name                      | Return Type  | Description |
| -------------------------------- | ------------ | ----------- |
| `color()`                        | `string`     | Translucent fill derived from the current theme color scheme |
| `colors(overrides?)`             | `CardColors` | Card colors; defaults to `color()` and `onSurfaceContainer` |

## Advanced Usage

### Custom Fill

```tsx
<GlassCard
  colors={GlassCardDefaults.colors({ color: "rgba(255, 255, 255, 0.2)" })}
>
  <Text>Stronger fill</Text>
</GlassCard>
```
