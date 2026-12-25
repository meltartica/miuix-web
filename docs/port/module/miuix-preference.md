# `miuix-preference`

Preference components library, depends on `miuix-ui`.

> **Upstream Artifact:** `top.yukonga.miuix.kmp:miuix-preference` · **Web Source:** `src/preference/`

## Setup

```tsx
import {
  ArrowPreference,
  SwitchPreference,
  CheckboxPreference,
  RadioButtonPreference,
  SliderPreference,
  OverlayDropdownPreference,
} from "miuix-web";
```

Upstream Gradle (`build.gradle.kts`):

```kotlin
kotlin {
    sourceSets {
        commonMain.dependencies {
            implementation("top.yukonga.miuix.kmp:miuix-preference:<version>")
        }
    }
}
```

## Upstream Subfolders & File Mapping (`commonMain/kotlin/top/yukonga/miuix/kmp/`)

### `preference/` — 11 / 11 Components (100%)
| Upstream File | `miuix-web` File | Status |
| --- | --- | --- |
| `ArrowPreference.kt` | `src/preference/ArrowPreference.tsx` | Ported |
| `CheckboxPreference.kt` | `src/preference/CheckboxPreference.tsx` | Ported |
| `OverlayDropdownPreference.kt` | `src/preference/DropdownPreference.tsx` | Ported |
| `WindowDropdownPreference.kt` | `src/preference/DropdownPreference.tsx` | Ported |
| `OverlaySpinnerPreference.kt` | `src/preference/SpinnerPreference.tsx` | Ported |
| `WindowSpinnerPreference.kt` | `src/preference/SpinnerPreference.tsx` | Ported |
| `RadioButtonPreference.kt` | `src/preference/RadioButtonPreference.tsx` | Ported |
| `SliderPreference.kt` (`SliderPreference`, `RangeSliderPreference`) | `src/preference/SliderPreference.tsx`, `src/preference/RangeSliderPreference.tsx` | Ported |
| `SwitchPreference.kt` | `src/preference/SwitchPreference.tsx` | Ported |
| `preference/internal/` | Integrated in `src/preference/` | Ported |

### `menu/` — 6 / 6 Components (100%)
| Upstream File | `miuix-web` File | Status |
| --- | --- | --- |
| `OverlayDropdownMenu.kt` | `src/preference/DropdownMenu.tsx` | Ported |
| `WindowDropdownMenu.kt` | `src/preference/DropdownMenu.tsx` | Ported |
| `OverlayIconDropdownMenu.kt` | `src/preference/DropdownMenu.tsx` | Ported |
| `WindowIconDropdownMenu.kt` | `src/preference/DropdownMenu.tsx` | Ported |
| `OverlayIconCascadingDropdownMenu.kt` | `src/preference/DropdownMenu.tsx` | Ported |
| `WindowIconCascadingDropdownMenu.kt` | `src/preference/DropdownMenu.tsx` | Ported |

### `popup/` — 100%
| Upstream File | `miuix-web` File | Status |
| --- | --- | --- |
| `DropdownEntriesContent.kt` | `src/preference/DropdownPreference.tsx` / `DropdownMenu.tsx` | Ported |
| `OverlayDropdownPopup.kt`, `WindowDropdownPopup.kt` | `src/preference/DropdownPreference.tsx` / `DropdownMenu.tsx` | Ported |

## Related Documentation

- [Extended Components Overview](../component/extended/index.md)
- [`miuix-ui`](./miuix-ui.md)
