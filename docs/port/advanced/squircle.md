# Squircle Shapes

`miuix-squircle` provides smooth-corner fills, clips, borders, and paths. Compared with `RoundedCornerShape`, it gives straight edges a gentler transition into the corners.

> **Upstream Documentation:** [Squircle Shapes](https://compose-miuix-ui.github.io/miuix/guide/squircle) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Setup

In `miuix-web`, `SquircleSurface`, `SquircleProvider`, `SquircleDefaults`, `useSquircleEnabled`, `isSquircleEnabled`, `createSquircleSvgPath`, and `addSquircleRect` are exported directly from `miuix-web`.

Upstream Gradle (`build.gradle.kts`):

```kotlin
kotlin {
    sourceSets {
        commonMain.dependencies {
            implementation("top.yukonga.miuix.kmp:miuix-squircle:<version>")
        }
    }
}
```

## Platform Support

On upstream, the modifiers render smooth corners on Android API 33+, Desktop (JVM), iOS, macOS, and Web (WasmJs/Js); on older Android versions, they use standard rounded corners. On `miuix-web`, `SquircleSurface` uses CSS `corner-shape: superellipse(...)` when supported, and `createSquircleSvgPath` / `addSquircleRect` generates an SVG superellipse path everywhere.

## Components & Modifiers

### `SquircleSurface` (`squircleSurface` / `squircleBackground` / `squircleClip` / `squircleBorder`)

```tsx
<SquircleSurface
  cornerRadius={16}
  color="var(--miuix-primary-variant)"
  borderWidth={1}
  borderColor="var(--miuix-outline)"
>
  {/* Content */}
</SquircleSurface>
```

On upstream Compose, `squircleBackground` draws a fill without clipping, `squircleSurface` draws fill + clip, `squircleClip` clips only, and `squircleBorder` draws an inner border.

## Per-corner & Absolute Radii

On upstream Compose, `squircleBackground`, `squircleSurface`, and `squircleClip` accept separate `topStart` / `topEnd` / `bottomEnd` / `bottomStart` radii (or `absolute*` variants for fixed left/right corners).

## Customizing the Curve

`extension` sets how far the curve can extend along straight edges. Use `1.0` for circular arcs or the default `1.1` for smooth transitions, including where a capsule meets its straight sides.

## Path API (`createSquircleSvgPath` / `addSquircleRect`)

Use `createSquircleSvgPath` (aliased as `addSquircleRect`) to generate the same outline for custom SVG drawing or clipping:

```tsx
const path = createSquircleSvgPath(width, height, 20);
```

## Global Toggle (`SquircleProvider` / `LocalSquircleEnabled`)

`useSquircleEnabled()` (`isSquircleEnabled()`) defaults to `true`. Wrap a subtree with `<SquircleProvider enabled={false}>` to use standard rounded corners:

```tsx
<SquircleProvider enabled={userPrefersSquircle}>
  <AppContent />
</SquircleProvider>
```

## API Reference

### `SquircleSurface` Properties

| Parameter      | Type            | Description                           | Default Value (Web)              | Upstream Value               |
| -------------- | --------------- | ------------------------------------- | -------------------------------- | ---------------------------- |
| `cornerRadius` | `number`        | Uniform corner radius                 | `16`                             | `-`                          |
| `smoothing`    | `number`        | Superellipse smoothing factor         | `0.6`                            | `-`                          |
| `extension`    | `number`        | Maximum corner span multiplier `[1.0, 2.0]` | `SquircleDefaults.Extension` (`1.1`) | `SquircleDefaults.Extension` (`1.1f`) |
| `color`        | `string`        | Fill color                            | `"var(--miuix-surface-container)"` | `-`                        |
| `borderColor`  | `string`        | Stroke color                          | `"var(--miuix-outline)"`         | `-`                          |
| `borderWidth`  | `number`        | Stroke width in px                    | `0`                              | `0`                          |
| `className`    | `string`        | Additional CSS classes                | `undefined`                      | `Modifier`                   |
| `style`        | `CSSProperties` | Inline styles                         | `undefined`                      | `Modifier`                   |

### `SquircleDefaults`

| Constant       | Type     | Description                  | Value |
| -------------- | -------- | ---------------------------- | ----- |
| `Extension`    | `number` | Default `extension`          | `1.1` |
| `ExtensionMin` | `number` | Lower bound for `Extension`  | `1.0` |
| `ExtensionMax` | `number` | Upper bound for `Extension`  | `2.0` |
