# GlassIconButton

`GlassIconButton` is a round glass button for toolbar controls and floating actions. In [GlassTopAppBar](./GlassTopAppBar.md), it inherits the bar's button surface.

> **Sample Preview:** [Upstream `GlassIconButton` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glassiconbutton) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Warning — Background Sampling:**
> On upstream Compose, record an opaque background without the glass surface itself. See [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass#background-sampling).

## Import

```tsx
import { GlassIconButton, GlassTopAppBarDefaults } from "miuix-web";
```

## Basic Usage

When no backdrop is available, the button uses `fill` (or `.miuix-glass` CSS backdrop blur on Web). The content is centered; set the icon size and tint in the content slot.

```tsx
<GlassIconButton onClick={onAction}>
  <Icon symbol={MiuixIcons.Search} contentDescription="Search" />
</GlassIconButton>
```

Glass icons use a 28 dp canvas. Omit the icon size or specify `size={28}`; the button diameter remains 44 px. Original icons retain their 24 px default.

## Properties

### GlassIconButton Properties

The defaults below apply outside `GlassTopAppBar`.

| Property Name | Type            | Description                                              | Default Value (Web)                       | Upstream Value                        | Required |
| ------------- | --------------- | -------------------------------------------------------- | ----------------------------------------- | ------------------------------------- | -------- |
| onClick       | `() => void`    | Callback triggered on click                              | `undefined`                               | `-`                                   | Yes      |
| backdrop      | -               | CSS `backdrop-filter` used automatically on Web          | `-`                                       | `null`                                | No       |
| surfaceAlpha  | `number`        | Surface opacity multiplier                               | `1`                                       | `1f`                                  | No       |
| style         | `CSSProperties` | Inline styles (`GlassStyle` rendering style on upstream) | `undefined`                               | `GlassDefaults.Style`                 | No       |
| size          | `number`        | Button diameter                                          | `44` (`GlassTopAppBarDefaults.ButtonSize`) | `GlassTopAppBarDefaults.ButtonSize`  | No       |
| shape         | `number`        | Button border radius                                     | `size / 2`                                | `GlassShape(size / 2)`                | No       |
| fill          | `string`        | Fill used without a backdrop                             | `undefined` (`.miuix-glass` CSS)         | `GlassTopAppBarDefaults.buttonFill()` | No       |
| stroke        | `string \| null` | Surface stroke; `null` removes it                       | `undefined` (`.miuix-glass` CSS)         | `GlassTopAppBarDefaults.buttonStroke()` | No     |
| shadow        | `string \| null` | Button shadow; `null` removes it                        | `undefined` (`.miuix-glass` CSS)         | `GlassShadows.Regular`                | No       |
| children      | `ReactNode`     | Centered button content                                  | `-`                                       | `-`                                   | Yes      |
| className     | `string`        | Additional CSS classes applied to the button             | `undefined`                               | `Modifier`                            | No       |

The button requests a square of `size` and adds no separate minimum touch target. Choose a size suitable for accessibility and avoid clipping its shadow.

### GlassTopAppBarDefaults Object

`GlassIconButton` shares the top bar's defaults. The following values apply to buttons; see [GlassTopAppBar](./GlassTopAppBar.md#glasstopappbardefaults-object) for the full object.

#### Constants

| Constant Name         | Type     | Description                   | Value (Web) | Upstream Value |
| --------------------- | -------- | ----------------------------- | ----------- | -------------- |
| `ButtonSize`          | `number` | Button diameter               | `44`        | `44.dp`        |
| `PressedContentAlpha` | `number` | Content opacity while pressed | `0.6`       | `0.6f`         |

#### Methods

| Method Name              | Return Type | Description |
| ------------------------ | ----------- | ----------- |
| `buttonFill()`           | `string`    | White in light mode; `#FF2C2C2C` in dark mode (`var(--miuix-surface-container-high)`) |
| `buttonMaterial()`       | -           | Theme-selected `GlassMaterials.puredThinGlass` (`.miuix-glass` on Web) |
| `buttonStroke()`         | `string`    | `GlassEdgeStrokes.SmallLight` in light mode; `SmallDark` in dark mode |
| `buttonPressedOverlay()` | `string`    | Black at 0.10 alpha in light mode; white at 0.14 alpha in dark mode |

## Advanced Usage

### Inheriting Top-Bar Material

```tsx
<GlassTopAppBar
  title="Library"
  isContentScrolled={true}
  actions={
    <GlassIconButton onClick={onAction}>
      <Icon symbol={MiuixIcons.Search} contentDescription="Search" />
    </GlassIconButton>
  }
/>
```

Inside `GlassTopAppBar`, buttons inherit its appearance and backdrop. Outside it, including in a navigation bar's trailing action, pass styling explicitly.

### Custom Press Scaling

For a custom clickable surface on Web, apply the `.miuix-sink` utility class (corresponding to `Modifier.glassPress(interactionSource)` on upstream):

```tsx
<Text onClick={onAction} className="miuix-sink p-4 cursor-pointer">
  Open
</Text>
```

`Modifier.glassPress` animates drawing scale; it does not provide click handling or glass material.

### Using as a Popup Anchor

Use `Modifier.glassPopupAnchor(anchor, cornerRadius)` on upstream to connect the button to a [GlassTransformPopup](./GlassTransformPopup.md).
