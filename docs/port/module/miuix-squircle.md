# `miuix-squircle`

Squircle shapes library, can be used independently.

> **Upstream Artifact:** `top.yukonga.miuix.kmp:miuix-squircle` · **Web Source:** `src/squircle/`

## Setup

```tsx
import {
  SquircleSurface,
  SquircleProvider,
  SquircleDefaults,
  useSquircleEnabled,
  isSquircleEnabled,
  addSquircleRect,
  createSquircleSvgPath,
} from "miuix-web";
```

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

## Upstream Subfolders & File Mapping (`commonMain/kotlin/top/yukonga/miuix/kmp/squircle/`)

| Upstream File | `miuix-web` File | Status |
| --- | --- | --- |
| `LocalSquircleEnabled.kt` | `src/squircle/SquircleSurface.tsx` (`SquircleProvider`, `useSquircleEnabled`, `isSquircleEnabled`) | Ported |
| `SquircleBackground.kt` | `src/squircle/SquircleSurface.tsx` (`SquircleSurface`) | Ported |
| `SquircleBorder.kt` | `src/squircle/SquircleSurface.tsx` (`SquircleSurface`) | Ported |
| `SquirclePath.kt` | `src/squircle/SquircleSurface.tsx` (`SquircleDefaults`, `addSquircleRect`, `createSquircleSvgPath`) | Ported |

## Related Documentation

- [Squircle Shapes](../advanced/squircle.md)
