# GlassDropdownPopup

`GlassDropdownPopup` is a glass dropdown menu for presenting choices from a settings row.

> **Sample Preview:** [Upstream `GlassDropdownPopup` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glassdropdownpopup) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Warning — Background Sampling:**
> When using background sampling on upstream Compose, `backdrop` must record opaque content behind the component and exclude the glass surface that samples it. See [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass#background-sampling) for setup.

## Import

```tsx
import {
  GlassDropdownPopup,
  GlassPopupItem,
  type DropdownEntry,
} from "miuix-web";
```

## Basic Usage

Place `GlassDropdownPopup` inside the settings row wrapper and control visibility with `show` (or `open`):

```tsx
const items = ["Name", "Date", "Size"];
const [selected, setSelected] = useState(0);
const [show, setShow] = useState(false);

<div className="relative">
  <div
    onClick={() => setShow(true)}
    className="flex w-full cursor-pointer justify-between p-4"
  >
    <span>Sort by</span>
    <span>{items[selected]}</span>
  </div>
  <GlassDropdownPopup
    show={show}
    onDismissRequest={() => setShow(false)}
  >
    {items.map((text, index) => (
      <GlassPopupItem
        key={text}
        text={text}
        selected={selected === index}
        onClick={() => {
          setSelected(index);
          setShow(false);
        }}
      />
    ))}
  </GlassDropdownPopup>
</div>
```

## Entries

Pass a `DropdownEntry` or a list of `DropdownEntry` groups instead of `children`. Item clicks invoke `DropdownItem.onClick` and dismiss the menu when `collapseOnSelection` is true. The `entry` overload defaults to closing; the grouped overload defaults to closing when there is at most one group.

```tsx
const entry: DropdownEntry = {
  items: ["Name", "Date", "Size"].map((text, index) => ({
    text,
    selected: selected === index,
    onClick: () => setSelected(index),
  })),
};

<GlassDropdownPopup
  entry={entry}
  show={show}
  onDismissRequest={() => setShow(false)}
/>
```

## Properties

### GlassDropdownPopup Properties

| Property Name       | Type                 | Description                                                        | Default Value (Web)                       | Upstream Value                                        | Required |
| ------------------- | -------------------- | ------------------------------------------------------------------ | ----------------------------------------- | ----------------------------------------------------- | -------- |
| show / open         | `boolean`            | Whether the panel is open                                          | `false`                                   | `-`                                                   | Yes      |
| onDismissRequest    | `() => void`         | Called for an outside tap or Escape/Back request                   | `-`                                       | `-`                                                   | Yes      |
| items               | `GlassDropdownItem[]` | Convenience items array                                           | `undefined`                               | `-`                                                   | No       |
| align               | `"start" \| "end"`   | Horizontal alignment relative to row                               | `"end"`                                   | `Alignment.End`                                       | No       |
| cornerRadius        | `number`             | Settled dropdown corner radius                                     | `GlassPopupDefaults.CornerRadius` (`24`)  | `GlassDropdownDefaults.CornerRadius` (`24.dp`)        | No       |
| collapseOnSelection | `boolean`            | Whether a click dismisses the menu                                 | `true`                                    | `true`                                                | No       |
| onDismissFinished   | `() => void`         | Called after collapse finishes following an opening                | `undefined`                               | `null`                                                | No       |
| className           | `string`             | Additional CSS classes applied to the panel                        | `undefined`                               | `Modifier`                                            | No       |
| children            | `ReactNode`          | Choice rows, usually `GlassPopupItem`s with `selected`             | `undefined`                               | `-`                                                   | No       |

### Entry Overload Properties

| Property Name       | Type            | Description                                            | Default Value (Web) | Upstream Value | Required |
| ------------------- | --------------- | ------------------------------------------------------ | ------------------- | -------------- | -------- |
| entry               | `DropdownEntry` | Single entry group supplying items and selection state | `-`                 | `-`            | Yes      |
| collapseOnSelection | `boolean`       | Whether a click dismisses the menu                     | `true`              | `true`         | No       |

### Grouped Entries Overload Properties

| Property Name       | Type              | Description                                                   | Default Value (Web)   | Upstream Value      | Required |
| ------------------- | ----------------- | ------------------------------------------------------------- | --------------------- | ------------------- | -------- |
| entries             | `DropdownEntry[]` | Entry groups separated by dividers; empty groups are skipped  | `-`                   | `-`                 | Yes      |
| collapseOnSelection | `boolean`         | Whether a click dismisses the menu                            | `entries.length <= 1` | `entries.size <= 1` | No       |

### Defaults

Sizing and appearance options are documented in [GlassPopup shared defaults](./GlassPopup.md#glasspopupdefaults-object).

## Advanced Usage

### Value alignment and custom appearance

See the [`GlassTransformPopup` anchor API](./GlassTransformPopup.md#anchor-api) for row/value modifiers on upstream Compose.
