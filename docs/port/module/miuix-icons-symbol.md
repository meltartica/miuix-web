# `miuix-icons-symbol`

Built-in variable symbol icon library, can be used independently.

> **Upstream Artifact:** `top.yukonga.miuix.kmp:miuix-icons-symbol` · **Web Source:** `src/icons/`

## Setup

```tsx
import { Icon, MiuixIcons } from "miuix-web";
```

Upstream Gradle (`build.gradle.kts`):

```kotlin
kotlin {
    sourceSets {
        commonMain.dependencies {
            implementation("top.yukonga.miuix.kmp:miuix-icons-symbol:<version>")
        }
    }
}
```

## Upstream Subfolders & File Mapping (`commonMain/kotlin/top/yukonga/miuix/kmp/`)

### `icon/symbol/` — 920 / 920 Icons (100%)
| Upstream Subfolder | `miuix-web` File | Status |
| --- | --- | --- |
| `icon/symbol/` (regular & heavy symbol definitions) | `src/icons/symbols.ts` (all 920 symbols) | Ported |

### `symbol/` — 100%
| Upstream File | `miuix-web` File | Status |
| --- | --- | --- |
| `Symbol.kt` | `src/icons/symbolDecoder.ts` (`SymbolWeights`, `SymbolCategory`) | Ported |
| `VariableSymbol.kt` | `src/icons/symbolDecoder.ts` (`VariableSymbol`, `symbolToSvgData`) | Ported |
| `VariableSymbolPainter.kt` | `src/icons/SymbolIcon.tsx` (`SymbolIcon`) | Ported |
| `symbol/internal/` | `src/icons/symbolDecoder.ts` (Base91 + `gvar` SVG decoder) | Ported |

## Related Documentation

- [Icon System](../advanced/icons.md)
- [Icon Component](../component/basic/Icon.md)
