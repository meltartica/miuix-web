# Theme System

Miuix provides a complete theme system that allows you to easily maintain a consistent design style throughout your application. The theme system consists of color schemes and text styles.

> **Upstream Documentation:** [Theme System](https://compose-miuix-ui.github.io/miuix/guide/theme) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Using MiuixTheme

Wrap your content with `MiuixTheme` and choose a `ColorSchemeMode`:

```tsx
function App() {
  // Available modes: "System", "Light", "Dark", "MonetSystem", "MonetLight", "MonetDark"
  return <MiuixTheme mode="System">{/* Content */}</MiuixTheme>;
}
```

`"System"` / `"MonetSystem"` automatically follows the system's dark mode.

### Specific Modes

- **Dynamic Colors (Monet)**

  Use `MiuixTheme` with `"Monet*"` modes to enable dynamic colors.
  - If `keyColor` is provided, colors are generated from this seed color.
  - If `keyColor` is omitted (default on Android), upstream attempts to use the system's wallpaper colors (Android "Material You").
  - Both sources use the same Miuix color roles for surfaces, controls, and text.

  ```tsx
  function AppWithMonet() {
    return (
      <MiuixTheme
        mode="MonetSystem" // or "MonetLight", "MonetDark"
        // keyColor="#3482FF" // Optional: Custom seed color
      >
        {/* Content */}
      </MiuixTheme>
    );
  }
  ```

- **Palette Style and Color Spec**

  You can customize the palette style and color specification used by Monet color generation via `paletteStyle` and `colorSpec`:

  ```tsx
  <MiuixTheme
    mode="MonetSystem"
    keyColor="#3482FF"
    paletteStyle="Vibrant"
    colorSpec="Spec2025"
  >
    {/* Content */}
  </MiuixTheme>
  ```

  > **Tip:**
  > `ThemeColorSpec.Spec2025` is only supported by `TonalSpot`, `Neutral`, `Vibrant`, and `Expressive` palette styles; other styles gracefully fall back to `Spec2021` (`Cmf` style automatically uses the 2026 specification).

- **Manual Dark Mode Control**

  Use `mode="Dark"` / `mode="Light"` on Web (or `isDark = true` on upstream `ThemeController`) to explicitly control the dark state, overriding the system setting.

- **Custom Color Schemes**

  You can provide custom color tokens via CSS custom properties (`--miuix-*`) or pass `lightColors` / `darkColors` on upstream `ThemeController`.

## ThemeController (`MiuixThemeProps`)

On upstream Compose, `ThemeController` manages the current color scheme of the Miuix theme. On Web, `MiuixTheme` accepts these props directly and exposes them via `useMiuixTheme()`.

### ThemeController Properties

| Property Name   | Type                | Description                                                                  | Default Value (Web) | Upstream Value               |
| --------------- | ------------------- | ---------------------------------------------------------------------------- | ------------------- | ---------------------------- |
| colorSchemeMode / mode | `ColorSchemeMode` | The color scheme mode                                                    | `"System"`          | `ColorSchemeMode.System`     |
| lightColors     | -                   | Light color scheme                                                           | Built-in light palette | `lightColorScheme()`      |
| darkColors      | -                   | Dark color scheme                                                            | Built-in dark palette | `darkColorScheme()`        |
| keyColor        | `string`            | Seed color for dynamic color generation. `undefined` uses default key color  | `undefined`         | `null`                       |
| colorSpec       | `ThemeColorSpec`    | Material color specification version                                         | `"Spec2021"`        | `ThemeColorSpec.Spec2021`    |
| paletteStyle    | `ThemePaletteStyle` | Palette style for dynamic color generation                                   | `"TonalSpot"`       | `ThemePaletteStyle.TonalSpot` |
| isDark          | `boolean`           | Override system dark mode. Derived from `mode` / media query on Web          | `undefined`         | `null`                       |

### ColorSchemeMode

| Value         | Description                               |
| ------------- | ----------------------------------------- |
| `System`      | Follows system light/dark setting         |
| `Light`       | Forces light mode                         |
| `Dark`        | Forces dark mode                          |
| `MonetSystem` | Dynamic colors, follows system light/dark |
| `MonetLight`  | Dynamic colors, forces light mode         |
| `MonetDark`   | Dynamic colors, forces dark mode          |

### ThemePaletteStyle

| Value        | Color Spec         | Description                                               |
| ------------ | ------------------ | --------------------------------------------------------- |
| `TonalSpot`  | Spec2021, Spec2025 | Default Material You style with balanced tonal variations |
| `Neutral`    | Spec2021, Spec2025 | Muted, low-chroma palette                                 |
| `Vibrant`    | Spec2021, Spec2025 | High-chroma, vivid palette                                |
| `Expressive` | Spec2021, Spec2025 | Bold and artistic palette with creative color shifts      |
| `Rainbow`    | Spec2021           | Broad spectrum of hues                                    |
| `FruitSalad` | Spec2021           | Playful, multi-hue palette                                |
| `Monochrome` | Spec2021           | Single-hue grayscale palette                              |
| `Fidelity`   | Spec2021           | Closely matches the seed color                            |
| `Content`    | Spec2021           | Derived from content colors for maximum accuracy          |
| `Cmf`        | Spec2026 (Auto)    | Color, Material, Finish (CMF) palette                     |

### ThemeColorSpec

| Value      | Description                                                                    |
| ---------- | ------------------------------------------------------------------------------ |
| `Spec2021` | Original Material Design 3 color specification                                 |
| `Spec2025` | 2025 color specification (supported by TonalSpot, Neutral, Vibrant, Expressive) |

## MiuixTheme Object (`useMiuixTheme()`)

Access the current theme values through `useMiuixTheme()` on Web (or `MiuixTheme` on upstream):

```tsx
const { mode, isDark, keyColor, paletteStyle, colorSpec } = useMiuixTheme();
```

| Property          | Type                | Description                                                        |
| ----------------- | ------------------- | ------------------------------------------------------------------ |
| `colorScheme`     | CSS `--miuix-*` vars | Current color scheme                                               |
| `textStyles`      | CSS / `Text` styles | Current text styles                                                |
| `colorSchemeMode` | `ColorSchemeMode`   | Current color scheme mode                                          |
| `isDynamicColor`  | `boolean`           | Whether the current mode is a Monet dynamic color mode             |

## Customizing the Theme

You can customize the theme in the following ways:

- Select a color scheme mode via `mode`.
- Opt into dynamic colors via `"MonetSystem"` / `"MonetLight"` / `"MonetDark"`.
- Choose a palette style via `paletteStyle` and a color spec via `colorSpec`.
- Override text styles or CSS variables in your root stylesheet.

## Follow System Dark Mode

Following the system's dark mode is built-in. Use `mode="System"`:

```tsx
function MyApp() {
  return (
    <MiuixTheme mode="System">
      {/* Application content */}
    </MiuixTheme>
  );
}
```

### OriginOS Dark Mode Adaptation

OriginOS may apply additional color conversion to Android system apps in dark mode, causing their colors to differ from the selected Miuix theme.

If your Android system app provides both light and dark themes, add the following metadata to `<application>` in `AndroidManifest.xml` to disable this conversion:

```xml
<meta-data
    android:name="android.vivo_nightmode_support"
    android:value="false" />
```

`ColorSchemeMode.System` still follows the system's dark mode.

## Display Cutout Adaptation (`ProvideDisplayCutoutFix`)

Miuix automatically integrates `ProvideDisplayCutoutFix` into `MiuixTheme` on Android.

On certain Android devices (especially tablets in landscape orientation and foldable devices), the OEM system window insets dispatch mechanism may fail to report the display cutout to the View tree (`WindowInsets.displayCutout` evaluates to 0) even when the window extends into the cutout area.

`ProvideDisplayCutoutFix` queries the WindowManager's current window metrics (API 30+) and supplements the View tree's `WindowInsets` so that all Compose components (such as `NavigationRail`, `TopAppBar`, `Scaffold`, and `ListPopup`) properly avoid display cutouts.

For example, on Meizu devices running Flyme in landscape, a floating window may receive a left cutout inset of zero while `WindowManager.currentWindowMetrics` still reports a camera cutout outside the window. To avoid adding extra padding on the left, `ProvideDisplayCutoutFix` uses the cutout from window metrics only when the current window bounds match `WindowManager.maximumWindowMetrics.bounds`. Otherwise, it uses the `DisplayCutout` dispatched to the window to supplement missing insets in split-screen mode.

### Manual Usage

Normally this is handled automatically by `MiuixTheme`. If you have a custom root window or overlay outside of `MiuixTheme` on Android, you can also invoke `ProvideDisplayCutoutFix()` directly.

### Disabling the Fix

On Android, if your application handles display cutouts manually or requires the default system behavior without supplementation, you can disable it via `LocalDisplayCutoutFixEnabled`:

```kotlin
CompositionLocalProvider(LocalDisplayCutoutFixEnabled provides false) {
    MiuixTheme {
        // Content with automatic cutout fix disabled
    }
}
```
