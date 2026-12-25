# Material

`miuix-material` is the rendering-primitive and material-definition layer of Miuix. It holds the runtime-shader abstraction, the shared AGSL fragments, the glass style / material / shape / shadow definitions, and the edge-stroke material. `miuix-blur`, `miuix-squircle` and `miuix-glass` all build on it.

The module targets `minSdk` 24 on Android. Everything that actually draws a runtime shader is gated at runtime — see [Runtime capability checks](#runtime-capability-checks).

> **Upstream Documentation:** [Material](https://compose-miuix-ui.github.io/miuix/guide/material) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Setup

In `miuix-web`, `GlassMaterials`, `GlassDefaults`, `EdgeStrokeBox`, `EdgeStrokes`, `GlassEdgeStrokes`, `EdgePeak`, `isRuntimeShaderSupported`, and `isRenderEffectSupported` are exported directly from `miuix-web`.

Upstream Gradle (`build.gradle.kts`):

```kotlin
kotlin {
    sourceSets {
        commonMain.dependencies {
            implementation("top.yukonga.miuix.kmp:miuix-material:<version>")
        }
    }
}
```

`miuix-material` is included transitively by `miuix-blur`, `miuix-squircle` and `miuix-glass`; add it explicitly only when you use its types directly.

## Render Primitives

### Runtime capability checks

| Function                     | Meaning                                                                                 |
| ---------------------------- | --------------------------------------------------------------------------------------- |
| `isRuntimeShaderSupported()` | AGSL/SkSL shaders can be compiled and drawn (Android 13+; `true` on Skia/Web)           |
| `isRenderEffectSupported()`  | `RenderEffect` chains are available (Android 11+; `true` on Skia/Web)                   |

### `RuntimeShader` & `RuntimeShaderCache`

On upstream Compose, `RuntimeShader` is the cross-platform handle for a compiled shader (`setFloatUniform`, `asBrush()`), and `RuntimeShaderCache` (`LocalRuntimeShaderCache` / `DefaultRuntimeShaderCache`) reuses compiled shaders by key.

### `MaterialAgsl`

`MaterialAgsl` exposes the two AGSL fragments every material shader shares, written against a common uniform contract — `in_size`, `in_radii` (top-left, top-right, bottom-right, bottom-left) and `in_smoothing`:

| Fragment        | Provides |
| --------------- | -------- |
| `SilhouetteSdf` | `roundedBoxSdf`, `supercircleSdf`, `pickRadius`, `sdfShape`, `silhouetteSdf` (negative inside the shape) |
| `RimLighting`   | `luma`, `smooth5Map`, `edgeCurve`, `edgeCurveSlope`, `sdfGradient`, `liftToward`, `dynamicAdd`, `lightFalloff`, `rimLighten` |

## Material Definitions

### `GlassStyle`

Use `GlassDefaults.style(isDark)` for theme-aware refraction, reflection and lighting, or select a preset from `GlassStyles`. `GlassDefaults.Style` is the fixed `CommonMediumRegularLowLight` preset.

### `GlassMaterial`

`GlassMaterial` controls the blurred body and its color layers. A non-null material replaces the blur radius requested by `GlassStyle`.

| Property Name | Type             | Description                                         | Default Value | Required |
| ------------- | ---------------- | --------------------------------------------------- | ------------- | -------- |
| blurRadius    | Dp               | Backdrop blur radius                                | -             | Yes      |
| first         | GlassColorLayer  | First color layer, nearest the backdrop             | -             | Yes      |
| second        | GlassColorLayer? | Second color layer                                  | null          | No       |
| third         | GlassColorLayer? | Third color layer; requires a non-null second layer | null          | No       |

`GlassMaterials` provides presets (`Clear`, `Thin`, `Regular`, `Thick` on Web; `puredThinGlass`, `popupViewGlass`, `dialogGlass`, `actionBarMask` on upstream):

| Function Name          | Return Type   | Description                               | Blur Radius              |
| ---------------------- | ------------- | ----------------------------------------- | ------------------------ |
| puredThinGlass(isDark) | GlassMaterial | Floating bar material                     | 20.dp                    |
| popupViewGlass(isDark) | GlassMaterial | Expanded popup material                   | 60.dp                    |
| dialogGlass(isDark)    | GlassMaterial | Dialog and attached bottom-sheet material | 60.dp                    |
| actionBarMask(isDark)  | GlassMaterial | Top-bar masking band                      | 40.dp light / 60.dp dark |

### `GlassShape` & `GlassShadow`

- `GlassShape` is the silhouette shared by clipping, the rim stroke and the shadow.
- `GlassShadows` provides `Low`, `Regular`, `High`, `ExtraHigh` and `Float` preset shadows, scaled by `density / GlassDefaults.SourceDensity`.

## Edge Stroke

An edge stroke draws a lit rim along a shape's silhouette: a flat stroke band plus a hemispheric normal lit by two directional lights. On Web, wrap content with `<EdgeStrokeBox>`.

| EdgePeak   | Gate |
| ---------- | ---- |
| `Vertical` | Fixed vertical axes: the primary lights the upper half of the rim, the secondary the lower |
| `Axial`    | The gate follows each light's own XY direction, so the lit arc moves with the light |
| `Dual`     | `dot(n.xy, L.xy)²`: one light produces two peaks 180° apart |

### Presets

| Preset             | Module family   | Notes |
| ------------------ | --------------- | ----- |
| `EdgeStrokes`      | OS3-style bloom | `BigLight` / `MiddleLight` / `SmallLight` / `BigDark` / `MiddleDark` / `SmallDark`, plus `Default` (aliases `MiddleLight`). All use `EdgePeak.Axial` |
| `GlassEdgeStrokes` | Glass           | Same six names plus `forTheme(isDark)`. All use `EdgePeak.Vertical` |

### Tilt-driven lights

On upstream Compose, `rememberTiltLightState(base, sensitivity)` returns a `State<EdgeLightSource>` whose UV position follows the device rotation sensor.

## GlassDefaults Object

### Constants

| Constant Name      | Type         | Description                                            | Value (Web)                       | Upstream Value                          |
| ------------------ | ------------ | ------------------------------------------------------ | --------------------------------- | --------------------------------------- |
| `CornerRadius`     | `number`     | Default corner radius                                  | `24` (`24px`)                     | `24.dp`                                 |
| `Smoothing`        | `number`     | Default corner smoothing                               | `1`                               | `1f`                                    |
| `SourceDensity`    | `number`     | Source density for pixel-based style and shadow tokens | `3`                               | `3f`                                    |
| `NoiseCoefficient` | `number`     | Blur dithering coefficient                             | `0.0045`                          | `0.0045f`                               |
| `Overspill`        | `number`     | Material overspill before masking                      | `3`                               | `3f`                                    |
| `Style`            | `string`     | Default optical preset                                 | `"CommonMediumRegularLowLight"`   | `GlassStyles.CommonMediumRegularLowLight` |

### Functions

| Function Name          | Return Type | Description                                                    |
| ---------------------- | ----------- | -------------------------------------------------------------- |
| `style(isDark)`        | `string`    | Selects `CommonMediumRegularLowLight` or `CommonMediumRegularDark` |

## Related

- [Blur Effects](./blur.md) — background sampling and the blur effect stack that strokes are usually drawn over.
- [Glass Surfaces](../component/glass/index.md) — glass surfaces and the glass components.
