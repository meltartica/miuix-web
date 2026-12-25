# WindowIconDropdownMenu

`WindowIconDropdownMenu` is an `IconButton` wrapper that opens a `WindowDropdownPopup` (rendered at window level via `Dialog`) when clicked. It is intended for toolbar action slots, such as the actions area of `TopAppBar`, where a single icon needs to expand into a list of actions, sort options, or filter toggles. Unlike `OverlayIconDropdownMenu`, it does not require a `Scaffold`.

> **Sample Preview:** [Upstream `WindowIconDropdownMenu` Live Demo](https://compose-miuix-ui.github.io/miuix/components/extended/windowicondropdownmenu) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import {
  WindowIconDropdownMenu,
  type DropdownEntry,
  type DropdownItem,
} from "miuix-web";
```

## Basic Usage

Place `WindowIconDropdownMenu` in the `actions` slot of a `TopAppBar` (or `SmallTopAppBar`). Clicking the icon opens the popup. This is the typical use case — a toolbar action button that expands into a list of menu items. Unlike `OverlayIconDropdownMenu`, no `Scaffold` is required around the menu itself, but a `Scaffold` is still the natural way to host a `TopAppBar`.

```tsx
const entry: DropdownEntry = {
  items: ["Edit", "Duplicate", "Share", "Delete"].map((text) => ({
    text,
    onClick: () => { /* handle action */ },
  })),
};

<Scaffold
  topBar={
    <SmallTopAppBar
      title="Inbox"
      actions={
        <WindowIconDropdownMenu entry={entry}>
          <Icon symbol={MiuixIcons.Edit} contentDescription="Action menu" />
        </WindowIconDropdownMenu>
      }
    />
  }
>
  {/* page content */}
</Scaffold>
```

## Sort / Single Select

For sort menus or radio-style choices, set `selected` on each `DropdownItem` and let `collapseOnSelection = true` (default for the entry overload) close the popup after each pick.

```tsx
const [sortIndex, setSortIndex] = useState(0);
const entry: DropdownEntry = {
  items: ["Name", "Date", "Size"].map((text, index) => ({
    text,
    selected: sortIndex === index,
    onClick: () => setSortIndex(index),
  })),
};

<WindowIconDropdownMenu entry={entry}>
  <Icon symbol={MiuixIcons.Sort} contentDescription="Sort" />
</WindowIconDropdownMenu>
```

## Multi Select

Track a set of selected values, toggle each item from `onClick`, and pass `collapseOnSelection = false` so the popup stays open between picks.

```tsx
const [selected, setSelected] = useState<string[]>(["Photos"]);
const toggle = (text: string) =>
  setSelected((prev) =>
    prev.includes(text) ? prev.filter((x) => x !== text) : [...prev, text],
  );

const entry: DropdownEntry = {
  items: ["Photos", "Videos", "Files"].map((text) => ({
    text,
    selected: selected.includes(text),
    onClick: () => toggle(text),
  })),
};

<WindowIconDropdownMenu entry={entry} collapseOnSelection={false}>
  <Icon symbol={MiuixIcons.SelectAll} contentDescription="Multiple selection" />
</WindowIconDropdownMenu>
```

## Grouped Menu

Pass `entries: DropdownEntry[]` to render multiple groups separated by dividers.

```tsx
const entries: DropdownEntry[] = [
  { items: ["Item A-1", "Item A-2"].map((text) => ({ text })) },
  { items: ["Item B-1", "Item B-2", "Item B-3"].map((text) => ({ text })) },
];

<WindowIconDropdownMenu entries={entries}>
  <Icon symbol={MiuixIcons.MoreCircle} contentDescription="More" />
</WindowIconDropdownMenu>
```

## Component States

### Disabled State

```tsx
<WindowIconDropdownMenu
  entry={{ items: [{ text: "Option 1" }] }}
  enabled={false}
>
  <Icon symbol={MiuixIcons.MoreCircle} contentDescription="More" />
