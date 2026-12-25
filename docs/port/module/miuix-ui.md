# `miuix-ui`

Core UI component library.

> **Upstream Artifact:** `top.yukonga.miuix.kmp:miuix-ui` · **Web Source:** `src/anim/`, `src/basic/`, `src/color/`, `src/theme/`, `src/utils/`

## Setup

```tsx
import "miuix-web/styles.css";
import { MiuixTheme, Scaffold, TopAppBar, Card, Button } from "miuix-web";
```

Upstream Gradle (`build.gradle.kts`):

```kotlin
kotlin {
    sourceSets {
        commonMain.dependencies {
            implementation("top.yukonga.miuix.kmp:miuix-ui:<version>")
        }
    }
}
```

## Upstream Subfolders & File Mapping (`commonMain/kotlin/top/yukonga/miuix/kmp/`)

### `anim/` — 4 / 4 (100%)
| Upstream File | `miuix-web` File | Status |
| --- | --- | --- |
| `AccelerateEasing.kt` | `src/anim/MiuixEasing.ts` (`AccelerateEasing`) | Ported |
| `DecelerateEasing.kt` | `src/anim/MiuixEasing.ts` (`DecelerateEasing`) | Ported |
| `MiuixEasing.kt` | `src/anim/MiuixEasing.ts` (`folmeSpring`), `src/anim/folmeSpring.ts` | Ported |
| `SinOutEasing.kt` | `src/anim/MiuixEasing.ts` (`SinOutEasing`) | Ported |

### `basic/` — 40 / 40 Components (100%)
| Upstream File | `miuix-web` File | Status |
| --- | --- | --- |
| `Badge.kt` | `src/basic/Badge.tsx` | Ported |
| `BreadcrumbBar.kt` | `src/basic/BreadcrumbBar.tsx` | Ported |
| `Button.kt` | `src/basic/Button.tsx` | Ported |
| `Card.kt` | `src/basic/Card.tsx` | Ported |
| `Checkbox.kt` | `src/basic/Checkbox.tsx` | Ported |
| `ColorPalette.kt` | `src/basic/ColorPicker.tsx` (`ColorPalette`) | Ported |
| `ColorPicker.kt` | `src/basic/ColorPicker.tsx` | Ported |
| `Component.kt` | `src/basic/BasicComponent.tsx` | Ported |
| `Divider.kt` | `src/basic/Divider.tsx` | Ported |
| `Dropdown.kt` | `src/preference/DropdownPreference.tsx` / `DropdownMenu.tsx` | Ported |
| `FloatingActionButton.kt` | `src/basic/FloatingActionButton.tsx` | Ported |
| `FloatingToolbar.kt` | `src/basic/FloatingToolbar.tsx` | Ported |
| `Icon.kt` | `src/basic/Icon.tsx` | Ported |
| `IconButton.kt` | `src/basic/IconButton.tsx` | Ported |
| `ListPopup.kt` | `src/basic/ListPopup.tsx` | Ported |
| `NavigationBar.kt` | `src/basic/NavigationBar.tsx` | Ported |
| `NavigationRail.kt` | `src/basic/NavigationRail.tsx` | Ported |
| `NumberPicker.kt` | `src/basic/NumberPicker.tsx` | Ported |
| `ProgressIndicator.kt` | `src/basic/ProgressIndicator.tsx` | Ported |
| `PullToRefresh.kt` | `src/basic/PullToRefresh.tsx` | Ported |
| `RadioButton.kt` | `src/basic/RadioButton.tsx` | Ported |
| `Scaffold.kt` | `src/basic/Scaffold.tsx` | Ported |
| `ScrollBar.kt` | `src/basic/ScrollBar.tsx` | Ported |
| `SearchBar.kt`, `SearchClearButton.kt` | `src/basic/SearchBar.tsx` | Ported |
| `Slider.kt` | `src/basic/Slider.tsx` | Ported |
| `SmallTitle.kt` | `src/basic/SmallTitle.tsx` | Ported |
| `Snackbar.kt` | `src/basic/Snackbar.tsx` | Ported |
| `Surface.kt` | `src/basic/Surface.tsx` | Ported |
| `Switch.kt` | `src/basic/Switch.tsx` | Ported |
| `TabRow.kt` | `src/basic/TabRow.tsx` | Ported |
| `Text.kt` | `src/basic/Text.tsx` | Ported |
| `TextField.kt` | `src/basic/TextField.tsx` | Ported |
| `Tooltip.kt` | `src/basic/Tooltip.tsx` | Ported |
| `TopAppBar.kt` | `src/basic/TopAppBar.tsx` | Ported |

