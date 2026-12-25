# `miuix-nav`

Navigation library, can be used independently.

> **Upstream Artifact:** `top.yukonga.miuix.kmp:miuix-nav` · **Web Source:** `src/nav/`

## Setup

```tsx
import { useNavController, NavDisplay, NavTransitions } from "miuix-web";
```

Upstream Gradle (`build.gradle.kts`):

```kotlin
kotlin {
    sourceSets {
        commonMain.dependencies {
            implementation("top.yukonga.miuix.kmp:miuix-nav:<version>")
        }
    }
}
```

## Upstream Subfolders & File Mapping (`commonMain/kotlin/top/yukonga/miuix/kmp/nav/`)

| Upstream Subfolder & Files | `miuix-web` File | Status |
| --- | --- | --- |
| `core/` (`NavController.kt`, `NavDisplay.kt`, `NavBackStack.kt`, `NavEntry.kt`, `NavKey.kt`, `NavDisplayEffects.kt`, `LiveNavTransitionScope.kt`, `LocalNavTransitionScope.kt`, `NavSystemCornerRadius.kt`) | `src/nav/NavController.tsx` (`useNavController`, `rememberNavBackStack`, `NavDisplay`) | Core navigation ported |
| `transition/` (`NavTransition.kt`, `NavTransitions.kt`, `NavMotion.kt`, `NavRole.kt`, `NavDirectionalTransition.kt`, `NavTransitionAnchor.kt`, `NavTransitionScope.kt`, `NavTransitionSource.kt`, `internal/`) | `src/nav/NavController.tsx` (`NavTransitions`: `MiuixDefault`, `Modal`, `Expansion`, `None`) | Transition presets ported |
| `gesture/` (`PredictiveBackHandler.kt`, `NavPredictiveBackDriver.kt`, `NavSwipeDismiss.kt`, `NavSwipeArbitrator.kt`, `NavReentryInput.kt`, `WindowNavigationEventBridge.kt`) | — | Android/predictive-back gestures (N/A on Web) |
| `runtime/` (`NavDriver.kt`, `NavPresentation.kt`, `NavReconciler.kt`, `NavChange.kt`, `NavSettleEasing.kt`) | Handled by React state & `folmeSpring` in `NavController.tsx` | Web equivalent |
| `state/` (`NavEntryLifecycle.kt`, `NavEntryViewModel.kt`, `NavSaveableStateHolder.kt`) | Handled by React component state | Web equivalent |

## Related Documentation

- [Navigation Support](../advanced/miuix-nav.md)
