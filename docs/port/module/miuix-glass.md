# `miuix-glass`

Glass surfaces and components library.

> **Upstream Artifact:** `top.yukonga.miuix.kmp:miuix-glass` · **Web Source:** `src/glass/`

## Setup

```tsx
import {
  GlassSurface,
  GlassCard,
  GlassTopAppBar,
  GlassNavigationBar,
  GlassIconButton,
} from "miuix-web";
```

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

## Upstream Subfolders & File Mapping (`commonMain/kotlin/top/yukonga/miuix/kmp/glass/`)

### Components — 17 / 17 (100%)
| Upstream File | `miuix-web` File | Status |
| --- | --- | --- |
| `GlassBottomSheet.kt`, `GlassBottomSheetSurface.kt` | `src/glass/GlassBottomSheet.tsx` | Ported |
| `GlassCard.kt` | `src/glass/GlassCard.tsx` | Ported |
| `GlassDialog.kt`, `GlassDialogButton.kt`, `GlassDialogSurface.kt` | `src/glass/GlassDialog.tsx` | Ported |
| `GlassDropdownPopup.kt`, `GlassDropdownEntries.kt` | `src/glass/GlassDropdownPopup.tsx` | Ported |
| `GlassDropdownPreference.kt` | `src/glass/GlassDropdownPreference.tsx` | Ported |
| `GlassFloatingActionButton.kt` | `src/glass/GlassFloatingActionButton.tsx` | Ported |
| `GlassFloatingToolbar.kt` | `src/glass/GlassFloatingToolbar.tsx` | Ported |
| `GlassIconButton.kt` | `src/glass/GlassIconButton.tsx` | Ported |
| `GlassNavigationBar.kt`, `GlassNavigationBarLayout.kt`, `GlassNavigationIndicator.kt` | `src/glass/GlassNavigationBar.tsx` | Ported |
| `GlassNavigationRail.kt`, `NavigationRailInteraction.kt` | `src/glass/GlassNavigationRail.tsx` | Ported |
| `GlassPopup.kt`, `GlassPopupSurface.kt`, `GlassPopupColumn.kt`, `GlassPopupBackProgress.kt` | `src/glass/GlassPopup.tsx` | Ported |
| `GlassSearchOverlay.kt` | `src/glass/GlassSearchOverlay.tsx` | Ported |
| `GlassSecondaryPopup.kt` | `src/glass/GlassPopup.tsx` (`GlassSecondaryPopup`) | Ported |
| `GlassTabRow.kt` | `src/glass/GlassTabRow.tsx` | Ported |
| `GlassTextField.kt` | `src/glass/GlassTextField.tsx` | Ported |
| `GlassTopAppBar.kt` | `src/glass/GlassTopAppBar.tsx` | Ported |
| `GlassTransformPopup.kt` | `src/glass/GlassPopup.tsx` (`GlassTransformPopup`) | Ported |

### Primitives & Supporting Files
| Upstream File / Subfolder | `miuix-web` File | Status |
| --- | --- | --- |
| `Glass.kt`, `GlassSurface.kt` | `src/glass/GlassSurface.tsx` (`GlassSurface`) | Ported |
| `GlassPanel.kt` | `src/glass/GlassButton.tsx` (`GlassButton`) / `GlassSurface.tsx` | Ported |
| `GlassMotion.kt`, `GlassPress.kt`, `NavigationDragTarget.kt`, `GlassIconDropdownMenu.kt` | Integrated in `src/glass/` | Ported |
| `glass/internal/` | Integrated in `src/glass/` | Web equivalent |

## Related Documentation

- [Glass Components Overview](../component/glass/index.md)
- [Glass Surfaces](../advanced/glass.md)
- [`miuix-blur`](./miuix-blur.md)
- [`miuix-material`](./miuix-material.md)
