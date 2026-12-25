# OverlayDropdownMenu

`OverlayDropdownMenu` is a `BasicComponent` wrapper that opens an `OverlayDropdownPopup` when clicked. Unlike `OverlayDropdownPreference`, it does not own a single selection index — selection state lives entirely on each `DropdownItem`'s `selected` and `onClick`. Use it for action menus, multi-select menus, or any case where the items in a popup do not share one mutually exclusive choice.

> **Sample Preview:** [Upstream `OverlayDropdownMenu` Live Demo](https://compose-miuix-ui.github.io/miuix/components/extended/overlaydropdownmenu) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Danger — Prerequisite:**
> On upstream Compose, this component depends on `Scaffold` providing `MiuixPopupHost` to render popup content. It must be used within `Scaffold`, otherwise popup content will not render correctly.

## Import

```tsx
import {
  OverlayDropdownMenu,
  type DropdownEntry,
  type DropdownItem,
} from "miuix-web";
```

## Basic Usage

Wrap a single `DropdownEntry` to render a basic dropdown menu row:

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const entry: DropdownEntry = {
  items: ["Option 1", "Option 2", "Option 3"].map((text, index) => ({
    text,
    selected: selectedIndex === index,
    onClick: () => setSelectedIndex(index),
  })),
};

<Scaffold>
  <OverlayDropdownMenu
    title="Dropdown Menu"
    entry={entry}
  />
</Scaffold>
```

## Grouped Menu

Pass a `DropdownEntry[]` to render multiple groups separated by dividers. By default, `collapseOnSelection` is `entries.length <= 1`, so multi-group menus stay open after each selection.

```tsx
const [sizeIndex, setSizeIndex] = useState(0);
const [colorIndex, setColorIndex] = useState(0);
const entries: DropdownEntry[] = [
  {
    items: ["Small", "Medium"].map((text, index) => ({
      text,
      selected: sizeIndex === index,
      onClick: () => setSizeIndex(index),
    })),
  },
  {
    items: ["Red", "Green", "Blue"].map((text, index) => ({
      text,
      selected: colorIndex === index,
      onClick: () => setColorIndex(index),
    })),
  },
];

<Scaffold>
  <OverlayDropdownMenu
    title="Grouped Menu"
    entries={entries}
    collapseOnSelection={false}
  />
</Scaffold>
```

## Multi Select

Selection state lives on `DropdownItem.selected`, so multiple items can be selected simultaneously by toggling each item's value from `onClick`.

```tsx
const [selected, setSelected] = useState<string[]>(["A1", "B2"]);
const toggle = (text: string) =>
  setSelected((prev) =>
    prev.includes(text) ? prev.filter((x) => x !== text) : [...prev, text],
  );

const entries: DropdownEntry[] = [
  {
    items: ["A1", "A2"].map((text) => ({
      text,
      selected: selected.includes(text),
      onClick: () => toggle(text),
    })),
  },
  {
    items: ["B1", "B2", "B3"].map((text) => ({
      text,
      selected: selected.includes(text),
      onClick: () => toggle(text),
    })),
  },
];

<Scaffold>
  <OverlayDropdownMenu
    title="Multi Select Menu"
    entries={entries}
    collapseOnSelection={false}
  />
</Scaffold>
```

## Observe Expanded State

```tsx
const [expanded, setExpanded] = useState(false);
const entry: DropdownEntry = {
  items: ["Option 1", "Option 2", "Option 3"].map((text) => ({ text })),
};

<Scaffold>
  <OverlayDropdownMenu
    title="Observe Expanded"
    summary={expanded ? "Expanded" : "Collapsed"}
    entry={entry}
    onExpandedChange={setExpanded}
  />
</Scaffold>
```

## Component States

### Disabled State

```tsx
<OverlayDropdownMenu
  title="Disabled Menu"
  summary="This menu is currently unavailable"
  entry={{ items: [{ text: "Option 1" }] }}
  enabled={false}
/>
```

The menu is also implicitly disabled when no `DropdownEntry` contains any items.

## Properties

### OverlayDropdownMenu Properties (Entries Overload)

| Property Name        | Type                         | Description                                                                                                                                                                  | Default Value (Web)                       | Upstream Value                        | Required |
| -------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------- | -------- |
| entries              | `DropdownEntry[]`            | Dropdown entry groups separated by dividers                                                                                                                                  | `undefined` (or `entry` / `items`)        | `-`                                   | Yes      |
| title                | `string`                     | Title of the menu row                                                                                                                                                        | `-`                                       | `-`                                   | Yes      |
| titleColor           | `BasicComponentColors`       | Title text color configuration                                                                                                                                               | `BasicComponentDefaults.titleColor()`     | `BasicComponentDefaults.titleColor()` | No       |
| summary              | `string`                     | Summary description of the menu                                                                                                                                              | `undefined`                               | `null`                                | No       |
| summaryColor         | `BasicComponentColors`       | Summary text color configuration                                                                                                                                             | `BasicComponentDefaults.summaryColor()`   | `BasicComponentDefaults.summaryColor()` | No     |
| dropdownColors       | `DropdownColors`             | Color configuration for dropdown items                                                                                                                                       | `DropdownDefaults.dropdownColors()`       | `DropdownDefaults.dropdownColors()`   | No       |
| startAction          | `ReactNode`                  | Custom start side content                                                                                                                                                    | `undefined`                               | `null`                                | No       |
| bottomAction         | `ReactNode`                  | Custom bottom side content                                                                                                                                                   | `undefined`                               | `null`                                | No       |
| insideMargin         | `CSSProperties["padding"]`   | Internal content padding                                                                                                                                                     | `BasicComponentDefaults.InsideMargin`     | `BasicComponentDefaults.InsideMargin` | No       |
| maxHeight            | `number`                     | Maximum height of the dropdown popup                                                                                                                                         | `undefined`                               | `null`                                | No       |
| enabled              | `boolean`                    | Whether component is interactive                                                                                                                                             | `true`                                    | `true`                                | No       |
| renderInRootScaffold | `boolean`                    | Whether to render the popup in the root (outermost) Scaffold. When true, the popup covers the full screen. When false, it renders within the current Scaffold's bounds with position compensation | `true` | `true` | No |
| collapseOnSelection  | `boolean`                    | Whether to close the popup after each selection                                                                                                                              | `entries.length <= 1`                     | `entries.size <= 1`                   | No       |
| onExpandedChange     | `(expanded: boolean) => void` | Callback when the expanded state changes                                                                                                                                    | `undefined`                               | `null`                                | No       |
| className            | `string`                     | CSS classes applied to the component                                                                                                                                         | `undefined`                               | `Modifier`                            | No       |
| style                | `CSSProperties`              | Inline styles applied to the component                                                                                                                                       | `undefined`                               | `Modifier`                            | No       |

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
