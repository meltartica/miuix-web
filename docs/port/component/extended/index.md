# Extended Components

`miuix-preference` (`miuix-web`) builds preference rows and dropdown menus on `miuix-ui`.

> **Upstream Documentation:** [Extended Components](https://compose-miuix-ui.github.io/miuix/components/extended/) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Components

| Component | Description | Common Usage |
| --- | --- | --- |
| [ArrowPreference](./ArrowPreference.md) | Arrow component based on BasicComponent | Clickable indication, navigation hints |
| [SwitchPreference](./SwitchPreference.md) | Switch component based on BasicComponent | Setting switches, feature enabling |
| [CheckboxPreference](./CheckboxPreference.md) | Checkbox component based on BasicComponent | Multiple selection, terms agreement |
| [RadioButtonPreference](./RadioButtonPreference.md) | Radio button component based on BasicComponent | Exclusive choices, option selection |
| [SliderPreference](./SliderPreference.md) | Slider component based on BasicComponent | Value adjustment, volume/brightness |
| [RangeSliderPreference](./RangeSliderPreference.md) | Range slider component based on BasicComponent | Range selection, price filter |
| [OverlayDropdownPreference](./OverlayDropdownPreference.md) | Dropdown selector based on BasicComponent (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Option selection, feature list |
| [OverlaySpinnerPreference](./OverlaySpinnerPreference.md) | Advanced selector based on BasicComponent (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Advanced options, feature list |
| [OverlayDropdownMenu](./OverlayDropdownMenu.md) | Action menu based on BasicComponent (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Action menus, multi-select choices |
| [OverlayIconDropdownMenu](./OverlayIconDropdownMenu.md) | Icon-button action menu (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Toolbar actions, overflow menu |
| [OverlayIconCascadingDropdownMenu](./OverlayIconCascadingDropdownMenu.md) | Icon-button cascading two-level menu (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Toolbar actions with submenus |
| [WindowDropdownPreference](./WindowDropdownPreference.md) | Window-level dropdown selector component | Option selection, feature list |
| [WindowSpinnerPreference](./WindowSpinnerPreference.md) | Window-level advanced selector component | Advanced options, feature list |
| [WindowDropdownMenu](./WindowDropdownMenu.md) | Window-level action menu component | Action menus, multi-select choices |
| [WindowIconDropdownMenu](./WindowIconDropdownMenu.md) | Window-level icon-button action menu component | Toolbar actions, overflow menu |
| [WindowIconCascadingDropdownMenu](./WindowIconCascadingDropdownMenu.md) | Window-level icon-button cascading two-level menu | Toolbar actions with submenus |

## Setup

Import extended preference and menu components directly from `miuix-web`:

```tsx
import {
  ArrowPreference,
  SwitchPreference,
  CheckboxPreference,
  RadioButtonPreference,
} from "miuix-web";
```

Upstream Compose Multiplatform dependency (`miuix-preference`):

```kotlin
kotlin {
    sourceSets {
        commonMain.dependencies {
            implementation("top.yukonga.miuix.kmp:miuix-preference:<version>")
        }
    }
}
```

For Android-only projects:

```kotlin
dependencies {
    implementation("top.yukonga.miuix.kmp:miuix-preference-android:<version>")
}
```

`miuix-preference` includes `miuix-ui` transitively.

See [Getting Started](https://compose-miuix-ui.github.io/miuix/guide/getting-started) for complete project configuration and platform-specific dependencies.

## Choosing Components and Hosts

- Components in `top.yukonga.miuix.kmp.preference` represent setting rows. `DropdownPreference` suits a single selected value; `SpinnerPreference` supports more elaborate option structures.
- Components in `top.yukonga.miuix.kmp.menu` represent action menus. Items can own their selection independently instead of sharing one single-selection index.
- `Overlay*` variants require Miuix [Scaffold](../basic/Scaffold.md) and its `MiuixPopupHost` on upstream; `Window*` variants render at window level without that host.

Preference rows build on [BasicComponent](../basic/BasicComponent.md).

## Related Documentation

- [Theme System](https://compose-miuix-ui.github.io/miuix/guide/theme): colors, typography and theme configuration.
