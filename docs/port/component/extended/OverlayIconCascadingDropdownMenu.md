# OverlayIconCascadingDropdownMenu

`OverlayIconCascadingDropdownMenu` is an `IconButton` wrapper that opens an `OverlayCascadingListPopup` when clicked. It is intended for toolbar action slots — such as the actions area of `TopAppBar` — where a single icon needs to expand into a menu that contains submenus. Items whose `DropdownItem.children` is non-empty become submenu triggers; cascading depth is limited to **2**.

> **Sample Preview:** [Upstream `OverlayIconCascadingDropdownMenu` Live Demo](https://compose-miuix-ui.github.io/miuix/components/extended/overlayiconcascadingdropdownmenu) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Danger — Prerequisite:**
> On upstream Compose, this component depends on `Scaffold` providing `MiuixPopupHost` to render popup content. It must be used within `Scaffold`, otherwise popup content will not render correctly.

## Import

```tsx
import {
  OverlayIconCascadingDropdownMenu,
  type DropdownEntry,
  type DropdownItem,
} from "miuix-web";
```

## Basic Usage

Place `OverlayIconCascadingDropdownMenu` in the `actions` slot of a `TopAppBar` (or `SmallTopAppBar`). Top-level items with non-empty `children` render a chevron and expand inline on click.

```tsx
const [sortIndex, setSortIndex] = useState(0);
const [viewIndex, setViewIndex] = useState(0);
var [filterIndex, setFilterIndex] = useState(0);

const sortLabels = ["Sort by capture date", "Sort by date added"];
const viewLabels = ["Group by date", "Compact"];
const filterLabels = ["All items", "Camera album"];

const entries: DropdownEntry[] = [
  {
    items: sortLabels.map((label, idx) => ({
      text: label,
      selected: sortIndex === idx,
      onClick: () => setSortIndex(idx),
    })),
  },
  {
    items: [
      {
        text: "View mode",
        children: viewLabels.map((label, idx) => ({
          text: label,
          selected: viewIndex === idx,
          onClick: () => setViewIndex(idx),
        })),
      },
      {
        text: "Filter",
        children: filterLabels.map((label, idx) => ({
          text: label,
          selected: filterIndex === idx,
          onClick: () => setFilterIndex(idx),
        })),
      },
    ],
  },
];

<Scaffold
  topBar={
    <SmallTopAppBar
      title="Library"
      actions={
        <OverlayIconCascadingDropdownMenu entries={entries}>
          <Icon symbol={MiuixIcons.Tune} contentDescription="Adjust" />
        </OverlayIconCascadingDropdownMenu>
      }
    />
  }
>
  {/* page content */}
</Scaffold>
```

## Single Entry Overload

When you only need one group of items, use the entry overload to skip the surrounding array.

```tsx
const entry: DropdownEntry = {
  items: [
    {
      text: "View mode",
      children: [
        { text: "Group by date", onClick: () => { /* ... */ } },
        { text: "Compact", onClick: () => { /* ... */ } },
      ],
    },
    { text: "Refresh", onClick: () => { /* ... */ } },
  ],
};

<Scaffold>
  <OverlayIconCascadingDropdownMenu entry={entry}>
    <Icon symbol={MiuixIcons.Tune} contentDescription="Adjust" />
  </OverlayIconCascadingDropdownMenu>
</Scaffold>
```

## Component States

### Disabled State

```tsx
<OverlayIconCascadingDropdownMenu
  entry={{ items: [{ text: "Option 1" }] }}
  enabled={false}
>
  <Icon symbol={MiuixIcons.MoreCircle} contentDescription="More" />
</OverlayIconCascadingDropdownMenu>
```

The menu is also implicitly disabled when no `DropdownEntry` contains any items.

> **Tip — Cascading Depth:**
> Cascading depth is capped at 2. Items at the secondary level cannot have their own `children`; deeper trees are silently ignored.

## Properties

### OverlayIconCascadingDropdownMenu Properties (Entries Overload)

| Property Name        | Type                         | Description                                                                                                                                                                  | Default Value (Web)                 | Upstream Value                    | Required |
| -------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | --------------------------------- | -------- |
| entries              | `DropdownEntry[]`            | Dropdown entry groups; top-level items with non-empty `children` become submenu triggers                                                                                     | `undefined` (or `entry` / `items`)  | `-`                               | Yes      |
| enabled              | `boolean`                    | Whether the icon button is interactive                                                                                                                                       | `true`                              | `true`                            | No       |
| maxHeight            | `number`                     | Maximum height of either side of the cascading popup                                                                                                                         | `undefined`                         | `null`                            | No       |
| dropdownColors       | `DropdownColors`             | Color configuration for dropdown items                                                                                                                                       | `DropdownDefaults.dropdownColors()` | `DropdownDefaults.dropdownColors()` | No     |
| renderInRootScaffold | `boolean`                    | Whether to render the popup in the root (outermost) Scaffold. When true, the popup covers the full screen. When false, it renders within the current Scaffold's bounds with position compensation | `true` | `true` | No |
| collapseOnSelection  | `boolean`                    | Whether to close the popup after a leaf is selected                                                                                                                          | `true`                              | `true`                            | No       |
| onExpandedChange     | `(expanded: boolean) => void` | Callback when the expanded state changes                                                                                                                                    | `undefined`                         | `null`                            | No       |
| backgroundColor      | `string`                     | Background color of the underlying `IconButton`                                                                                                                              | `undefined`                         | `Color.Unspecified`               | No       |
| cornerRadius         | `number`                     | Corner radius of the underlying `IconButton`                                                                                                                                 | `IconButtonDefaults.CornerRadius`   | `IconButtonDefaults.CornerRadius` | No       |
| minHeight            | `number`                     | Minimum height of the underlying `IconButton`                                                                                                                                | `IconButtonDefaults.MinHeight`      | `IconButtonDefaults.MinHeight`    | No       |
| minWidth             | `number`                     | Minimum width of the underlying `IconButton`                                                                                                                                 | `IconButtonDefaults.MinWidth`       | `IconButtonDefaults.MinWidth`     | No       |
| children / icon      | `ReactNode`                  | The icon (or other component) shown inside the button                                                                                                                        | `undefined`                         | `-`                               | Yes      |
| className            | `string`                     | CSS classes applied to the wrapping element                                                                                                                                  | `undefined`                         | `Modifier`                        | No       |
| style                | `CSSProperties`              | Inline styles applied to the wrapping element                                                                                                                                | `undefined`                         | `Modifier`                        | No       |

### Entry Overload Properties

| Property Name       | Type            | Description                                         | Default Value (Web) | Upstream Value | Required |
| ------------------- | --------------- | --------------------------------------------------- | ------------------- | -------------- | -------- |
| entry               | `DropdownEntry` | Single dropdown entry group                         | `-`                 | `-`            | Yes      |
| collapseOnSelection | `boolean`       | Whether to close the popup after a leaf is selected | `true`              | `true`         | No       |

All other parameters are identical to the entries overload above.

### DropdownEntry Properties

| Property Name | Type             | Description                                                                                            | Default Value (Web) | Upstream Value | Required |
| ------------- | ---------------- | ------------------------------------------------------------------------------------------------------ | ------------------- | -------------- | -------- |
| items         | `DropdownItem[]` | Items shown in this dropdown group                                                                     | `-`                 | `-`            | Yes      |
| enabled       | `boolean`        | Whether this group is enabled. False disables all items; true still respects each item's enabled state | `true`              | `true`         | No       |

### DropdownItem Properties

| Property Name | Type             | Description                                                                                                                       | Default Value (Web) | Upstream Value | Required |
| ------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------- | -------------- | -------- |
| text          | `string`         | Text shown for the item                                                                                                           | `-`                 | `-`            | Yes      |
| enabled       | `boolean`        | Whether the item can be clicked. Disabled items are gray                                                                          | `true`              | `true`         | No       |
| selected      | `boolean`        | Whether the item is selected                                                                                                      | `false`             | `false`        | No       |
| onClick       | `() => void`     | Callback invoked when the item is clicked. Ignored when `children` is non-empty (the click expands the submenu instead)            | `undefined`         | `null`         | No       |
| icon          | `ReactNode`      | Icon shown before the item text                                                                                                   | `undefined`         | `null`         | No       |
| summary       | `string`         | Summary text shown below the item text                                                                                            | `undefined`         | `null`         | No       |
| children      | `DropdownItem[]` | Optional submenu items; only the cascading variants render these as a submenu (depth limited to 2)                                | `undefined`         | `null`         | No       |

### DropdownColors Properties

| Property Name          | Type     | Description                             |
| ---------------------- | -------- | --------------------------------------- |
| contentColor           | `string` | Color of the option title               |
| summaryColor           | `string` | Color of the option summary             |
| containerColor         | `string` | Background color of the option          |
| selectedContentColor   | `string` | Title color of the selected option      |
| selectedSummaryColor   | `string` | Summary color of the selected option    |
| selectedContainerColor | `string` | Background color of the selected option |
| selectedIndicatorColor | `string` | Color of the selected indicator icon    |
