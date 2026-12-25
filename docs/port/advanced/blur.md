# Blur Effects

`miuix-blur` is a standalone blur effect library for Compose Multiplatform. It provides backdrop blur, color blending, and texture effects via Modifier extensions. The library supports Android, Desktop (JVM), iOS, macOS, and Web (WasmJs/Js).

> **Upstream Documentation:** [Blur Effects](https://compose-miuix-ui.github.io/miuix/guide/blur) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Warning:**
> On Android, `miuix-blur` requires `minSdk` 33 (Android 13) or higher. Blur, blend and noise effects rely on `RuntimeShader`, which is available from API 33.

## Setup

In `miuix-web`, `BlurSurface` and `ProgressiveBlur` (along with `BlurColors`, `BlurBlendMode`, `BlendColorEntry`) are exported directly from `miuix-web`:

```tsx
import { BlurSurface, ProgressiveBlur } from "miuix-web";
```

Upstream Gradle (`build.gradle.kts`):

```kotlin
kotlin {
    sourceSets {
        commonMain.dependencies {
            implementation("top.yukonga.miuix.kmp:miuix-blur:<version>")
        }
    }
}
```

For Android-only projects:

```kotlin
dependencies {
    implementation("top.yukonga.miuix.kmp:miuix-blur-android:<version>")
}
```

## Runtime capability checks

Use `isRenderEffectSupported()` and `isRuntimeShaderSupported()` to inspect runtime effect support. On Android they map to `Build.VERSION.SDK_INT` comparisons; on Skiko-based targets and Web they return `true` in browser environments:

```tsx
import { isRenderEffectSupported, isRuntimeShaderSupported } from "miuix-web";

const renderEffectSupported = isRenderEffectSupported();
const blurSupported = isRuntimeShaderSupported();
```

## Basic Usage

On Web, wrap blurred surfaces with `BlurSurface` or overlay progressive edge blur with `ProgressiveBlur`:

```tsx
<BlurSurface blurRadius={24} saturation={180} cornerRadius={16} className="p-4">
  <Text>Blurred Card</Text>
</BlurSurface>

<ProgressiveBlur direction="top" blurRadius={20} height={80} />
```

On upstream Compose, capture the background with `layerBackdrop()` and sample it with `textureBlur()` on a sibling.

> **Tip — Background Color:**
> On upstream Compose, only the content inside the capture goes into the layer. Use `rememberLayerBackdrop(backgroundColor = MiuixTheme.colorScheme.surface)` to fill transparent areas before recording the content.

Miuix skips sampling an ancestor capture or a layer currently being recorded.

## Color Configuration

Use `BlurColors` (`blendColors`, `brightness`, `contrast`, `saturation`) to apply color adjustments and blend layers on top of the blur.
