# `miuix-material`

Render primitives and material definitions.

> **Upstream Artifact:** `top.yukonga.miuix.kmp:miuix-material` · **Web Source:** `src/material/`

## Setup

```tsx
import { GlassMaterials, GlassDefaults, GlassShadows, EdgeStrokeBox } from "miuix-web";
```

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

## Upstream Subfolders & File Mapping (`commonMain/kotlin/top/yukonga/miuix/kmp/material/`)

| Upstream File / Subfolder | `miuix-web` File | Status |
| --- | --- | --- |
| `EdgeStroke.kt`, `EdgeStrokeDrawing.kt`, `EdgeStrokeModifier.kt` | `src/material/EdgeStroke.tsx` (`EdgeStrokeBox`) | Ported |
| `GlassDefaults.kt` | `src/material/GlassMaterials.ts` (`GlassDefaults`) | Ported |
| `GlassMaterial.kt`, `GlassMaterials.kt` | `src/material/GlassMaterials.ts` (`GlassMaterials`, `GlassMaterialSpec`) | Ported |
| `GlassShadow.kt` | `src/material/GlassShadow.ts` (`GlassShadow`, `GlassShadows`) | Ported |
| `GlassStyle.kt`, `GlassStyles.kt` | `src/material/GlassStyle.ts` (`GlassStyle`, `GlassBlend`, `GlassInner`, `GlassEdge`, `GlassReflect`, `GlassLight`, `GlassRefract`, `GlassBackground`, `GlassBlur`) | Ported |
| `GlassShape.kt` | `src/squircle/SquircleSurface.tsx` (`SquircleSurface`) | Web equivalent |
| `GlassOverlays.kt` | `src/glass/GlassSurface.tsx` | Web equivalent |
| `RenderEffect.kt`, `RuntimeShader.kt`, `RuntimeShaderCache.kt`, `TiltLight.kt` | `src/material/GlassMaterials.ts` (`isRenderEffectSupported`, `isRuntimeShaderSupported`) | Shader/sensor hooks N/A on Web |
| `agsl/` | — | Android AGSL shaders (N/A on Web) |
| `sensor/` | — | Device tilt sensors (N/A on Web) |
| `internal/` | — | Skiko/Android internal helpers (N/A on Web) |

## Related Documentation

- [Material](../advanced/material.md)
- [`miuix-blur`](./miuix-blur.md)
- [`miuix-glass`](./miuix-glass.md)
