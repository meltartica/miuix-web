# Getting Started

Supported platforms (upstream): **Android** / **Desktop (JVM)** / **iOS** / **WasmJs** / **Js** / **macOS (Native)** · Web port: **React / TypeScript (`miuix-web`)**

> **Upstream Documentation:** [Getting Started](https://compose-miuix-ui.github.io/miuix/guide/getting-started) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Warning:**
> This library is experimental, and APIs may change in future versions without notice.

## Adding Dependencies

### Web (`miuix-web`)

Install `miuix-web` and import its stylesheet and components in your React application:

```tsx
import "miuix-web/styles.css";
import { MiuixTheme, Scaffold, TopAppBar } from "miuix-web";
```

### Upstream Gradle (Kotlin DSL)

1. Add the following to the root `settings.gradle.kts` file (usually already included):

```kotlin
repositories {
    mavenCentral()
}
```

2. Check the latest version on Maven Central:
   `top.yukonga.miuix.kmp:miuix-ui`

3. Add dependencies to your project's `build.gradle.kts`:

Miuix is composed of several modules that can be used independently (in `miuix-web`, all modules are exported from the single `miuix-web` package):

| Module               | Description                                                      |
| -------------------- | ---------------------------------------------------------------- |
| `miuix-ui`           | Core UI component library                                        |
| `miuix-preference`   | Preference components library, depends on `miuix-ui`             |
| `miuix-icons-symbol` | Built-in variable symbol icon library, can be used independently |
| `miuix-material`     | Render primitives and material definitions                       |
| `miuix-blur`         | Blur effect library, can be used independently                   |
| `miuix-squircle`     | Squircle shapes library, can be used independently               |
| `miuix-glass`        | Glass surfaces and components library                            |
| `miuix-nav`          | Navigation library, can be used independently                    |
| `miuix-window`       | Desktop window & caption bar styling library (Desktop JVM)       |

`miuix-blur` requires `minSdk` 33 on Android; `miuix-glass` targets 24 and falls back to opaque surfaces below API 33.

- For Compose Multiplatform projects:

```kotlin
kotlin {
    sourceSets {
        commonMain.dependencies {
            implementation("top.yukonga.miuix.kmp:miuix-ui:<version>")
            // Optional: Add miuix-preference for preference components
            implementation("top.yukonga.miuix.kmp:miuix-preference:<version>")
            // Optional: Add miuix-icons-symbol for the variable Symbol icon set
            implementation("top.yukonga.miuix.kmp:miuix-icons-symbol:<version>")
            // Optional: Add miuix-material for render primitives and material definitions
            implementation("top.yukonga.miuix.kmp:miuix-material:<version>")
            // Optional: Add miuix-blur for blur effects (requires minSdk 33 on Android)
            implementation("top.yukonga.miuix.kmp:miuix-blur:<version>")
            // Optional: Add miuix-squircle for squircle (smooth rounded corner) shapes
            implementation("top.yukonga.miuix.kmp:miuix-squircle:<version>")
            // Optional: Add miuix-glass for the glass surfaces and components
            implementation("top.yukonga.miuix.kmp:miuix-glass:<version>")
            // Optional: Add miuix-nav for navigation
            implementation("top.yukonga.miuix.kmp:miuix-nav:<version>")
        }
        // Optional: Add miuix-window for desktop window and caption bar styling (Desktop JVM)
        desktopMain.dependencies {
            implementation("top.yukonga.miuix.kmp:miuix-window:<version>")
        }
    }
}
```

- For Android Compose projects:

```kotlin
dependencies {
    implementation("top.yukonga.miuix.kmp:miuix-ui-android:<version>")
    // Optional: Add miuix-preference for preference components
    implementation("top.yukonga.miuix.kmp:miuix-preference-android:<version>")
    // Optional: Add miuix-icons-symbol for the variable Symbol icon set
    implementation("top.yukonga.miuix.kmp:miuix-icons-symbol-android:<version>")
    // Optional: Add miuix-material for render primitives and material definitions
    implementation("top.yukonga.miuix.kmp:miuix-material-android:<version>")
    // Optional: Add miuix-blur for blur effects (requires minSdk 33)
    implementation("top.yukonga.miuix.kmp:miuix-blur-android:<version>")
    // Optional: Add miuix-squircle for squircle (smooth rounded corner) shapes
    implementation("top.yukonga.miuix.kmp:miuix-squircle-android:<version>")
    // Optional: Add miuix-glass for the glass surfaces and components
    implementation("top.yukonga.miuix.kmp:miuix-glass-android:<version>")
    // Optional: Add miuix-nav for navigation
    implementation("top.yukonga.miuix.kmp:miuix-nav-android:<version>")
}
```

- For standalone Kotlin/JVM desktop projects:

```kotlin
dependencies {
    implementation("top.yukonga.miuix.kmp:miuix-ui-desktop:<version>")
    // Optional: Add miuix-preference for preference components
    implementation("top.yukonga.miuix.kmp:miuix-preference-desktop:<version>")
    // Optional: Add miuix-icons-symbol for variable Symbol icons
    implementation("top.yukonga.miuix.kmp:miuix-icons-symbol-desktop:<version>")
    // Optional: Add miuix-material for render primitives and material definitions
    implementation("top.yukonga.miuix.kmp:miuix-material-desktop:<version>")
    // Optional: Add miuix-blur for blur effects
    implementation("top.yukonga.miuix.kmp:miuix-blur-desktop:<version>")
    // Optional: Add miuix-squircle for smooth rounded corner shapes
    implementation("top.yukonga.miuix.kmp:miuix-squircle-desktop:<version>")
    // Optional: Add miuix-glass for glass surfaces and components
    implementation("top.yukonga.miuix.kmp:miuix-glass-desktop:<version>")
    // Optional: Add miuix-nav for navigation
    implementation("top.yukonga.miuix.kmp:miuix-nav-desktop:<version>")
    // Optional: Add window and caption bar styling
    implementation("top.yukonga.miuix.kmp:miuix-window-desktop:<version>")
}
```

### Kotlin Archive publications

From `0.9.5`, each module bundles its iOS, macOS Native, JS, and Wasm JS artifacts into a [Kotlin Archive (`.kar.xz`)](https://kotlinlang.org/docs/whatsnew25.html#new-publication-format-for-kotlin-multiplatform-libraries). Android AARs and Desktop JVM JARs remain separate.

Use unsuffixed coordinates in KMP projects, such as `top.yukonga.miuix.kmp:miuix-ui:<version>`. Gradle selects the target variant. When upgrading, remove any `-iosarm64`, `-iossimulatorarm64`, `-macosarm64`, `-js`, or `-wasm-js` suffixes.

## Basic Usage

### Applying the Miuix Theme

```tsx
function AppTheme({ children }: { children: React.ReactNode }) {
  // Available modes: "System", "Light", "Dark", "MonetSystem", "MonetLight", "MonetDark"
  return <MiuixTheme mode="System">{children}</MiuixTheme>;
}
```

### Using the Miuix Scaffold

```tsx
<Scaffold
  topBar={/* TopBar */}
  bottomBar={/* BottomBar */}
  floatingActionButton={/* FloatingActionButton */}
  floatingToolbar={/* FloatingToolbar */}
>
  {(padding) => (
    <div style={{ paddingTop: padding.top, paddingBottom: padding.bottom }}>
      {/* Content... */}
    </div>
  )}
</Scaffold>
```

> **Warning:**
> On upstream Compose, the `Scaffold` component provides a suitable container for cross-platform popup windows. Components such as `OverlayDialog`, `OverlayDropdownPreference`, `OverlaySpinnerPreference`, and `OverlayListPopup` are all implemented based on this and therefore need to be wrapped by this component.

## API Documentation

- View the upstream [API Documentation](https://compose-miuix-ui.github.io/miuix/dokka/index.html), generated using Dokka, which contains detailed information about all APIs.
