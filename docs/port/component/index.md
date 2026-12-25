# Components

Miuix (`miuix-web`) provides a rich set of UI components that strictly follow Xiaomi HyperOS Design Guidelines. Each component is carefully designed to ensure visual and interactive consistency with the native Xiaomi experience.

> **Upstream Documentation:** [Components](https://compose-miuix-ui.github.io/miuix/components/) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Basic Components

Components provided by `miuix-ui`, including Scaffold, basic controls and Overlay/Window surfaces. See the [Basic overview](./basic/index.md) for setup and host requirements.

| Component | Description | Common Usage |
| --- | --- | --- |
| [Scaffold](./basic/Scaffold.md) | Basic layout for applications | Page structure, content display |
| [Surface](./basic/Surface.md) | Basic container component | Content display, background container |
| [TopAppBar](./basic/TopAppBar.md) | Application top navigation bar | Page title, primary actions |
| [NavigationBar](./basic/NavigationBar.md) | Bottom navigation component | Main page switching |
| [NavigationRail](./basic/NavigationRail.md) | Side navigation component | Main page switching (Large screen) |
| [TabRow](./basic/TabRow.md) | Horizontal tab bar | Content category browsing |
| [BreadcrumbBar](./basic/BreadcrumbBar.md) | Horizontal breadcrumb navigation bar | File path navigation, location trail |
| [Card](./basic/Card.md) | Container with related information | Information display, content grouping |
| [BasicComponent](./basic/BasicComponent.md) | Universal base component | Custom component development |
| [Button](./basic/Button.md) | Interactive element for triggering actions | Form submission, action confirmation |
| [IconButton](./basic/IconButton.md) | Icon button component | Auxiliary actions, toolbars |
| [Text](./basic/Text.md) | Display text content with various styles | Titles, body text, descriptive text |
| [SmallTitle](./basic/SmallTitle.md) | Small title component | Auxiliary titles, category labels |
| [TextField](./basic/TextField.md) | Receives user text input | Form filling, search boxes |
| [Switch](./basic/Switch.md) | Binary state toggle control | Setting switches, feature enabling |
| [Checkbox](./basic/Checkbox.md) | Multiple selection control | Multiple choices, terms agreement |
| [RadioButton](./basic/RadioButton.md) | Single selection control | Exclusive choices, option selection |
| [Slider](./basic/Slider.md) | Sliding control for value adjustment | Volume control, range selection |
| [NumberPicker](./basic/NumberPicker.md) | Vertical scroll picker for number selection | Time picker, quantity selection |
| [ProgressIndicator](./basic/ProgressIndicator.md) | Displays operation progress status | Loading, progress display |
| [Snackbar](./basic/Snackbar.md) | Temporary message bar for brief feedback | Operation result, status notification |
| [Tooltip](./basic/Tooltip.md) | Brief label shown on hover or long press | Icon button labels, element hints |
| [Badge](./basic/Badge.md) | Small status overlay on an anchor | Unread counts, status dots |
| [Icon](./basic/Icon.md) | Icon display component | Icon buttons, status indicators |
| [FloatingActionButton](./basic/FloatingActionButton.md) | Floating action button | Primary actions, quick functions |
| [FloatingToolbar](./basic/FloatingToolbar.md) | Floating toolbar | Quick actions, information display |
| [Divider](./basic/Divider.md) | Content separator | Block separation, hierarchy division |
| [PullToRefresh](./basic/PullToRefresh.md) | Pull-down refresh operation | Data update, page refresh |
| [SearchBar](./basic/SearchBar.md) | Search input field | Content search, quick find |
| [ColorPalette](./basic/ColorPalette.md) | Grid palette with alpha slider | Theme settings, color selection |
| [ColorPicker](./basic/ColorPicker.md) | Color selection control | Theme settings, color selection |
| [OverlayListPopup](./basic/OverlayListPopup.md) | List popup component based on BasicComponent (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Option selection, feature list |
| [OverlayCascadingListPopup](./basic/OverlayCascadingListPopup.md) | Two-level cascading list popup (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Submenus, grouped action panels |
| [OverlayBottomSheet](./basic/OverlayBottomSheet.md) | Bottom sheet based on BasicComponent (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Bottom drawer, additional options |
| [OverlayDialog](./basic/OverlayDialog.md) | Dialog window based on BasicComponent (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Prompts, action confirmation |
| [WindowListPopup](./basic/WindowListPopup.md) | Window-level list popup component | Option selection, feature list |
| [WindowCascadingListPopup](./basic/WindowCascadingListPopup.md) | Window-level two-level cascading list popup | Submenus, grouped action panels |
| [WindowBottomSheet](./basic/WindowBottomSheet.md) | Window-level bottom sheet component | Bottom drawer, additional options |
| [WindowDialog](./basic/WindowDialog.md) | Window-level dialog component | Prompts, action confirmation |

> **Warning:**
> On upstream Compose, the `Scaffold` component provides a suitable container for cross-platform popup windows. Components such as `OverlayDialog`, `OverlayDropdownPreference`, `OverlaySpinnerPreference`, and `OverlayListPopup` are all implemented based on this and therefore need to be wrapped by this component.

## Extended Components

Preference and dropdown-menu components provided by `miuix-preference`. See the [Extended overview](./extended/index.md) for setup and component selection.

| Component | Description | Common Usage |
| --- | --- | --- |
| [ArrowPreference](./extended/ArrowPreference.md) | Arrow component based on BasicComponent | Clickable indication, navigation hints |
| [SwitchPreference](./extended/SwitchPreference.md) | Switch component based on BasicComponent | Setting switches, feature enabling |
| [CheckboxPreference](./extended/CheckboxPreference.md) | Checkbox component based on BasicComponent | Multiple selection, terms agreement |
| [RadioButtonPreference](./extended/RadioButtonPreference.md) | Radio button component based on BasicComponent | Exclusive choices, option selection |
| [SliderPreference](./extended/SliderPreference.md) | Slider component based on BasicComponent | Value adjustment, volume/brightness |
| [RangeSliderPreference](./extended/RangeSliderPreference.md) | Range slider component based on BasicComponent | Range selection, price filter |
| [OverlayDropdownPreference](./extended/OverlayDropdownPreference.md) | Dropdown selector based on BasicComponent (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Option selection, feature list |
| [OverlaySpinnerPreference](./extended/OverlaySpinnerPreference.md) | Advanced selector based on BasicComponent (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Advanced options, feature list |
| [OverlayDropdownMenu](./extended/OverlayDropdownMenu.md) | Action menu based on BasicComponent (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Action menus, multi-select choices |
| [OverlayIconDropdownMenu](./extended/OverlayIconDropdownMenu.md) | Icon-button action menu (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Toolbar actions, overflow menu |
| [OverlayIconCascadingDropdownMenu](./extended/OverlayIconCascadingDropdownMenu.md) | Icon-button cascading two-level menu (uses MiuixPopupUtils; requires `Scaffold` on upstream) | Toolbar actions with submenus |
| [WindowDropdownPreference](./extended/WindowDropdownPreference.md) | Window-level dropdown selector component | Option selection, feature list |
| [WindowSpinnerPreference](./extended/WindowSpinnerPreference.md) | Window-level advanced selector component | Advanced options, feature list |
| [WindowDropdownMenu](./extended/WindowDropdownMenu.md) | Window-level action menu component | Action menus, multi-select choices |
| [WindowIconDropdownMenu](./extended/WindowIconDropdownMenu.md) | Window-level icon-button action menu component | Toolbar actions, overflow menu |
| [WindowIconCascadingDropdownMenu](./extended/WindowIconCascadingDropdownMenu.md) | Window-level icon-button cascading two-level menu | Toolbar actions with submenus |

## Glass Components

Independent glass components provided by `miuix-glass`. See the [Glass overview](./glass/index.md) for setup, platform requirements and background sampling.

| Component | Description | Common Usage |
| --- | --- | --- |
| [GlassIconButton](./glass/GlassIconButton.md) | Round glass icon action | Toolbar and floating actions |
| [GlassFloatingActionButton](./glass/GlassFloatingActionButton.md) | Round glass floating action button | Primary floating actions |
| [GlassFloatingToolbar](./glass/GlassFloatingToolbar.md) | Floating glass toolbar container | Floating action groups |
| [GlassTextField](./glass/GlassTextField.md) | Text input field for translucent glass surfaces | Dialog and sheet input |
| [GlassTopAppBar](./glass/GlassTopAppBar.md) | Collapsing glass top bar | Page titles and actions |
| [GlassNavigationBar](./glass/GlassNavigationBar.md) | Floating glass navigation bar | Top-level destinations |
| [GlassNavigationRail](./glass/GlassNavigationRail.md) | Floating glass sidebar collapsing into the navigation bar | Wide-layout destination switching |
| [GlassSearchOverlay](./glass/GlassSearchOverlay.md) | Full-screen glass search overlay with progressive blur header | In-page search mode |
| [GlassTabRow](./glass/GlassTabRow.md) | Independent glass tab pills | Content categories |
| [GlassTransformPopup](./glass/GlassTransformPopup.md) | Menu transforming from its button | Toolbar overflow actions |
| [GlassPopup](./glass/GlassPopup.md) | Anchored glass menu | Action selection |
| [GlassSecondaryPopup](./glass/GlassSecondaryPopup.md) | Submenu beside a primary menu | Cascading menus |
| [GlassDropdownPopup](./glass/GlassDropdownPopup.md) | Glass dropdown from a settings row | Option selection |
| [GlassPopupItem](./glass/GlassPopup.md#glasspopupitem-properties) | Menu row with optional icon and selection | Custom popup content |
| [GlassDropdownPreference](./glass/GlassDropdownPreference.md) | Preference row with a managed glass dropdown | Settings selection |
| [GlassDialog](./glass/GlassDialog.md) | Glass dialog over a scrim | Prompts and confirmation |
| [GlassDialogButton](./glass/GlassDialog.md#glassdialogbutton) | Action over shared dialog material | Dialog actions |
| [GlassBottomSheet](./glass/GlassBottomSheet.md) | Attached glass bottom sheet | Additional content and actions |
| [GlassCard](./glass/GlassCard.md) | Translucent card for content on glass surfaces | Grouping content in sheets and dialogs |
