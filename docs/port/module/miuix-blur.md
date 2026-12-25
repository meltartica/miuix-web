# `miuix-blur`

Blur effect library, can be used independently.

> **Upstream Artifact:** `top.yukonga.miuix.kmp:miuix-blur` · **Web Source:** `src/blur/`

## Setup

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

## Upstream Subfolders & File Mapping (`commonMain/kotlin/top/yukonga/miuix/kmp/blur/` + `webMain/`)

| Upstream File / Subfolder | `miuix-web` File | Status |
| --- | --- | --- |
| `Backdrop.kt` | `src/blur/Backdrop.tsx` (`BlurSurface`) | Ported (CSS `backdrop-filter`) |
| `BackdropEffectScope.kt`, `BackdropEffects.kt` | `src/blur/Backdrop.tsx` (`BlurColors`, `BlurBlendMode`, `BlendColorEntry`) | Ported |
| `BlurDefaults.kt` | `src/blur/Backdrop.tsx` | Ported |
| `ProgressiveBlur.kt` | `src/blur/Backdrop.tsx` (`ProgressiveBlur`) | Ported (CSS `mask-image`) |
| `DrawBackdropModifier.kt`, `LayerBackdrop.kt`, `LayerBackdropModifier.kt` | `src/blur/Backdrop.tsx` (`BlurSurface`) | Web equivalent |
| `TextureEffect.kt` | — | Skia/AGSL noise shader (N/A on Web) |
| `internal/` | — | Platform shader internals (N/A on Web) |
| `webMain/` | `src/blur/Backdrop.tsx` | Ported |

## Related Documentation

- [Blur Effects](../advanced/blur.md)
- [`miuix-material`](./miuix-material.md)
- [`miuix-glass`](./miuix-glass.md)
