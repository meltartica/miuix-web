# WindowSpinnerPreference

`WindowSpinnerPreference` is a dropdown selector component in Miuix that provides titles, summaries, and a list of options with icons and text. It renders at the window level without needing a `Scaffold` host, making it suitable for use cases where `Scaffold` is not available or desired.

> **Sample Preview:** [Upstream `WindowSpinnerPreference` Live Demo](https://compose-miuix-ui.github.io/miuix/components/extended/windowspinnerpreference) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Tip — Note:**
> This component does not rely on `Scaffold` and can be used in any component scope.

## Import

```tsx
import {
  WindowSpinnerPreference,
  type DropdownEntry,
  type DropdownItem,
} from "miuix-web";
```

## Basic Usage

The WindowSpinnerPreference component provides basic dropdown selector functionality:

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const options: DropdownItem[] = [
  { text: "Option 1" },
  { text: "Option 2" },
  { text: "Option 3" },
];

<WindowSpinnerPreference
  title="Dropdown Selector"
  items={options}
  selectedIndex={selectedIndex}
  onSelectedIndexChange={setSelectedIndex}
/>
```

## Options with Icons and Summaries

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const options: DropdownItem[] = [
  {
    icon: <span className="h-4 w-4 rounded-[6px] bg-[#FF5B29] mr-3 inline-block" />,
    text: "Red Theme",
    summary: "Energetic Red",
  },
  {
    icon: <span className="h-4 w-4 rounded-[6px] bg-[#3482FF] mr-3 inline-block" />,
    text: "Blue Theme",
    summary: "Calm Blue",
  },
];

<WindowSpinnerPreference
  title="Menu"
  items={options}
  selectedIndex={selectedIndex}
  onSelectedIndexChange={setSelectedIndex}
/>
```

## Component State

### Disabled State

```tsx
<WindowSpinnerPreference
  title="Disabled Spinner"
  summary="This spinner is currently unavailable"
  items={[{ text: "Option 1" }]}
  selectedIndex={0}
  onSelectedIndexChange={() => {}}
  enabled={false}
/>
```

## Dialog Mode

When `dialogButtonString` is provided, clicking the preference opens a dialog instead of a dropdown popup:

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const options: DropdownItem[] = [
  { text: "Option 1" },
  { text: "Option 2" },
  { text: "Option 3" },
];

<WindowSpinnerPreference
  title="Dialog Mode"
  dialogButtonString="Cancel"
  items={options}
  selectedIndex={selectedIndex}
  onSelectedIndexChange={setSelectedIndex}
/>
```

## Grouped Options

Use `DropdownEntry` when you need a custom item list with selected states, disabled items, item callbacks, icons, or summaries. Use `entries` to show multiple option groups separated by dividers.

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

<WindowSpinnerPreference
  title="Grouped Selector"
  entries={entries}
  collapseOnSelection={false}
/>
```

For the `entries` overload, `collapseOnSelection` controls whether the popup closes after an item is selected. It defaults to `entries.length <= 1`, so a single group closes after selection while multiple groups stay open for consecutive changes. The same `entry` and `entries` overloads are also available in dialog mode by providing `dialogButtonString`.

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

<WindowSpinnerPreference
  title="Multi Select Selector"
  entries={entries}
  collapseOnSelection={false}
/>
```

## Observe Expanded State

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const [expanded, setExpanded] = useState(false);
const options: DropdownItem[] = [
  { text: "Option A" },
  { text: "Option B" },
  { text: "Option C" },
];

<WindowSpinnerPreference
  title="Dropdown Selector"
  summary={expanded ? "Expanded" : "Collapsed"}
  items={options}
  selectedIndex={selectedIndex}
  onExpandedChange={setExpanded}
  onSelectedIndexChange={setSelectedIndex}
/>
```

## Properties

### WindowSpinnerPreference Properties (Popup Mode)

| Property Name         | Type                         | Description                          | Default Value (Web)                       | Upstream Value                        | Required |
| --------------------- | ---------------------------- | ------------------------------------ | ----------------------------------------- | ------------------------------------- | -------- |
| items                 | `Array<string \| SpinnerEntry \| DropdownItem>` | List of dropdown items    | `undefined` (or `entry` / `entries`)      | `-`                                   | Yes      |
| selectedIndex         | `number`                     | Index of currently selected item     | `0`                                       | `-`                                   | Yes      |
| title                 | `string`                     | Title of the spinner                 | `-`                                       | `-`                                   | Yes      |
| titleColor            | `BasicComponentColors`       | Title text color configuration       | `BasicComponentDefaults.titleColor()`     | `BasicComponentDefaults.titleColor()` | No       |
| summary               | `string`                     | Summary description                  | `undefined`                               | `null`                                | No       |
| summaryColor          | `BasicComponentColors`       | Summary text color configuration     | `BasicComponentDefaults.summaryColor()`   | `BasicComponentDefaults.summaryColor()` | No     |
| spinnerColors         | `DropdownColors`             | Color configuration for spinner      | `DropdownDefaults.dropdownColors()`       | `DropdownDefaults.dropdownColors()`   | No       |
| startAction           | `ReactNode`                  | Custom start side content            | `undefined`                               | `null`                                | No       |
| bottomAction          | `ReactNode`                  | Custom bottom side content           | `undefined`                               | `null`                                | No       |
| insideMargin          | `CSSProperties["padding"]`   | Internal content padding             | `BasicComponentDefaults.InsideMargin`     | `BasicComponentDefaults.InsideMargin` | No       |
| maxHeight             | `number`                     | Maximum height of popup              | `undefined`                               | `null`                                | No       |
| enabled               | `boolean`                    | Whether component is interactive     | `true`                                    | `true`                                | No       |
| showValue             | `boolean`                    | Whether to show the selected value   | `true`                                    | `true`                                | No       |
| onExpandedChange      | `(expanded: boolean) => void` | Callback when expanded state changes | `undefined`                              | `null`                                | No       |
| onSelectedIndexChange | `(index: number) => void`    | Selection change callback            | `undefined`                               | `-`                                   | No       |
| className             | `string`                     | CSS classes applied to component     | `undefined`                               | `Modifier`                            | No       |
| style                 | `CSSProperties`              | Inline styles applied to component   | `undefined`                               | `Modifier`                            | No       |

### Entry Overload Properties

| Property Name       | Type            | Description                                | Default Value (Web) | Upstream Value | Required |
| ------------------- | --------------- | ------------------------------------------ | ------------------- | -------------- | -------- |
| entry               | `DropdownEntry` | Single dropdown entry group                | `-`                 | `-`            | Yes      |
| collapseOnSelection | `boolean`       | Whether to close the popup after selection | `true`              | `true`         | No       |

### Grouped Entries Overload Properties

| Property Name       | Type              | Description                                     | Default Value (Web)   | Upstream Value      | Required |
| ------------------- | ----------------- | ----------------------------------------------- | --------------------- | ------------------- | -------- |
| entries             | `DropdownEntry[]` | Dropdown entry groups separated by dividers     | `-`                   | `-`                 | Yes      |
| collapseOnSelection | `boolean`         | Whether to close the popup after each selection | `entries.length <= 1` | `entries.size <= 1` | No       |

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
