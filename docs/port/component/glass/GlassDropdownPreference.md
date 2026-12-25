# GlassDropdownPreference

`GlassDropdownPreference` is a preference row with a glass dropdown. It manages expansion and dismissal; selection state, disabled options and click callbacks live on `DropdownEntry` and `DropdownItem`.

> **Sample Preview:** [Upstream `GlassDropdownPreference` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glassdropdownpreference) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Danger — Prerequisite:**
> On upstream Compose, this component depends on `Scaffold` providing `MiuixPopupHost` to render popup content. It must be used within `Scaffold`, otherwise popup content will not render correctly.

> **Warning — Background Sampling:**
> When using background sampling on upstream Compose, `backdrop` must record opaque content behind the component and exclude the glass surface that samples it. See [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass#background-sampling) for setup.

## Import

```tsx
import {
  GlassDropdownPreference,
  type DropdownEntry,
} from "miuix-web";
```

## Basic Usage

```tsx
const items = ["Verbose", "Debug", "Info", "Warn", "Error"];
const [selectedIndex, setSelectedIndex] = useState(2);

<Scaffold>
  <GlassDropdownPreference
    title="Log level"
    summary="Choose which messages to record"
    items={items}
    selectedIndex={selectedIndex}
    onSelectedIndexChange={setSelectedIndex}
  />
</Scaffold>
```

## Custom Entries

Pass a single `DropdownEntry` when items need their own selection state, click callbacks, summary, icon, or enabled flag. The row shows the first selected item as its value. Item clicks invoke `DropdownItem.onClick` and close the popup by default; set `collapseOnSelection = false` to keep it open.

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const entry: DropdownEntry = {
  items: [
    { text: "Option 1", selected: selectedIndex === 0, onClick: () => setSelectedIndex(0) },
    { text: "Option 2", enabled: false },
    { text: "Option 3", summary: "Supporting text", selected: selectedIndex === 2, onClick: () => setSelectedIndex(2) },
  ],
};

<Scaffold>
  <GlassDropdownPreference
    title="Custom Entry"
    entry={entry}
  />
</Scaffold>
```

`DropdownEntry.enabled = false` disables all items in that group. `DropdownItem.enabled = false` disables one item. Disabled items ignore clicks and use the disabled color.

## Grouped Dropdown

Pass `entries` to show several entry groups separated by dividers. Each item keeps its own selected state and click callback. The grouped overload closes after a click when there is at most one group; pass `collapseOnSelection` explicitly for other behavior.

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

<GlassDropdownPreference
  title="Grouped Dropdown"
  entries={entries}
  collapseOnSelection={false}
/>
```

## Multi Select

Selection lives on each `DropdownItem`, so several items can be marked selected at once. Keep a set of selected values and toggle it from each item's `onClick`.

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

<GlassDropdownPreference
  title="Multi Select"
  entries={entries}
  collapseOnSelection={false}
/>
```

## Component States

- **Collapsed**: Shows the selected value and arrow; `showValue = false` hides only the value.
- **Expanded**: For the string-list overload, selecting an option calls `onSelectedIndexChange` and closes the menu; update `selectedIndex` in the callback. For `entry` and `entries`, selecting an option calls the item's `onClick` and closes the menu when `collapseOnSelection` is true.
- **Disabled**: `enabled = false` or no non-empty entries prevents opening and closes an open popup. Disabled entries or items ignore clicks and use the disabled color.
- **No selection**: An out-of-range `selectedIndex` or entries without a selected item show no selected value or tick.
- **Grouped**: Groups are separated by dividers; empty groups are skipped.

## Properties

### GlassDropdownPreference Properties

| Property Name         | Type                         | Description                                                         | Default Value (Web)                       | Upstream Value                        | Required |
| --------------------- | ---------------------------- | ------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------- | -------- |
| onSelectedIndexChange | `(index: number) => void`    | Called with the selected option index; the caller updates selection | `undefined`                               | `-`                                   | Yes      |
| items                 | `Array<string \| DropdownOption>` | Available options; an empty list disables the preference       | `[]`                                      | `-`                                   | Yes      |
| selectedIndex         | `number`                     | Selected option index; out-of-range values show no selection        | `0`                                       | `-`                                   | Yes      |
| title                 | `string`                     | Preference title                                                    | `-`                                       | `-`                                   | Yes      |
| enabled               | `boolean`                    | Whether the row can open the popup; also requires non-empty options | `true`                                    | `true`                                | No       |
| showValue             | `boolean`                    | Display the selected value beside the arrow                         | `true`                                    | `true`                                | No       |
| renderInRootScaffold  | `boolean`                    | Use the outermost Scaffold; false uses the current Scaffold         | `true`                                    | `true`                                | No       |
| titleColor            | `BasicComponentColors`       | Enabled and disabled title colors                                   | `BasicComponentDefaults.titleColor()`     | `BasicComponentDefaults.titleColor()` | No       |
| summary               | `string`                     | Supporting text beneath the title                                   | `undefined`                               | `null`                                | No       |
| summaryColor          | `BasicComponentColors`       | Enabled and disabled summary colors                                 | `BasicComponentDefaults.summaryColor()`   | `BasicComponentDefaults.summaryColor()` | No     |
| startAction           | `ReactNode`                  | Leading content                                                     | `undefined`                               | `null`                                | No       |
| bottomAction          | `ReactNode`                  | Content below the row                                               | `undefined`                               | `null`                                | No       |
| insideMargin          | `CSSProperties["padding"]`   | Row content padding                                                 | `BasicComponentDefaults.InsideMargin`     | `BasicComponentDefaults.InsideMargin` | No       |
| onExpandedChange      | `(expanded: boolean) => void` | Reports target expansion changes, not animation completion         | `undefined`                               | `null`                                | No       |
| className             | `string`                     | Additional CSS classes applied to the preference row                | `undefined`                               | `Modifier`                            | No       |
| style                 | `CSSProperties`              | Inline styles applied to the preference row                         | `undefined`                               | `Modifier`                            | No       |

### Entry Overload Properties

| Property Name       | Type            | Description                                            | Default Value (Web) | Upstream Value | Required |
| ------------------- | --------------- | ------------------------------------------------------ | ------------------- | -------------- | -------- |
| entry               | `DropdownEntry` | Single entry group supplying items, selected state and callbacks | `-`      | `-`            | Yes      |
| collapseOnSelection | `boolean`       | Whether a click dismisses the popup                    | `true`              | `true`         | No       |

### Grouped Entries Overload Properties

| Property Name       | Type              | Description                                                  | Default Value (Web)   | Upstream Value      | Required |
| ------------------- | ----------------- | ------------------------------------------------------------ | --------------------- | ------------------- | -------- |
| entries             | `DropdownEntry[]` | Entry groups separated by dividers; empty groups are skipped | `-`                   | `-`                 | Yes      |
| collapseOnSelection | `boolean`         | Whether a click dismisses the popup                          | `entries.length <= 1` | `entries.size <= 1` | No       |

See [shared popup defaults](./GlassPopup.md#glasspopupdefaults-object) for sizing and appearance options.

## Advanced Usage

### Observing Expansion

Use `onExpandedChange` to update supporting text or coordinate nearby UI:

```tsx
const [expanded, setExpanded] = useState(false);

<GlassDropdownPreference
  title="Log level"
  summary={expanded ? "Choose a level" : "Choose which messages to record"}
  items={items}
  selectedIndex={selectedIndex}
  onSelectedIndexChange={setSelectedIndex}
  onExpandedChange={setExpanded}
/>
```
