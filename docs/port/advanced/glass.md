# Glass Surfaces

`miuix-glass` provides the glass surfaces and components for Compose Multiplatform: `glassPanel`, `glass`, `glassShadow` and `glassSurface` on top of the [material definitions](./material.md), with background blur, color blending and lighting effects.

> **Upstream Documentation:** [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Tip:**
> `miuix-glass` targets `minSdk` 24 on Android. The glass effects need `RuntimeShader` (Android 13+); below that the surfaces fall back to their opaque container color — see [Runtime capability checks](./material.md#runtime-capability-checks).
>
> Note that `miuix-glass` depends on `miuix-blur`, which itself declares `minSdk` 33: an app below API 33 must add `tools:overrideLibrary="top.yukonga.miuix.kmp.blur"` to its manifest and expect the blur layer to be skipped.

## Setup

In `miuix-web`, `GlassSurface` / `GlassPanel` and all `Glass*` components are exported directly from `miuix-web`.

Upstream Gradle (`build.gradle.kts`):

```kotlin
kotlin {
    sourceSets {
        commonMain.dependencies {
            implementation("top.yukonga.miuix.kmp:miuix-glass:<version>")
        }
    }
}
```

For Android-only projects:

```kotlin
dependencies {
    implementation("top.yukonga.miuix.kmp:miuix-glass-android:<version>")
}
```

`miuix-glass` includes `miuix-material`, `miuix-blur` and `miuix-ui` transitively.

The optional `miuix-icons-symbol` module provides the variable Symbol icon set, reached through `MiuixIcons.Symbol`; see [Icon System](./icons.md).

## Basic Usage

On Web, wrap glass content in `<GlassPanel>` (or `<GlassSurface>`), which uses CSS `backdrop-filter`:

```tsx
<GlassPanel material="Thin" cornerRadius={24} className="p-6">
  <Text>Glass panel</Text>
</GlassPanel>
```

### Background Sampling

On upstream Compose, `layerBackdrop` records only its own composable's content, not parent backgrounds. Include an opaque background and exclude the glass surface to avoid self-sampling.

For dialogs and bottom sheets, also exclude their scrims; the surface helpers apply those automatically. To sample page bars, record the page Scaffold and host the overlay in an outer Scaffold. See [Blur Effects](./blur.md#basic-usage).

## Material Configuration

`GlassStyle`, `GlassStyles`, `GlassMaterial`, `GlassMaterials`, `GlassShape`, `GlassShadow`, `GlassShadows` and `GlassDefaults` live in `miuix-material`. See [Material definitions](./material.md#material-definitions) for their properties and presets, and [Edge Stroke](./material.md#edge-stroke) for the rim stroke.

## Modifier API (Upstream Compose) & Web Props

### `glassPanel` (`GlassPanel` / `GlassSurface`)

| Parameter | Type            | Description                                              | Default Value (Web) | Upstream Value      | Required |
| --------- | --------------- | -------------------------------------------------------- | ------------------- | ------------------- | -------- |
| material  | `GlassMaterialVariant` | Material preset (`"Clear"`, `"Thin"`, `"Regular"`, `"Thick"`) | `"Regular"` | `null` | No |
| cornerRadius | `number`     | Corner radius in px                                      | `20`                | `GlassShape`        | No       |
| alpha     | `number`        | Opacity multiplier                                       | `1`                 | `1f`                | No       |
| stroke    | `string \| null` | Border stroke; `null` removes it                        | Preset edge         | `null`              | No       |
| shadow    | `string \| null` | Drop shadow; `null` removes it                          | `--miuix-glass-shadow` | `GlassShadows.Regular` | No    |
| enabled   | `boolean`       | Whether to draw the glass effect                         | `true`              | `true`              | No       |
| shading   | `boolean`       | Whether to apply refraction and shading (upstream)       | `true`              | `true`              | No       |

### `glass` / `glassShadow` / `glassSurface`

- `Modifier.glass` draws the glass material without a drop shadow. When `enabled = false`, only the composable's content is drawn.
- `Modifier.glassShadow` draws only a shadow.
- `glassSurface` returns an `@Composable (Shape) -> Modifier` for compatible overlay `surface` slots. For hosts with an animated scrim or scale, use [GlassDialog](../component/glass/GlassDialog.md) or [GlassBottomSheet](../component/glass/GlassBottomSheet.md).

## GlassDefaults Object

`GlassDefaults` is part of `miuix-material`; its constants (`CornerRadius`, `Smoothing`, `SourceDensity`, `NoiseCoefficient`, `Overspill`, `Style`) and `style(isDark)` helper are listed under [Material](./material.md#glassdefaults-object).

## Advanced Usage

### Custom Fallback Surface

Pass `enabled={false}` or custom `style` when a panel should remain opaque without a backdrop:

```tsx
<GlassPanel
  enabled={false}
  className="rounded-[24px] bg-[var(--miuix-surface)] p-6"
>
  <Text>Fallback surface</Text>
</GlassPanel>
```
