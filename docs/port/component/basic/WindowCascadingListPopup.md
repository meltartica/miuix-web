# WindowCascadingListPopup

`WindowCascadingListPopup` is a popup list with two-level cascading menu support, rendered at the window level via `Dialog`. Unlike `OverlayCascadingListPopup`, it does not require a `Scaffold` or `MiuixPopupHost`. Items whose `DropdownItem.children` is non-empty become submenu triggers; cascading depth is limited to **2**.

> **Sample Preview:** [Upstream `WindowCascadingListPopup` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/windowcascadinglistpopup) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import {
  WindowCascadingListPopup,
  DropdownDefaults,
  PopupPositionProvider,
  type DropdownEntry,
  type DropdownItem,
} from "miuix-web";
```

## Basic Usage

`WindowCascadingListPopup` is used the same way as `OverlayCascadingListPopup` but does not need a `Scaffold` host. The example below shows two top-level items: a flat sort group, and a "View mode" trigger that expands a secondary list.

```tsx
const [showPopup, setShowPopup] = useState(false);
const [sortIndex, setSortIndex] = useState(0);
const [viewIndex, setViewIndex] = useState(0);

const sortLabels = ["Sort by capture date", "Sort by date added"];
const viewLabels = ["Group by date", "Compact"];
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
    ],
  },
];

<div className="relative inline-block">
  <TextButton
    text="Click to show menu"
    onClick={() => setShowPopup(true)}
  />
  <WindowCascadingListPopup
    show={showPopup}
    entries={entries}
    onDismissRequest={() => setShowPopup(false)}
  />
</div>
```

> **Tip — Cascading Depth:**
> Cascading depth is capped at 2. Items at the secondary level cannot have their own `children`; deeper trees are silently ignored.

## Properties

### WindowCascadingListPopup

| Property Name         | Type                         | Description                                                                                  | Default Value (Web)                                | Upstream Value                             |
| --------------------- | ---------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------ |
| show                  | `boolean`                    | Whether to show the popup.                                                                   | `false` (or `open`)                                | `-`                                        |
| entries               | `DropdownEntry[]`            | Grouped dropdown entries; top-level items with non-empty `children` become submenu triggers. | `undefined` (or `items`)                           | `-`                                        |
| onDismissRequest      | `() => void`                 | Called when the user requests dismissal (e.g., clicking outside, tapping the back button).   | `undefined`                                        | `-`                                        |
| popupModifier         | `className` / `style`        | Modifier applied to the popup body.                                                          | `undefined`                                        | `Modifier`                                 |
| onDismissFinished     | `() => void`                 | Called after the exit animation finishes.                                                    | `undefined`                                        | `null`                                     |
| popupPositionProvider | -                            | Position strategy for the primary popup relative to its anchor.                              | `ListPopupDefaults.DropdownPositionProvider`       | `ListPopupDefaults.DropdownPositionProvider` |
| alignment             | `PopupPositionProviderAlign` | Alignment of the primary popup.                                                              | `PopupPositionProvider.Align.End`                  | `PopupPositionProvider.Align.End`          |
| enableWindowDim       | `boolean`                    | Whether to dim the rest of the window while the popup is shown.                              | `true`                                             | `true`                                     |
| maxHeight             | `number`                     | Maximum height of either menu, capped by the available safe area after margins.              | `undefined`                                        | `null`                                     |
| minWidth              | `number`                     | Minimum width of the popup.                                                                  | `200` (`200px`)                                    | `200.dp`                                   |
| dropdownColors        | `DropdownColors`             | Colors used by every row.                                                                    | `DropdownDefaults.dropdownColors()`                | `DropdownDefaults.dropdownColors()`        |
| collapseOnSelection   | `boolean`                    | When true, selecting any leaf dismisses the popup.                                           | `true`                                             | `true`                                     |

### DropdownEntry

| Property Name | Type             | Description                                                                                            | Default Value (Web) | Upstream Value | Required |
| ------------- | ---------------- | ------------------------------------------------------------------------------------------------------ | ------------------- | -------------- | -------- |
| items         | `DropdownItem[]` | Items shown in this dropdown group                                                                     | `-`                 | `-`            | Yes      |
| enabled       | `boolean`        | Whether this group is enabled. False disables all items; true still respects each item's enabled state | `true`              | `true`         | No       |

### DropdownItem

| Property Name | Type             | Description                                                                                                                       | Default Value (Web) | Upstream Value | Required |
| ------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------- | -------------- | -------- |
| text          | `string`         | Text shown for the item                                                                                                           | `-`                 | `-`            | Yes      |
| enabled       | `boolean`        | Whether the item can be clicked. Disabled items are gray                                                                          | `true`              | `true`         | No       |
| selected      | `boolean`        | Whether the item is selected                                                                                                      | `false`             | `false`        | No       |
| onClick       | `() => void`     | Callback invoked when the item is clicked. Ignored when `children` is non-empty (the click expands the submenu instead)            | `undefined`         | `null`         | No       |
| icon          | `ReactNode`      | Icon shown before the item text                                                                                                   | `undefined`         | `null`         | No       |
| summary       | `string`         | Summary text shown below the item text                                                                                            | `undefined`         | `null`         | No       |
| children      | `DropdownItem[]` | Optional submenu items; only the cascading variants render these as a submenu (depth limited to 2)                                | `undefined`         | `null`         | No       |

### DropdownColors

| Property Name          | Type     | Description                             |
| ---------------------- | -------- | --------------------------------------- |
| contentColor           | `string` | Color of the option title               |
| summaryColor           | `string` | Color of the option summary             |
| containerColor         | `string` | Background color of the option          |
| selectedContentColor   | `string` | Title color of the selected option      |
| selectedSummaryColor   | `string` | Summary color of the selected option    |
| selectedContainerColor | `string` | Background color of the selected option |
| selectedIndicatorColor | `string` | Color of the selected indicator icon    |

### PopupPositionProvider.Align

| Value         | Description                                         |
| ------------- | --------------------------------------------------- |
| `Start`       | Aligns the popup to the start of the anchor.        |
| `End`         | Aligns the popup to the end of the anchor.          |
| `TopStart`    | Aligns the popup to the top-start of the anchor.    |
| `TopEnd`      | Aligns the popup to the top-end of the anchor.      |
| `BottomStart` | Aligns the popup to the bottom-start of the anchor. |
| `BottomEnd`   | Aligns the popup to the bottom-end of the anchor.   |
