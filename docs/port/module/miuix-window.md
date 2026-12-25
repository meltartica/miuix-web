# `miuix-window`

Desktop window & caption bar styling library (Desktop JVM).

> **Upstream Artifact:** `top.yukonga.miuix.kmp:miuix-window` · **Web Source:** `src/window/`

## Setup

```tsx
import { DesktopWindow, WindowCaptionBar } from "miuix-web";
```

Upstream Gradle (`build.gradle.kts`):

```kotlin
kotlin {
    sourceSets {
        desktopMain.dependencies {
            implementation("top.yukonga.miuix.kmp:miuix-window:<version>")
        }
    }
}
```

## Upstream Subfolders & File Mapping (`desktopMain/kotlin/top/yukonga/miuix/kmp/window/`)

| Upstream File / Subfolder | `miuix-web` File | Status |
| --- | --- | --- |
| `MiuixWindow.kt`, `MiuixDialogWindow.kt` | `src/window/WindowChrome.tsx` (`DesktopWindow`) | Ported (Web/PWA/Electron) |
| `MiuixCaptionBar.kt` | `src/window/WindowChrome.tsx` (`WindowCaptionBar`) | Ported (Windows & macOS styles) |
| `MiuixWindowProperties.kt`, `MiuixWindowBackgroundType.kt`, `MiuixWindowInfo.kt` | Integrated in `DesktopWindowProps` / `WindowCaptionBarProps` | Web-relevant props ported |
| `WindowDraggableArea.kt`, `WindowResizeEdge.kt` | CSS `-webkit-app-region: drag` / Electron-compatible | Web/Electron equivalent |
| `basic/`, `internal/`, `platform/` (AWT / Win32 / macOS AppKit native hooks) | — | Desktop JVM-only (N/A on Web) |

## Related Documentation

- [Window & Title Bar](../advanced/miuix-window.md)
