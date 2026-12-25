# OverlayDropdownPreference

`OverlayDropdownPreference` is a dropdown menu component in Miuix that provides a title, summary, and a list of dropdown options. It supports click interaction and is commonly used in option settings and list selections.

> **Sample Preview:** [Upstream `OverlayDropdownPreference` Live Demo](https://compose-miuix-ui.github.io/miuix/components/extended/overlaydropdownpreference) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Danger — Prerequisite:**
> On upstream Compose, this component depends on `Scaffold` providing `MiuixPopupHost` to render popup content. It must be used within `Scaffold`, otherwise popup content will not render correctly.

## Import

```tsx
import {
  OverlayDropdownPreference,
  type DropdownEntry,
  type DropdownItem,
} from "miuix-web";
```

## Basic Usage

The OverlayDropdownPreference component provides basic dropdown menu functionality:

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const options = ["Option 1", "Option 2", "Option 3"];

<Scaffold>
  <OverlayDropdownPreference
    title="Dropdown Menu"
    items={options}
    selectedIndex={selectedIndex}
    onSelectedIndexChange={setSelectedIndex}
  />
</Scaffold>
```

## Dropdown with Summary

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const options = ["中文", "English", "日本語"];

<Scaffold>
  <OverlayDropdownPreference
    title="Language Settings"
    summary="Choose your preferred language"
    items={options}
    selectedIndex={selectedIndex}
    onSelectedIndexChange={setSelectedIndex}
  />
</Scaffold>
```

## Observe Expanded State

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const [expanded, setExpanded] = useState(false);
const options = ["Option 1", "Option 2", "Option 3"];

<Scaffold>
  <OverlayDropdownPreference
    title="Dropdown Menu"
    summary={expanded ? "Expanded" : "Collapsed"}
    items={options}
    selectedIndex={selectedIndex}
    onExpandedChange={setExpanded}
    onSelectedIndexChange={setSelectedIndex}
  />
</Scaffold>
```

## Custom Entries

Use `DropdownEntry` and `DropdownItem` when individual dropdown items need extra state, such as selection, callbacks, or disabling a specific option.

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const entry: DropdownEntry = {
  items: [
    { text: "Option 1", selected: selectedIndex === 0, onClick: () => setSelectedIndex(0) },
    { text: "Option 2", enabled: false },
    { text: "Option 3", selected: selectedIndex === 2, onClick: () => setSelectedIndex(2) },
  ],
};

<Scaffold>
  <OverlayDropdownPreference
    title="Dropdown Menu"
    entry={entry}
  />
</Scaffold>
```

Disabled dropdown items are not clickable and their text and selected indicator use the disabled color.

## Grouped Dropdown

Use `entries` to show multiple dropdown groups separated by dividers. Each item keeps its own selected state and click callback.

```tsx
const [firstSelectedIndex, setFirstSelectedIndex] = useState(0);
const [secondSelectedIndex, setSecondSelectedIndex] = useState(0);
const entries: DropdownEntry[] = [
  {
    items: ["Small", "Medium"].map((text, index) => ({
      text,
      selected: firstSelectedIndex === index,
      onClick: () => setFirstSelectedIndex(index),
    })),
  },
  {
    items: ["Red", "Green", "Blue"].map((text, index) => ({
      text,
      selected: secondSelectedIndex === index,
      onClick: () => setSecondSelectedIndex(index),
    })),
  },
];

<Scaffold>
  <OverlayDropdownPreference
    title="Grouped Dropdown"
    entries={entries}
    collapseOnSelection={false}
  />
</Scaffold>
```

For the `entries` overload, `collapseOnSelection` controls whether the popup closes after an item is selected. It defaults to `entries.length <= 1`, so a single group closes after selection while multiple groups stay open for consecutive changes.

## Multi Select

Because selection state lives on `DropdownItem`, multiple items can be selected by keeping a set of selected values and toggling each item from `onClick`.

```tsx
const [selectedItems, setSelectedItems] = useState<string[]>(["A1", "B2"]);
const toggle = (text: string) =>
  setSelectedItems((prev) =>
    prev.includes(text) ? prev.filter((x) => x !== text) : [...prev, text],
  );

const entries: DropdownEntry[] = [
  {
    items: ["A1", "A2"].map((text) => ({
      text,
      selected: selectedItems.includes(text),
      onClick: () => toggle(text),
    })),
  },
  {
    items: ["B1", "B2", "B3"].map((text) => ({
      text,
      selected: selectedItems.includes(text),
      onClick: () => toggle(text),
    })),
  },
];

<Scaffold>
  <OverlayDropdownPreference
    title="Multi Select Dropdown"
    entries={entries}
    collapseOnSelection={false}
  />
</Scaffold>
```

## Component States

### Disabled State

```tsx
<OverlayDropdownPreference
  title="Disabled Dropdown"
  summary="This dropdown menu is currently unavailable"
  items={["Option 1"]}
  selectedIndex={0}
  onSelectedIndexChange={() => {}}
  enabled={false}
/>
```

## Properties

### OverlayDropdownPreference Properties

| Property Name         | Type                         | Description                                                                                                                                                                  | Default Value (Web)                       | Upstream Value                        | Required |
| --------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------- | -------- |
| items                 | `Array<string \| DropdownOption>` | List of dropdown options                                                                                                                                                | `undefined` (or `entry` / `entries`)      | `-`                                   | Yes      |
| selectedIndex         | `number`                     | Index of currently selected item                                                                                                                                             | `0`                                       | `-`                                   | Yes      |
| title                 | `string`                     | Title of the dropdown menu                                                                                                                                                   | `-`                                       | `-`                                   | Yes      |
| titleColor            | `BasicComponentColors`       | Title text color configuration                                                                                                                                               | `BasicComponentDefaults.titleColor()`     | `BasicComponentDefaults.titleColor()` | No       |
| summary               | `string`                     | Summary description of dropdown                                                                                                                                              | `undefined`                               | `null`                                | No       |
| summaryColor          | `BasicComponentColors`       | Summary text color configuration                                                                                                                                             | `BasicComponentDefaults.summaryColor()`   | `BasicComponentDefaults.summaryColor()` | No     |
| dropdownColors        | `DropdownColors`             | Color configuration for dropdown                                                                                                                                             | `DropdownDefaults.dropdownColors()`       | `DropdownDefaults.dropdownColors()`   | No       |
| startAction           | `ReactNode`                  | Custom start side content                                                                                                                                                    | `undefined`                               | `null`                                | No       |
| bottomAction          | `ReactNode`                  | Custom bottom side content                                                                                                                                                   | `undefined`                               | `null`                                | No       |
| insideMargin          | `CSSProperties["padding"]`   | Internal content padding                                                                                                                                                     | `BasicComponentDefaults.InsideMargin`     | `BasicComponentDefaults.InsideMargin` | No       |
| maxHeight             | `number`                     | Maximum height of dropdown menu                                                                                                                                              | `undefined`                               | `null`                                | No       |
| enabled               | `boolean`                    | Whether component is interactive                                                                                                                                             | `true`                                    | `true`                                | No       |
| showValue             | `boolean`                    | Whether to show selected value                                                                                                                                               | `true`                                    | `true`                                | No       |
| renderInRootScaffold  | `boolean`                    | Whether to render the popup in the root (outermost) Scaffold. When true, the popup covers the full screen. When false, it renders within the current Scaffold's bounds with position compensation | `true` | `true` | No |
| onExpandedChange      | `(expanded: boolean) => void` | Callback when expanded state changes                                                                                                                                        | `undefined`                               | `null`                                | No       |
| onSelectedIndexChange | `(index: number) => void`    | Callback when selection changes                                                                                                                                              | `undefined`                               | `-`                                   | No       |
| className             | `string`                     | CSS classes applied to the component                                                                                                                                         | `undefined`                               | `Modifier`                            | No       |
| style                 | `CSSProperties`              | Inline styles applied to the component                                                                                                                                       | `undefined`                               | `Modifier`                            | No       |

### Entry Overload Properties

| Property Name       | Type            | Description                                | Default Value (Web) | Upstream Value | Required |
| ------------------- | --------------- | ------------------------------------------ | ------------------- | -------------- | -------- |
| entry               | `DropdownEntry` | Single dropdown entry group                | `-`                 | `-`            | Yes      |
| collapseOnSelection | `boolean`       | Whether to close the popup after selection | `true`              | `true`         | No       |

### Grouped Entries Overload Properties

| Property Name        | Type              | Description                                      | Default Value (Web)   | Upstream Value    | Required |
| -------------------- | ----------------- | ------------------------------------------------ | --------------------- | ----------------- | -------- |
| entries              | `DropdownEntry[]` | Dropdown entry groups separated by dividers      | `-`                   | `-`               | Yes      |
| collapseOnSelection  | `boolean`         | Whether to close the popup after each selection  | `entries.length <= 1` | `entries.size <= 1` | No     |
| renderInRootScaffold | `boolean`         | Whether to render the popup in the root Scaffold | `true`                | `true`            | No       |

### DropdownEntry Properties

| Property Name | Type             | Description                                                                                            | Default Value (Web) | Upstream Value | Required |
| ------------- | ---------------- | ------------------------------------------------------------------------------------------------------ | ------------------- | -------------- | -------- |
| items         | `DropdownItem[]` | Items shown in this dropdown group                                                                     | `-`                 | `-`            | Yes      |
| enabled       | `boolean`        | Whether this group is enabled. False disables all items; true still respects each item's enabled state | `true`              | `true`         | No       |

Group titles are reserved for future use. The original MIUI dropdown style currently has no matching group-title presentation, so the `title` field is not exposed yet.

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
