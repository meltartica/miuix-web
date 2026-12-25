# GlassFloatingActionButton

`GlassFloatingActionButton` is a round floating action button with a primary-coloured glass surface. It scales to 90% on press and springs back on release or cancellation.

> **Sample Preview:** [Upstream `GlassFloatingActionButton` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glassfloatingactionbutton) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Warning — Background Sampling:**
> On upstream Compose, record an opaque background without the glass surface itself. See [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass#background-sampling).

## Import

```tsx
import {
  GlassFloatingActionButton,
  GlassFloatingActionButtonDefaults,
} from "miuix-web";
```

## Basic Usage

With a backdrop, the button blends a translucent primary layer over the blurred glass. When backdrop rendering is unavailable, it uses the theme's primary colour as the fallback fill.

```tsx
<GlassFloatingActionButton onClick={onAction}>
  <Icon
    symbol={MiuixIcons.Add}
    tint="var(--miuix-on-primary)"
    contentDescription="Add"
  />
</GlassFloatingActionButton>
```

## Properties

### GlassFloatingActionButton Properties

| Property Name | Type             | Description                                              | Default Value (Web)                        | Upstream Value                              | Required |
| ------------- | ---------------- | -------------------------------------------------------- | ------------------------------------------ | ------------------------------------------- | -------- |
| onClick       | `() => void`     | Callback triggered on click                              | `undefined`                                | `-`                                         | Yes      |
| backdrop      | -                | CSS `backdrop-filter` used automatically on Web          | `-`                                        | `null`                                      | No       |
| surfaceAlpha  | `number`         | Surface opacity multiplier                               | `1`                                        | `1f`                                        | No       |
| style         | `CSSProperties`  | Inline styles (`GlassStyle` rendering style on upstream) | `undefined`                                | `GlassDefaults.Style`                       | No       |
| material      | -                | Glass material applied when `backdrop` is provided       | `.miuix-glass` CSS                         | `GlassFloatingActionButtonDefaults.material()` | No    |
| size          | `number`         | Button diameter                                          | `GlassFloatingActionButtonDefaults.Size` (`56`) | `GlassFloatingActionButtonDefaults.Size` (`56.dp`) | No |
| shape         | `number`         | Button border radius                                     | `size / 2`                                 | `GlassShape(size / 2)`                      | No       |
| fill          | `string`         | Fill used when backdrop rendering is unavailable         | `undefined` (`.miuix-glass` CSS)           | `GlassFloatingActionButtonDefaults.fill()`  | No       |
| stroke        | `string \| null` | Surface stroke; `null` removes it                        | `undefined` (`.miuix-glass` CSS)           | `GlassFloatingActionButtonDefaults.stroke()` | No      |
| shadow        | `string \| null` | Button shadow; `null` removes it                         | `undefined` (`.miuix-glass` CSS)           | `GlassShadows.Regular`                      | No       |
| children      | `ReactNode`      | Centered button content                                  | `-`                                        | `-`                                         | Yes      |
| className     | `string`         | Additional CSS classes applied to the button             | `undefined`                                | `Modifier`                                  | No       |

### GlassFloatingActionButtonDefaults Object

#### Constants

| Name   | Type     | Description     | Value (Web)   | Upstream Value |
| ------ | -------- | --------------- | ------------- | -------------- |
| `Size` | `number` | Button diameter | `56` (`56px`) | `56.dp`        |

#### Functions

| Name         | Return Type | Description |
| ------------ | ----------- | ----------- |
| `material()` | -           | Glass with 20.dp blur, two PuredThin layers, and a primary colour layer at 92% opacity |
| `fill()`     | `string`    | Fallback fill (`var(--miuix-primary)` / `MiuixTheme.colorScheme.primary`) |
| `stroke()`   | `string`    | Bloom stroke matching `GlassTopAppBarDefaults.buttonStroke()` |
