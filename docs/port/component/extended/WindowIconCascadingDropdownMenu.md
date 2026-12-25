# WindowIconCascadingDropdownMenu

`WindowIconCascadingDropdownMenu` is an `IconButton` wrapper that opens a `WindowCascadingListPopup` (rendered at window level via `Dialog`) when clicked. Unlike `OverlayIconCascadingDropdownMenu`, it does not require a `Scaffold`. Items whose `DropdownItem.children` is non-empty become submenu triggers; cascading depth is limited to **2**.

> **Sample Preview:** [Upstream `WindowIconCascadingDropdownMenu` Live Demo](https://compose-miuix-ui.github.io/miuix/components/extended/windowiconcascadingdropdownmenu) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import {
  WindowIconCascadingDropdownMenu,
  type DropdownEntry,
  type DropdownItem,
} from "miuix-web";
```

## Basic Usage

Place `WindowIconCascadingDropdownMenu` in the `actions` slot of a `TopAppBar` (or `SmallTopAppBar`). Top-level items with non-empty `children` render a chevron and expand inline on click. No `Scaffold` is required around the menu itself, but a `Scaffold` is still the natural way to host a `TopAppBar`.

```tsx
const [sortIndex, setSortIndex] = useState(0);
const [viewIndex, setViewIndex] = useState(0);
const [filterIndex, setFilterIndex] = useState(0);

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
        <WindowIconCascadingDropdownMenu entries={entries}>
          <Icon symbol={MiuixIcons.Tune} contentDescription="Adjust" />
        </WindowIconCascadingDropdownMenu>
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

<WindowIconCascadingDropdownMenu entry={entry}>
  <Icon symbol={MiuixIcons.Tune} contentDescription="Adjust" />
</WindowIconCascadingDropdownMenu>
```

## Component States

### Disabled State

```tsx
<WindowIconCascadingDropdownMenu
  entry={{ items: [{ text: "Option 1" }] }}
  enabled={false}
>
  <Icon symbol={MiuixIcons.MoreCircle} contentDescription="More" />
</WindowIconCascadingDropdownMenu>
```

The menu is also implicitly disabled when no `DropdownEntry` contains any items.

> **Tip — Cascading Depth:**
> Cascading depth is capped at 2. Items at the secondary level cannot have their own `children`; deeper trees are silently ignored.

## Properties

### WindowIconCascadingDropdownMenu Properties (Entries Overload)

| Property Name       | Type                         | Description                                                                              | Default Value (Web)                 | Upstream Value                    | Required |
| ------------------- | ---------------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------- | --------------------------------- | -------- |
| entries             | `DropdownEntry[]`            | Dropdown entry groups; top-level items with non-empty `children` become submenu triggers | `undefined` (or `entry` / `items`)  | `-`                               | Yes      |
| enabled             | `boolean`                    | Whether the icon button is interactive                                                   | `true`                              | `true`                            | No       |
| maxHeight           | `number`                     | Maximum height of either side of the cascading popup                                     | `undefined`                         | `null`                            | No       |
| dropdownColors      | `DropdownColors`             | Color configuration for dropdown items                                                   | `DropdownDefaults.dropdownColors()` | `DropdownDefaults.dropdownColors()` | No     |
| collapseOnSelection | `boolean`                    | Whether to close the popup after a leaf is selected                                      | `true`                              | `true`                            | No       |
| onExpandedChange    | `(expanded: boolean) => void` | Callback when the expanded state changes                                                 | `undefined`                         | `null`                            | No       |
| backgroundColor     | `string`                     | Background color of the underlying `IconButton`                                          | `undefined`                         | `Color.Unspecified`               | No       |
| cornerRadius        | `number`                     | Corner radius of the underlying `IconButton`                                             | `IconButtonDefaults.CornerRadius`   | `IconButtonDefaults.CornerRadius` | No       |
| minHeight           | `number`                     | Minimum height of the underlying `IconButton`                                            | `IconButtonDefaults.MinHeight`      | `IconButtonDefaults.MinHeight`    | No       |
| minWidth            | `number`                     | Minimum width of the underlying `IconButton`                                             | `IconButtonDefaults.MinWidth`       | `IconButtonDefaults.MinWidth`     | No       |
| children / icon     | `ReactNode`                  | The icon (or other component) shown inside the button                                    | `undefined`                         | `-`                               | Yes      |
| className           | `string`                     | CSS classes applied to the wrapping element                                              | `undefined`                         | `Modifier`                        | No       |
| style               | `CSSProperties`              | Inline styles applied to the wrapping element                                            | `undefined`                         | `Modifier`                        | No       |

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
