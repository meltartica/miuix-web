# Icon System

Miuix provides a built-in variable symbol icon system (`miuix-icons-symbol`) exposed through `MiuixIcons` (upstream `MiuixIcons.Symbol`), supporting any continuous weight (`wght`) in `150..700`.

> **Upstream Documentation:** [Icon System](https://compose-miuix-ui.github.io/miuix/guide/icons) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Installation

In `miuix-web`, `MiuixIcons`, `SymbolIcon`, `SymbolWeights`, and `Icon` are all exported directly from `miuix-web`:

```tsx
import { Icon, MiuixIcons, SymbolIcon, SymbolWeights } from "miuix-web";
```

Upstream Compose Multiplatform (`build.gradle.kts`):

```kotlin
commonMain.dependencies {
    implementation("top.yukonga.miuix.kmp:miuix-icons-symbol:<version>")
}
```

## Usage

Import symbols from `MiuixIcons` and render them with `SymbolIcon` or `Icon`:

```tsx
// Render directly with any continuous weight
<SymbolIcon
  symbol={MiuixIcons.Search}
  aria-label="Search"
  weight={SymbolWeights.Medium}
  color="var(--miuix-on-background)"
  size={24}
/>

// Pass into Miuix Icon
<Icon
  symbol={MiuixIcons.Search}
  contentDescription="Search"
  weight={420}
  size={24}
/>
```

## Icon Weights

Symbols support continuous weights from `SymbolWeights.Min` (`150`) to `SymbolWeights.Max` (`700`), with five named presets matching the HyperOS Symbols variable font:

- `SymbolWeights.Light` (`250`)
- `SymbolWeights.Normal` (`305`)
- `SymbolWeights.Regular` (`330`) — default
- `SymbolWeights.Medium` (`430`)
- `SymbolWeights.Demibold` (`500`)

## Available Icons

### Symbol Icons

Variable symbol icons ship in `miuix-icons-symbol` (`MiuixIcons` on Web), are exposed through `MiuixIcons.Symbol` on upstream, and support continuous weights from `150` to `700`. Browse the interactive Icon Explorer on the **Icon** tab of the local demo (`npm run demo:preview` at `http://localhost:4173/`).