</WindowIconDropdownMenu>
```

The menu is also implicitly disabled when no `DropdownEntry` contains any items.

## Properties

### WindowIconDropdownMenu Properties (Entries Overload)

| Property Name       | Type                         | Description                                            | Default Value (Web)                 | Upstream Value                    | Required |
| ------------------- | ---------------------------- | ------------------------------------------------------ | ----------------------------------- | --------------------------------- | -------- |
| entries             | `DropdownEntry[]`            | Dropdown entry groups separated by dividers            | `undefined` (or `entry` / `items`)  | `-`                               | Yes      |
| enabled             | `boolean`                    | Whether the icon button is interactive                 | `true`                              | `true`                            | No       |
| maxHeight           | `number`                     | Maximum height of the dropdown popup                   | `undefined`                         | `null`                            | No       |
| dropdownColors      | `DropdownColors`             | Color configuration for dropdown items                 | `DropdownDefaults.dropdownColors()` | `DropdownDefaults.dropdownColors()` | No     |
| collapseOnSelection | `boolean`                    | Whether to close the popup after each selection        | `entries.length <= 1`               | `entries.size <= 1`               | No       |
| onExpandedChange    | `(expanded: boolean) => void` | Callback when the expanded state changes               | `undefined`                         | `null`                            | No       |
| backgroundColor     | `string`                     | Background color of the underlying `IconButton`        | `undefined`                         | `Color.Unspecified`               | No       |
| cornerRadius        | `number`                     | Corner radius of the underlying `IconButton`           | `IconButtonDefaults.CornerRadius`   | `IconButtonDefaults.CornerRadius` | No       |
| minHeight           | `number`                     | Minimum height of the underlying `IconButton`          | `IconButtonDefaults.MinHeight`      | `IconButtonDefaults.MinHeight`    | No       |
| minWidth            | `number`                     | Minimum width of the underlying `IconButton`           | `IconButtonDefaults.MinWidth`       | `IconButtonDefaults.MinWidth`     | No       |
| children / icon     | `ReactNode`                  | The icon (or other component) shown inside the button  | `undefined`                         | `-`                               | Yes      |
| className           | `string`                     | CSS classes applied to the wrapping element            | `undefined`                         | `Modifier`                        | No       |
| style               | `CSSProperties`              | Inline styles applied to the wrapping element          | `undefined`                         | `Modifier`                        | No       |

### Entry Overload Properties

| Property Name       | Type            | Description                                | Default Value (Web) | Upstream Value | Required |
| ------------------- | --------------- | ------------------------------------------ | ------------------- | -------------- | -------- |
| entry               | `DropdownEntry` | Single dropdown entry group                | `-`                 | `-`            | Yes      |
| collapseOnSelection | `boolean`       | Whether to close the popup after selection | `true`              | `true`         | No       |

All other parameters are identical to the entries overload above.

### DropdownEntry Properties

| Property Name | Type             | Description                                                                                            | Default Value (Web) | Upstream Value | Required |
| ------------- | ---------------- | ------------------------------------------------------------------------------------------------------ | ------------------- | -------------- | -------- |
| items         | `DropdownItem[]` | Items shown in this dropdown group                                                                     | `-`                 | `-`            | Yes      |
| enabled       | `boolean`        | Whether this group is enabled. False disables all items; true still respects each item's enabled state | `true`              | `true`         | No       |

### DropdownItem Properties

| Property Name | Type             | Description                                              | Default Value (Web) | Upstream Value | Required |
| ------------- | ---------------- | -------------------------------------------------------- | ------------------- | -------------- | -------- |
| text          | `string`         | Text shown for the item                                  | `-`                 | `-`            | Yes      |
| enabled       | `boolean`        | Whether the item can be clicked. Disabled items are gray | `true`              | `true`         | No       |
| selected      | `boolean`        | Whether the item is selected                             | `false`             | `false`        | No       |
| onClick       | `() => void`     | Callback invoked when the item is clicked                | `undefined`         | `null`         | No       |
| icon          | `ReactNode`      | Icon shown before the item text                          | `undefined`         | `null`         | No       |
| summary       | `string`         | Summary text shown below the item text                   | `undefined`         | `null`         | No       |
| children      | `DropdownItem[]` | Optional submenu items; cascading variants only          | `undefined`         | `null`         | No       |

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
