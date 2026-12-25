# OverlaySpinnerPreference

`OverlaySpinnerPreference` is a dropdown selector component in Miuix that provides titles, summaries, and a list of options with icons and text. It supports click interaction and various display modes, commonly used in option settings with visual aids. This component is similar to `OverlayDropdownPreference` but offers richer functionality and interaction experience.

> **Sample Preview:** [Upstream `OverlaySpinnerPreference` Live Demo](https://compose-miuix-ui.github.io/miuix/components/extended/overlayspinnerpreference) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Danger — Prerequisite:**
> On upstream Compose, this component depends on `Scaffold` providing `MiuixPopupHost` to render popup content. It must be used within `Scaffold`, otherwise popup content will not render correctly.

## Import

```tsx
import {
  OverlaySpinnerPreference,
  type DropdownEntry,
  type DropdownItem,
} from "miuix-web";
```

## Basic Usage

The OverlaySpinnerPreference component provides basic dropdown selector functionality:

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const options: DropdownItem[] = [
  { text: "Option 1" },
  { text: "Option 2" },
  { text: "Option 3" },
];

<Scaffold>
  <OverlaySpinnerPreference
    title="Dropdown Selector"
    items={options}
    selectedIndex={selectedIndex}
    onSelectedIndexChange={setSelectedIndex}
  />
</Scaffold>
```

## Options with Icons and Summaries

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const options: DropdownItem[] = [
  {
    icon: <span className="h-4 w-4 rounded-[6px] bg-[#FF5B29] mr-3 inline-block" />,
    text: "Red Theme",
    summary: "Vibrant red",
  },
  {
    icon: <span className="h-4 w-4 rounded-[6px] bg-[#3482FF] mr-3 inline-block" />,
    text: "Blue Theme",
    summary: "Calm blue",
  },
  {
    icon: <span className="h-4 w-4 rounded-[6px] bg-[#36D167] mr-3 inline-block" />,
    text: "Green Theme",
    summary: "Fresh green",
  },
  {
    icon: <span className="h-4 w-4 rounded-[6px] bg-[#FFB21D] mr-3 inline-block" />,
    text: "Yellow Theme",
    summary: "Bright yellow",
  },
];

<Scaffold>
  <OverlaySpinnerPreference
    title="Function Selection"
    summary="Choose the action you want to perform"
    items={options}
    selectedIndex={selectedIndex}
    onSelectedIndexChange={setSelectedIndex}
  />
</Scaffold>
```

## Component States

### Disabled State

```tsx
<OverlaySpinnerPreference
  title="Disabled Selector"
  summary="This selector is currently unavailable"
  items={[{ text: "Option 1" }]}
  selectedIndex={0}
  onSelectedIndexChange={() => {}}
  enabled={false}
/>
```

## Dialog Mode

OverlaySpinnerPreference also supports dialog mode, suitable for displaying a larger number of options or when a more prominent selection interface is needed. This mode can be activated by providing the `dialogButtonString` parameter.

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const options: DropdownItem[] = [
  { text: "Option 1" },
  { text: "Option 2" },
  { text: "Option 3" },
];

<Scaffold>
  <OverlaySpinnerPreference
    title="Dialog Mode"
    dialogButtonString="Cancel"
    items={options}
    selectedIndex={selectedIndex}
    onSelectedIndexChange={setSelectedIndex}
  />
</Scaffold>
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

<Scaffold>
  <OverlaySpinnerPreference
    title="Grouped Selector"
    entries={entries}
    collapseOnSelection={false}
  />
</Scaffold>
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

<Scaffold>
  <OverlaySpinnerPreference
    title="Multi Select Selector"
    entries={entries}
    collapseOnSelection={false}
  />
</Scaffold>
```

## Observe Expanded State

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const [expanded, setExpanded] = useState(false);
const options: DropdownItem[] = [
  { text: "Option 1" },
  { text: "Option 2" },
  { text: "Option 3" },
];

<Scaffold>
  <OverlaySpinnerPreference
    title="Dropdown Selector"
    summary={expanded ? "Expanded" : "Collapsed"}
    items={options}
    selectedIndex={selectedIndex}
    onExpandedChange={setExpanded}
    onSelectedIndexChange={setSelectedIndex}
  />
</Scaffold>
```

## Properties

### OverlaySpinnerPreference Properties (Dropdown Mode)

| Property Name         | Type                         | Description                          | Default Value (Web)                       | Upstream Value                        | Required |
| --------------------- | ---------------------------- | ------------------------------------ | ----------------------------------------- | ------------------------------------- | -------- |
| items                 | `Array<string \| SpinnerEntry \| DropdownItem>` | Options list              | `undefined` (or `entry` / `entries`)      | `-`                                   | Yes      |
| selectedIndex         | `number`                     | Current selected item index          | `0`                                       | `-`                                   | Yes      |
| title                 | `string`                     | Selector title                       | `-`                                       | `-`                                   | Yes      |
| titleColor            | `BasicComponentColors`       | Title text color config              | `BasicComponentDefaults.titleColor()`     | `BasicComponentDefaults.titleColor()` | No       |
| summary               | `string`                     | Selector description                 | `undefined`                               | `null`                                | No       |
| summaryColor          | `BasicComponentColors`       | Summary text color config            | `BasicComponentDefaults.summaryColor()`   | `BasicComponentDefaults.summaryColor()` | No     |
| spinnerColors         | `DropdownColors`             | Color configuration for spinner      | `DropdownDefaults.dropdownColors()`       | `DropdownDefaults.dropdownColors()`   | No       |
| startAction           | `ReactNode`                  | Custom start side content            | `undefined`                               | `null`                                | No       |
| bottomAction          | `ReactNode`                  | Custom bottom side content           | `undefined`                               | `null`                                | No       |
| insideMargin          | `CSSProperties["padding"]`   | Internal content padding             | `BasicComponentDefaults.InsideMargin`     | `BasicComponentDefaults.InsideMargin` | No       |
| maxHeight             | `number`                     | Maximum dropdown height              | `undefined`                               | `null`                                | No       |
| enabled               | `boolean`                    | Interactive state                    | `true`                                    | `true`                                | No       |
| showValue             | `boolean`                    | Show current selected value          | `true`                                    | `true`                                | No       |
| renderInRootScaffold  | `boolean`                    | Whether to render the popup in the root (outermost) Scaffold. When true, the popup covers the full screen. When false, it renders within the current Scaffold's bounds with position compensation | `true` | `true` | No |
| onExpandedChange      | `(expanded: boolean) => void` | Callback when expanded state changes | `undefined`                              | `null`                                | No       |
| onSelectedIndexChange | `(index: number) => void`    | Selection change callback            | `undefined`                               | `-`                                   | No       |
| className             | `string`                     | Component CSS classes                | `undefined`                               | `Modifier`                            | No       |
| style                 | `CSSProperties`              | Component inline styles              | `undefined`                               | `Modifier`                            | No       |

### Entry Overload Properties

| Property Name       | Type            | Description                                | Default Value (Web) | Upstream Value | Required |
| ------------------- | --------------- | ------------------------------------------ | ------------------- | -------------- | -------- |
| entry               | `DropdownEntry` | Single dropdown entry group                | `-`                 | `-`            | Yes      |
| collapseOnSelection | `boolean`       | Whether to close the popup after selection | `true`              | `true`         | No       |

### Grouped Entries Overload Properties

| Property Name        | Type              | Description                                      | Default Value (Web)   | Upstream Value      | Required |
| -------------------- | ----------------- | ------------------------------------------------ | --------------------- | ------------------- | -------- |
| entries              | `DropdownEntry[]` | Dropdown entry groups separated by dividers      | `-`                   | `-`                 | Yes      |
| collapseOnSelection  | `boolean`         | Whether to close the popup after each selection  | `entries.length <= 1` | `entries.size <= 1` | No       |
| renderInRootScaffold | `boolean`         | Whether to render the popup in the root Scaffold | `true`                | `true`              | No       |

### OverlaySpinnerPreference Properties (Dialog Mode)

| Property Name         | Type                         | Description                          | Default Value (Web)                       | Upstream Value                           | Required |
| --------------------- | ---------------------------- | ------------------------------------ | ----------------------------------------- | ---------------------------------------- | -------- |
| items                 | `Array<string \| SpinnerEntry \| DropdownItem>` | Options list              | `undefined`                               | `-`                                      | Yes      |
| selectedIndex         | `number`                     | Current selected item index          | `0`                                       | `-`                                      | Yes      |
| title                 | `string`                     | Selector title                       | `-`                                       | `-`                                      | Yes      |
| dialogButtonString    | `string`                     | Dialog bottom button text            | `undefined` (activates dialog mode)       | `-`                                      | Yes      |
| titleColor            | `BasicComponentColors`       | Title text color config              | `BasicComponentDefaults.titleColor()`     | `BasicComponentDefaults.titleColor()`    | No       |
| summary               | `string`                     | Selector description                 | `undefined`                               | `null`                                   | No       |
| summaryColor          | `BasicComponentColors`       | Summary text color config            | `BasicComponentDefaults.summaryColor()`   | `BasicComponentDefaults.summaryColor()`  | No       |
| spinnerColors         | `DropdownColors`             | Color configuration for spinner      | `DropdownDefaults.dropdownColors()`       | `DropdownDefaults.dialogDropdownColors()` | No      |
| startAction           | `ReactNode`                  | Custom start side content            | `undefined`                               | `null`                                   | No       |
| bottomAction          | `ReactNode`                  | Custom bottom side content           | `undefined`                               | `null`                                   | No       |
| insideMargin          | `CSSProperties["padding"]`   | Internal content padding             | `BasicComponentDefaults.InsideMargin`     | `BasicComponentDefaults.InsideMargin`    | No       |
| enabled               | `boolean`                    | Interactive state                    | `true`                                    | `true`                                   | No       |
| showValue             | `boolean`                    | Show current selected value          | `true`                                    | `true`                                   | No       |
| renderInRootScaffold  | `boolean`                    | Whether to render the dialog in the root (outermost) Scaffold. When true, the dialog covers the full screen. When false, it renders within the current Scaffold's bounds | `true` | `true` | No |
| onExpandedChange      | `(expanded: boolean) => void` | Callback when expanded state changes | `undefined`                              | `null`                                   | No       |
| onSelectedIndexChange | `(index: number) => void`    | Selection change callback            | `undefined`                               | `-`                                      | No       |

### Dialog Entry Overload Properties

| Property Name       | Type            | Description                               | Default Value (Web) | Upstream Value | Required |
| ------------------- | --------------- | ----------------------------------------- | ------------------- | -------------- | -------- |
| entry               | `DropdownEntry` | Single dropdown entry group               | `-`                 | `-`            | Yes      |
| dialogButtonString  | `string`        | Dialog bottom button text                 | `-`                 | `-`            | Yes      |
| collapseOnSelection | `boolean`       | Whether to close the dialog after selection | `true`            | `true`         | No       |

### Dialog Grouped Entries Overload Properties

| Property Name        | Type              | Description                                       | Default Value (Web)   | Upstream Value      | Required |
| -------------------- | ----------------- | ------------------------------------------------- | --------------------- | ------------------- | -------- |
| entries              | `DropdownEntry[]` | Dropdown entry groups separated by dividers       | `-`                   | `-`                 | Yes      |
| dialogButtonString   | `string`          | Dialog bottom button text                         | `-`                   | `-`                 | Yes      |
| collapseOnSelection  | `boolean`         | Whether to close the dialog after each selection  | `entries.length <= 1` | `entries.size <= 1` | No       |
| renderInRootScaffold | `boolean`         | Whether to render the dialog in the root Scaffold | `true`                | `true`              | No       |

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
