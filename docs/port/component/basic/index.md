# Basic Components

`miuix-ui` (`miuix-web`) provides application layout, navigation, basic controls and Overlay/Window surfaces.

> **Upstream Documentation:** [Basic Components](https://compose-miuix-ui.github.io/miuix/components/basic/) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Components

| Component | Description | Common Usage |
| --- | --- | --- |
| [Scaffold](./Scaffold.md) | Basic layout for applications | Page structure, content display |
| [Surface](./Surface.md) | Basic container component | Content display, background container |
| [TopAppBar](./TopAppBar.md) | Application top navigation bar | Page title, primary actions |
| [NavigationBar](./NavigationBar.md) | Bottom navigation component | Main page switching |
| [NavigationRail](./NavigationRail.md) | Side navigation component | Main page switching (Large screen) |
| [TabRow](./TabRow.md) | Horizontal tab bar | Content category browsing |
| [BreadcrumbBar](./BreadcrumbBar.md) | Horizontal breadcrumb navigation bar | File path navigation, location trail |
| [Card](./Card.md) | Container with related information | Information display, content grouping |
| [BasicComponent](./BasicComponent.md) | Universal base component | Custom component development |
| [Button](./Button.md) | Interactive element for triggering actions | Form submission, action confirmation |
| [IconButton](./IconButton.md) | Icon button component | Auxiliary actions, toolbars |
| [Text](./Text.md) | Display text content with various styles | Titles, body text, descriptive text |
| [SmallTitle](./SmallTitle.md) | Small title component | Auxiliary titles, category labels |
| [TextField](./TextField.md) | Receives user text input | Form filling, search boxes |
| [Switch](./Switch.md) | Binary state toggle control | Setting switches, feature enabling |
| [Checkbox](./Checkbox.md) | Multiple selection control | Multiple choices, terms agreement |
| [RadioButton](./RadioButton.md) | Single selection control | Exclusive choices, option selection |
| [Slider](./Slider.md) | Sliding control for value adjustment | Volume control, range selection |
| [NumberPicker](./NumberPicker.md) | Vertical scroll picker for number selection | Time picker, quantity selection |
| [ProgressIndicator](./ProgressIndicator.md) | Displays operation progress status | Loading, progress display |
| [Snackbar](./Snackbar.md) | Temporary message bar for brief feedback | Operation result, status notification |
| [Tooltip](./Tooltip.md) | Brief label shown on hover or long press | Icon button labels, element hints |
| [Badge](./Badge.md) | Small status overlay on an anchor | Unread counts, status dots |
| [Icon](./Icon.md) | Icon display component | Icon buttons, status indicators |
| [FloatingActionButton](./FloatingActionButton.md) | Floating action button | Primary actions, quick functions |
| [FloatingToolbar](./FloatingToolbar.md) | Floating toolbar | Quick actions, information display |
| [Divider](./Divider.md) | Content separator | Block separation, hierarchy division |
| [PullToRefresh](./PullToRefresh.md) | Pull-down refresh operation | Data update, page refresh |
| [SearchBar](./SearchBar.md) | Search input field | Content search, quick find |
| [ColorPalette](./ColorPalette.md) | Grid palette with alpha slider | Theme settings, color selection |
| [ColorPicker](./ColorPicker.md) | Color selection control | Theme settings, color selection |
| [OverlayListPopup](./OverlayListPopup.md) | List popup component based on BasicComponent (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Option selection, feature list |
| [OverlayCascadingListPopup](./OverlayCascadingListPopup.md) | Two-level cascading list popup (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Submenus, grouped action panels |
| [OverlayBottomSheet](./OverlayBottomSheet.md) | Bottom sheet based on BasicComponent (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Bottom drawer, additional options |
| [OverlayDialog](./OverlayDialog.md) | Dialog window based on BasicComponent (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Prompts, action confirmation |
| [WindowListPopup](./WindowListPopup.md) | Window-level list popup component | Option selection, feature list |
| [WindowCascadingListPopup](./WindowCascadingListPopup.md) | Window-level two-level cascading list popup | Submenus, grouped action panels |
| [WindowBottomSheet](./WindowBottomSheet.md) | Window-level bottom sheet component | Bottom drawer, additional options |
| [WindowDialog](./WindowDialog.md) | Window-level dialog component | Prompts, action confirmation |

## Setup

Import components directly from `miuix-web`:

```tsx
import { Scaffold, TopAppBar, Card, BasicComponent } from "miuix-web";
```

Upstream Compose Multiplatform dependency (`miuix-ui`):

```kotlin
kotlin {
    sourceSets {
        commonMain.dependencies {
            implementation("top.yukonga.miuix.kmp:miuix-ui:<version>")
        }
    }
}
```

For Android-only projects:

```kotlin
dependencies {
    implementation("top.yukonga.miuix.kmp:miuix-ui-android:<version>")
}
```

See [Getting Started](https://compose-miuix-ui.github.io/miuix/guide/getting-started) for complete project configuration and platform-specific dependencies.

## Organization and Hosts

- `top.yukonga.miuix.kmp.basic`: Scaffold, navigation, layout and interactive controls.
- `top.yukonga.miuix.kmp.overlay`: surfaces hosted inside the Compose page; they require Miuix [Scaffold](./Scaffold.md) to provide `MiuixPopupHost`.
- `top.yukonga.miuix.kmp.window`: window-level surfaces, independent of the Scaffold popup host.

Choose Overlay or Window based on hosting and layering requirements; both belong to `miuix-ui` (and are exported together in `miuix-web`). Each component page documents its parameters, defaults and platform constraints.

## Related Documentation

- [Theme System](https://compose-miuix-ui.github.io/miuix/guide/theme): colors, typography and theme configuration.
