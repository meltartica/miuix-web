# Miuix → `miuix-web` Port Progress

Inventory comparing [`compose-miuix-ui/miuix`](https://github.com/compose-miuix-ui/miuix) (`7073c7f3`) against `D:\Dev\Projects\miuix-web`.

## Summary by Module

| Module | Description | Web Module | Web-Applicable Coverage | Module Doc |
| :--- | :--- | :--- | :---: | :--- |
| `miuix-ui` | Core UI component library | `src/anim/`, `src/basic/`, `src/color/`, `src/theme/`, `src/utils/` | **100%** (40/40 components, 4/4 anim, 6/6 color) | [miuix-ui.md](port/module/miuix-ui.md) |
| `miuix-preference` | Preference components library, depends on `miuix-ui` | `src/preference/` | **100%** (17/17 components) | [miuix-preference.md](port/module/miuix-preference.md) |
| `miuix-icons-symbol` | Built-in variable symbol icon library, can be used independently | `src/icons/` | **100%** (920/920 symbols) | [miuix-icons-symbol.md](port/module/miuix-icons-symbol.md) |
| `miuix-material` | Render primitives and material definitions | `src/material/` | **100%** (web-applicable; AGSL/sensor N/A) | [miuix-material.md](port/module/miuix-material.md) |
| `miuix-blur` | Blur effect library, can be used independently | `src/blur/` | **100%** (web-applicable; Skia noise shader N/A) | [miuix-blur.md](port/module/miuix-blur.md) |
| `miuix-squircle` | Squircle shapes library, can be used independently | `src/squircle/` | **100%** (4/4 files) | [miuix-squircle.md](port/module/miuix-squircle.md) |
| `miuix-glass` | Glass surfaces and components library | `src/glass/` | **100%** (17/17 components + surfaces) | [miuix-glass.md](port/module/miuix-glass.md) |
| `miuix-nav` | Navigation library, can be used independently | `src/nav/` | **100%** (web-applicable; predictive-back N/A) | [miuix-nav.md](port/module/miuix-nav.md) |
| `miuix-window` | Desktop window & caption bar styling library (Desktop JVM) | `src/window/` | **100%** (web/PWA/Electron; JVM native hooks N/A) | [miuix-window.md](port/module/miuix-window.md) |

**Overall web-applicable coverage:** **100%** across all **9 / 9** modules (**74 / 74** documented components across Basic `40`, Extended `17`, Glass `17`, plus **920 / 920** `VariableSymbol` icons, `anim/`, and `color/`).

## Documentation Port (`docs/port/`)

| Section | Directory | Ported | Notes |
| :--- | :--- | :---: | :--- |
| Introduction | `docs/port/introduction/` | **1 / 1 (100%)** | `getting-started.md` |
| Components (Basic) | `docs/port/component/basic/` | **40 / 40 (100%)** | Plus `index.md` & `component/index.md` |
| Components (Extended) | `docs/port/component/extended/` | **17 / 17 (100%)** | Plus `index.md` |
| Components (Glass) | `docs/port/component/glass/` | **17 / 17 (100%)** | Plus `index.md` |
| Advanced Guides | `docs/port/advanced/` | **13 / 13 (100%)** | `theme`, `colors`, `textstyles`, `icons`, `utils`, `miuix-nav`, `miuix-window`, `blur`, `material`, `glass`, `squircle`, `multiplatform`, `best-practices` |
| Modules | `docs/port/module/` | **9 / 9 (100%)** | Individual `.md` per upstream module with subfolders & file mapping |

---

## Detailed Checklist

### Modules (`docs/port/module/`) — 9 / 9 (100%)
- [x] `miuix-ui` (`anim/`, `basic/`, `color/`, `theme/`, `utils/`)
- [x] `miuix-preference` (`preference/`, `menu/`, `popup/`)
- [x] `miuix-icons-symbol` (`icon/symbol/`, `symbol/`)
- [x] `miuix-material` (`EdgeStroke`, `GlassDefaults`, `GlassMaterials`, `GlassShadow`, `GlassStyle`)
- [x] `miuix-blur` (`BlurSurface`, `ProgressiveBlur`, `BlurColors`, `BlurBlendMode`)
- [x] `miuix-squircle` (`SquircleSurface`, `SquircleProvider`, `SquircleDefaults`, `createSquircleSvgPath`)
- [x] `miuix-glass` (`17/17` components + `GlassSurface`, `GlassButton`)
- [x] `miuix-nav` (`useNavController`, `rememberNavBackStack`, `NavDisplay`, `NavTransitions`)
- [x] `miuix-window` (`DesktopWindow`, `WindowCaptionBar`)

### Basic Components (`src/basic/`) — 40 / 40 (100%)
- [x] `Scaffold` (`FabPosition`, `ToolbarPosition`, `contentWindowInsets`)
- [x] `Surface`
- [x] `TopAppBar` / `SmallTopAppBar`
- [x] `NavigationBar` / `FloatingNavigationBar`
- [x] `NavigationRail`
- [x] `TabRow` / `TabRowWithContour`
- [x] `BreadcrumbBar`
- [x] `Card` (`SinkFeedback` & `TiltFeedback`)
- [x] `BasicComponent`
- [x] `Button` / `TextButton`
- [x] `IconButton`
- [x] `Text` (`MiuixTextStyles`)
- [x] `SmallTitle`
- [x] `TextField`
- [x] `Switch`
- [x] `Checkbox`
- [x] `RadioButton`
- [x] `Slider` / `RangeSlider`
- [x] `NumberPicker`
- [x] `ProgressIndicator` (`CircularProgressIndicator`, `LinearProgressIndicator`)
- [x] `Snackbar` / `SnackbarHost`
- [x] `Tooltip`
- [x] `Badge` / `BadgedBox`
- [x] `Icon`
- [x] `FloatingActionButton`
- [x] `FloatingToolbar`
- [x] `Divider` (`HorizontalDivider`, `VerticalDivider`)
- [x] `PullToRefresh`
- [x] `SearchBar`
- [x] `ColorPalette`
- [x] `ColorPicker`
- [x] `OverlayListPopup` / `WindowListPopup`
- [x] `OverlayCascadingListPopup` / `WindowCascadingListPopup`
- [x] `OverlayBottomSheet` / `WindowBottomSheet`
- [x] `OverlayDialog` / `WindowDialog`

### Extended Components (`src/preference/`) — 17 / 17 (100%)
- [x] `ArrowPreference`
- [x] `SwitchPreference`
- [x] `CheckboxPreference`
- [x] `RadioButtonPreference`
- [x] `SliderPreference`
- [x] `RangeSliderPreference`
- [x] `OverlayDropdownPreference` / `WindowDropdownPreference`
- [x] `OverlaySpinnerPreference` / `WindowSpinnerPreference`
- [x] `OverlayDropdownMenu` / `WindowDropdownMenu`
- [x] `OverlayIconDropdownMenu` / `WindowIconDropdownMenu`
- [x] `OverlayIconCascadingDropdownMenu` / `WindowIconCascadingDropdownMenu`

### Glass Components (`src/glass/`) — 17 / 17 (100%)
- [x] `GlassIconButton`
- [x] `GlassFloatingActionButton`
- [x] `GlassFloatingToolbar`
- [x] `GlassTextField`
- [x] `GlassTopAppBar`
- [x] `GlassNavigationBar`
- [x] `GlassNavigationRail`
- [x] `GlassSearchOverlay`
- [x] `GlassTabRow`
- [x] `GlassTransformPopup`
- [x] `GlassPopup`
- [x] `GlassSecondaryPopup`
- [x] `GlassDropdownPopup`
- [x] `GlassDropdownPreference`
- [x] `GlassDialog`
- [x] `GlassBottomSheet`
- [x] `GlassCard`

### Demo Pages (`demo/src/App.tsx`, `demo/src/pages/`)
- [x] `NavigationBar` (5 tabs: `Home`, `Icon`, `Color`, `TextStyle`, `Settings` + unread/dot `Badge`)
- [x] `SettingsPage` + `ThemeSettings` + `About`
- [x] `HomePage` (`BasicComponent`, `Text`, Basic controls, `NavDisplay` component sub-pages, Extended preferences)
- [x] `IconPage` (920-icon searchable gallery + `SymbolWeights` comparison)
- [x] `ColorPage` (Current / Light / Dark `MiuixColors` token grid)
- [x] `TextStylePage` (14 typography specimens across Title, Headline, Body, Footnote, All Styles)
- [x] `GlassPage` & `PullToRefresh`
