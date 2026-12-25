# Window & Title Bar

`miuix-window` is a desktop-only window styling and custom caption bar module for Compose Multiplatform on **Windows 10/11**, **macOS**, and **Linux (X11 & Wayland)**.

It provides native desktop integrations, including Windows 11 Snap Layouts, DWM Mica / Acrylic materials, macOS traffic light alignment and Vibrancy, Linux client-side decorations (CSD), and multi-touch touchscreen input.

> **Upstream Documentation:** [Window & Title Bar](https://compose-miuix-ui.github.io/miuix/guide/miuix-window) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Setup

In `miuix-web`, `DesktopWindow` and `WindowCaptionBar` provide the web desktop-window frame and caption bar simulation:

```tsx
import { DesktopWindow, WindowCaptionBar } from "miuix-web";
```

Upstream Gradle (`desktopMain` in `build.gradle.kts`):

```kotlin
kotlin {
    sourceSets {
        desktopMain.dependencies {
            implementation("top.yukonga.miuix.kmp:miuix-window:<version>")
        }
    }
}
```

### Linux JVM Options

On Linux, loading system cursor themes (e.g. Breeze, Adwaita) and managing XInput2 touch focus require access to AWT internal packages. Add the following module opens to your `application` configuration:

```kotlin
compose.desktop {
    application {
        mainClass = "MainKt"
        if (System.getProperty("os.name").startsWith("Linux")) {
            jvmArgs += listOf(
                "--add-opens=java.desktop/sun.awt=ALL-UNNAMED",
                "--add-opens=java.desktop/sun.awt.X11=ALL-UNNAMED",
                "--add-opens=java.desktop/java.awt=ALL-UNNAMED",
            )
        }
    }
}
```

## Basic Usage

On Web, wrap content with `DesktopWindow` and `WindowCaptionBar`:

```tsx
<DesktopWindow title="Miuix Desktop">
  <WindowCaptionBar title="Miuix Desktop" />
  <div className="flex-1 p-4">{/* Content */}</div>
</DesktopWindow>
```

On upstream Desktop Compose, replace Compose `Window` with `MiuixWindow` and use `MiuixCaptionBar` with `WindowDraggableArea`. `MiuixWindowProperties.default(...)` configures `captionButtonIsDarkTheme`, `backgroundIsDarkTheme`, and `backgroundType` (`MiuixWindowBackgroundType.Vibrancy`, `MiuixWindowBackgroundType.Mica`, or `MiuixWindowBackgroundType.None`).