### `color/` (`api/`, `core/`, `space/`) — 6 / 6 (100%)
| Upstream File | `miuix-web` File | Status |
| --- | --- | --- |
| `color/api/Extensions.kt` | `src/color/api/Extensions.ts` (`toOkLab`, `toHsv`, `toOkLch`) | Ported |
| `color/core/Transforms.kt` | `src/color/core/Transforms.ts` | Ported |
| `color/space/Hsv.kt` | `src/color/space/Hsv.ts` | Ported |
| `color/space/OkHsv.kt` | `src/color/space/OkHsv.ts` | Ported |
| `color/space/OkLab.kt` | `src/color/space/OkLab.ts` | Ported |
| `color/space/OkLch.kt` | `src/color/space/OkLch.ts` | Ported |

### `theme/` — 100%
| Upstream File | `miuix-web` File | Status |
| --- | --- | --- |
| `Colors.kt`, `DynamicColors.kt`, `MonetMapping.kt` | `src/theme/Colors.ts`, `src/theme/MiuixTheme.tsx` | Ported |
| `TextStyles.kt` | `src/theme/TextStyles.ts` | Ported |
| `MiuixTheme.kt`, `ThemeController.kt`, `ContentColor.kt` | `src/theme/MiuixTheme.tsx` | Ported |
| `DismissState.kt` | `src/utils/dismissState.ts` | Ported |
| `ProvideDisplayCutoutFix.kt` | — | Android/Compose-only (N/A on Web) |

### `overlay/` & `window/` (Popups, Sheets, Dialogs) — 100%
| Upstream File | `miuix-web` File | Status |
| --- | --- | --- |
| `overlay/OverlayBottomSheet.kt`, `window/WindowBottomSheet.kt` | `src/basic/BottomSheet.tsx` | Ported |
| `overlay/OverlayDialog.kt`, `window/WindowDialog.kt` | `src/basic/Dialog.tsx` | Ported |
| `overlay/OverlayListPopup.kt`, `overlay/OverlayCascadingListPopup.kt`, `window/WindowListPopup.kt`, `window/WindowCascadingListPopup.kt` | `src/basic/ListPopup.tsx` | Ported |
| `window/WindowComponentHost.kt` | React Portal (`createPortal`) | Web equivalent |

### `utils/`, `interfaces/`, `layout/`, `internal/`
| Upstream Subfolder | `miuix-web` Mapping | Status |
| --- | --- | --- |
| `utils/` (`Pressable.kt`, `PressFeedback.kt`, `PagerGestureUtils.kt`, `Overscroll.kt`, `MiuixIndication.kt`, etc.) | `src/utils/pressable.ts`, `src/utils/platform.ts`, `src/utils/cn.ts` | Web-relevant APIs ported |
| `interfaces/` (`HoldDownInteraction.kt`, `ExperimentalScrollBarApi.kt`) | Handled via React state & `ScrollBar.tsx` | Web equivalent |
| `layout/` (`BottomSheetContentLayout.kt`, `DialogContentLayout.kt`, `ListPopupLayout.kt`, etc.) | Integrated in `BottomSheet.tsx`, `Dialog.tsx`, `ListPopup.tsx` | Ported |
| `internal/` | Internal Compose helpers | N/A |

## Related Documentation

- [Basic Components Overview](../component/basic/index.md)
- [Theme System](../advanced/theme.md)
- [Color System](../advanced/colors.md)
- [Text Styles](../advanced/textstyles.md)
- [Utility Functions](../advanced/utils.md)
