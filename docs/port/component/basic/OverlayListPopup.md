# OverlayListPopup

`OverlayListPopup` is a popup list component in Miuix used to display a popup menu with multiple options. It provides a lightweight, floating temporary list suitable for various dropdown menus, context menus, and similar scenarios.

> **Sample Preview:** [Upstream `OverlayListPopup` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/overlaylistpopup) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Danger — Prerequisite:**
> On upstream Compose, this component depends on `Scaffold` providing `MiuixPopupHost` to render popup content. It must be used within `Scaffold`, otherwise popup content will not render correctly. (On Web, `OverlayListPopup` also renders cleanly inside any positioned container.)

## Import

```tsx
import {
  OverlayListPopup,
  ListPopupColumn,
  DropdownImpl,
  ListPopupDefaults,
  PopupPositionProvider,
} from "miuix-web";
```

## Basic Usage

The OverlayListPopup component can be used to create simple dropdown menus:

```tsx
const [showPopup, setShowPopup] = useState(false);
const [selectedIndex, setSelectedIndex] = useState(0);
const items = ["Option 1", "Option 2", "Option 3"];

<Scaffold>
  <div className="relative inline-block">
    <TextButton
      text="Click to show menu"
      onClick={() => setShowPopup(true)}
    />
    <OverlayListPopup
      show={showPopup}
      alignment={PopupPositionProvider.Align.Start}
      onDismissRequest={() => setShowPopup(false)} // Close the popup menu
    >
      <ListPopupColumn>
        {items.map((string, index) => (
          <DropdownImpl
            key={string}
            text={string}
            optionSize={items.length}
            isSelected={selectedIndex === index}
            index={index}
            onSelectedIndexChange={() => {
              setSelectedIndex(index);
              setShowPopup(false); // Close the popup menu
            }}
          />
        ))}
      </ListPopupColumn>
    </OverlayListPopup>
  </div>
</Scaffold>
```

## Component States

### Different Alignments

OverlayListPopup can be set with different alignment options:

```tsx
const [showPopup, setShowPopup] = useState(false);

<OverlayListPopup
  show={showPopup}
  onDismissRequest={() => setShowPopup(false)} // Close the popup menu
  alignment={PopupPositionProvider.Align.Start}
>
  <ListPopupColumn>
    {/* Custom content */}
  </ListPopupColumn>
</OverlayListPopup>
```

### Disable Window Dimming

```tsx
const [showPopup, setShowPopup] = useState(false);

<OverlayListPopup
  show={showPopup}
  onDismissRequest={() => setShowPopup(false)} // Close the popup menu
  enableWindowDim={false} // Disable dimming layer
>
  <ListPopupColumn>
    {/* Custom content */}
  </ListPopupColumn>
</OverlayListPopup>
```

## Properties

### OverlayListPopup

| Property Name         | Type                         | Description                                                                                                                                         | Default Value (Web)                                | Upstream Value                             |
| --------------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------ |
| show                  | `boolean`                    | Whether to show the popup.                                                                                                                          | `false` (or `open`)                                | `-`                                        |
| popupModifier         | `className` / `style`        | Modifier applied to the popup container.                                                                                                            | `undefined`                                        | `Modifier`                                 |
| popupPositionProvider | -                            | Provides position calculation logic for the popup.                                                                                                  | `ListPopupDefaults.DropdownPositionProvider`       | `ListPopupDefaults.DropdownPositionProvider` |
| alignment             | `PopupPositionProviderAlign` | Specifies the alignment of the popup relative to the anchor.                                                                                        | `PopupPositionProvider.Align.Start` (or `align="end"`) | `PopupPositionProvider.Align.Start`    |
| enableWindowDim       | `boolean`                    | Whether to dim the background when popup is shown.                                                                                                  | `true`                                             | `true`                                     |
| onDismissRequest      | `() => void`                 | Called when the user requests dismissal (e.g., clicking outside).                                                                                   | `undefined`                                        | `null`                                     |
| onDismissFinished     | `() => void`                 | Invoked after the hide animation completes; not invoked if the hide is cancelled mid-flight (e.g., `show` toggled back to true)                     | `undefined`                                        | `null`                                     |
| maxHeight             | `number`                     | Maximum height of the popup, capped by the available safe area.                                                                                     | `undefined`                                        | `null`                                     |
| minWidth              | `number`                     | Minimum width of the popup content.                                                                                                                 | `200` (`ListPopupDefaults.MinWidth = 160`)         | `ListPopupDefaults.MinWidth`               |
| renderInRootScaffold  | `boolean`                    | Whether to render the popup in the root (outermost) Scaffold. When true, the popup covers the full screen. When false, it renders within the current Scaffold's bounds with position compensation. | `true` | `true` |
| content / children    | `ReactNode`                  | The content to display inside the popup.                                                                                                            | `undefined`                                        | `-`                                        |

### ListPopupColumn

| Property Name | Type        | Description                                    | Default Value (Web) | Upstream Value |
| ------------- | ----------- | ---------------------------------------------- | ------------------- | -------------- |
| children      | `ReactNode` | The list content to display inside the column. | `-`                 | `-`            |

### DropdownImpl

`DropdownImpl` can be used as a standard row inside `ListPopupColumn`. Set `enabled = false` to disable a row; disabled rows are not clickable and use the disabled text color.

```tsx
<DropdownImpl
  text="Disabled option"
  optionSize={items.length}
  isSelected={false}
  index={1}
  enabled={false}
  onSelectedIndexChange={() => {}}
/>
```

| Property Name         | Type                    | Description                          | Default Value (Web)                 | Upstream Value                    |
| --------------------- | ----------------------- | ------------------------------------ | ----------------------------------- | --------------------------------- |
| text                  | `string`                | Text shown for the option            | `-`                                 | `-`                               |
| optionSize            | `number`                | Total number of options              | `-`                                 | `-`                               |
| isSelected            | `boolean`               | Whether this option is selected      | `-`                                 | `-`                               |
| index                 | `number`                | Index of this option                 | `-`                                 | `-`                               |
| dropdownColors        | `DropdownColors`        | Color configuration for the option   | `DropdownDefaults.dropdownColors()` | `DropdownDefaults.dropdownColors()` |
| enabled               | `boolean`               | Whether this option can be clicked   | `true`                              | `true`                            |
| onSelectedIndexChange | `(index: number) => void` | Callback when this option is clicked | `-`                                 | `-`                               |

### PopupPositionProvider.Align

| Value         | Description                                         |
| ------------- | --------------------------------------------------- |
| `Start`       | Aligns the popup to the start of the anchor.        |
| `End`         | Aligns the popup to the end of the anchor.          |
| `TopStart`    | Aligns the popup to the top-start of the anchor.    |
| `TopEnd`      | Aligns the popup to the top-end of the anchor.      |
| `BottomStart` | Aligns the popup to the bottom-start of the anchor. |
| `BottomEnd`   | Aligns the popup to the bottom-end of the anchor.   |
