# OverlayBottomSheet

`OverlayBottomSheet` is a bottom sheet component in Miuix that slides up from the bottom of the screen. Supports swipe-to-dismiss gestures and custom styling.

> **Sample Preview:** [Upstream `OverlayBottomSheet` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/overlaybottomsheet) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Danger — Prerequisite:**
> On upstream Compose, this component depends on `Scaffold` providing `MiuixPopupHost` to render popup content. It must be used within `Scaffold`, otherwise popup content will not render correctly.

## Import

```tsx
import {
  OverlayBottomSheet,
  BottomSheetDefaults,
  type SheetMotion,
} from "miuix-web";
```

## Basic Usage

OverlayBottomSheet component provides basic bottom sheet functionality:

```tsx
const [showBottomSheet, setShowBottomSheet] = useState(false);

<Scaffold>
  <TextButton
    text="Show Bottom Sheet"
    onClick={() => setShowBottomSheet(true)}
  />

  <OverlayBottomSheet
    show={showBottomSheet}
    title="Bottom Sheet Title"
    onDismissRequest={() => setShowBottomSheet(false)}
  >
    <Text>This is the content of the bottom sheet</Text>
  </OverlayBottomSheet>
</Scaffold>
```

## Properties

### OverlayBottomSheet Properties

| Property Name              | Type                                 | Description                                                                                                                                         | Default Value (Web)                        | Upstream Value                        | Required |
| -------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ------------------------------------- | -------- |
| show                       | `boolean`                            | Whether to show the bottom sheet                                                                                                                    | `-`                                        | `-`                                   | Yes      |
| title                      | `string`                             | Optional title. The header takes up space if any of `title`, `startAction`, or `endAction` is non-null (including `title = ""`). The drag handle is unaffected. | `undefined` | `null` | No |
| startAction                | `ReactNode`                          | Optional composable for start action (e.g., close button)                                                                                           | `undefined`                                | `null`                                | No       |
| endAction                  | `ReactNode`                          | Optional composable for end action (e.g., submit button)                                                                                            | `undefined`                                | `null`                                | No       |
| backgroundColor            | `string`                             | Bottom sheet background color                                                                                                                       | `BottomSheetDefaults.backgroundColor()`    | `BottomSheetDefaults.backgroundColor()` | No     |
| enableWindowDim            | `boolean`                            | Whether to enable dimming layer                                                                                                                     | `true`                                     | `true`                                | No       |
| cornerRadius               | `number`                             | Corner radius of the top corners                                                                                                                    | `BottomSheetDefaults.cornerRadius` (`28`)  | `BottomSheetDefaults.cornerRadius`    | No       |
| sheetMaxWidth              | `number`                             | Maximum width of the bottom sheet                                                                                                                   | `BottomSheetDefaults.maxWidth` (`640`)     | `BottomSheetDefaults.maxWidth`        | No       |
| onDismissRequest           | `() => void`                         | Called when the user requests dismissal (outside tap or back)                                                                                       | `undefined`                                | `null`                                | No       |
| onDismissFinished          | `() => void`                         | Invoked after the hide animation completes; not invoked if the hide is cancelled mid-flight (e.g., `show` toggled back to true)                     | `undefined`                                | `null`                                | No       |
| outsideMargin              | `{ width: number; height: number }`  | Bottom sheet external margin                                                                                                                        | `BottomSheetDefaults.outsideMargin`        | `BottomSheetDefaults.outsideMargin`   | No       |
| insideMargin               | `{ width: number; height: number }`  | Bottom sheet internal content margin                                                                                                                | `BottomSheetDefaults.insideMargin`         | `BottomSheetDefaults.insideMargin`    | No       |
| defaultWindowInsetsPadding | `boolean`                            | Whether to apply default window insets padding                                                                                                      | `true`                                     | `true`                                | No       |
| dragHandleColor            | `string`                             | Drag indicator color                                                                                                                                | `BottomSheetDefaults.dragHandleColor()`    | `BottomSheetDefaults.dragHandleColor()` | No     |
| allowDismiss               | `boolean`                            | Whether to allow dismissing the sheet via drag or back gesture                                                                                      | `true`                                     | `true`                                | No       |
| enableNestedScroll         | `boolean`                            | Whether to enable nested scrolling for the content                                                                                                  | `true`                                     | `true`                                | No       |
| renderInRootScaffold       | `boolean`                            | Whether to render the bottom sheet in the root (outermost) Scaffold. When true, it covers the full screen. When false, it renders within the current Scaffold's bounds | `true` | `true` | No |
| children                   | `ReactNode`                          | Bottom sheet content                                                                                                                                | `-`                                        | `-`                                   | Yes      |
| dimColor                   | `string`                             | Dimming color before opening, closing and drag progress are applied                                                                                 | `"var(--miuix-window-dimming)"`            | `MiuixTheme.colorScheme.windowDimming` | No      |
| motion                     | `SheetMotion`                        | Enter, exit and drag-settle motion; see `SheetMotion`                                                                                               | `"Default"`                                | `SheetMotion.Default`                 | No       |
| surface                    | -                                    | Replaces the background and clipping on upstream, including the elastic bottom extension                                                            | `-`                                        | `null`                                | No       |
| className                  | `string`                             | CSS classes applied to the bottom sheet                                                                                                             | `undefined`                                | `Modifier`                            | No       |
| style                      | `CSSProperties`                      | Inline styles applied to the bottom sheet                                                                                                           | `undefined`                                | `Modifier`                            | No       |

### BottomSheetDefaults Object

The BottomSheetDefaults object provides default settings for the OverlayBottomSheet component.

#### BottomSheetDefaults Properties

| Property Name   | Type     | Description                          | Value (Web)               | Upstream Value |
| --------------- | -------- | ------------------------------------ | ------------------------- | -------------- |
| `cornerRadius`  | `number` | Default corner radius (`28px`)       | `28`                      | `28.dp`        |
| `maxWidth`      | `number` | Default maximum width (`640px`)      | `640`                     | `640.dp`       |
| `outsideMargin` | `object` | Default bottom sheet external margin | `{ width: 0, height: 0 }` | `DpSize(0.dp, 0.dp)` |
| `insideMargin`  | `object` | Default bottom sheet internal margin | `{ width: 24, height: 0 }` | `DpSize(24.dp, 0.dp)` |

#### BottomSheetDefaults Functions

| Function Name       | Return Type | Description                      | Value (Web)                                | Upstream Value |
| ------------------- | ----------- | -------------------------------- | ------------------------------------------ | -------------- |
| `backgroundColor()` | `string`    | Get default background color     | `"var(--miuix-surface-container)"`         | `MiuixTheme.colorScheme.surfaceContainer` |
| `dragHandleColor()` | `string`    | Get default drag indicator color | `"var(--miuix-on-surface-variant-actions)"` | `MiuixTheme.colorScheme.onSurfaceVariantActions` |

### SheetMotion

Presets for how the sheet opens, closes and settles after a drag.

| Preset    | Description |
| --------- | ----------- |
| `Default` | Standard system sheet motion |
| `Glass`   | Glass sheet motion, used by `GlassBottomSheet` |

## Advanced Usage

### Custom Surface

The optional `surface` slot on upstream replaces `backgroundColor` and the default clipping while preserving the handle, content layout, insets, slide animation, nested scrolling and dismissal. Its receiver is `BottomSheetSurfaceScope`:

| Property       | Type             | Description |
| -------------- | ---------------- | ----------- |
| `cornerRadius` | `Dp`             | Resolved top radius; bottom corners remain square |
| `scrimColor`   | `State<Color>`   | Animated dim color; transparent when window dimming is disabled |
| `isOverscroll` | `Boolean`        | True for the exposed bottom extension during upward overscroll; its radius is zero |

Read animated state during drawing. A custom surface can be called for both the sheet and its elastic extension; omit edge strokes on the latter.

### Custom Styled Bottom Sheet

```tsx
const [showBottomSheet, setShowBottomSheet] = useState(false);

<Scaffold>
  <TextButton
    text="Show Custom Styled Bottom Sheet"
    onClick={() => setShowBottomSheet(true)}
  />

  <OverlayBottomSheet
    show={showBottomSheet}
    title="Custom Style"
    backgroundColor="var(--miuix-surface-variant)"
    dragHandleColor="var(--miuix-primary)"
    outsideMargin={{ width: 16, height: 0 }}
    insideMargin={{ width: 32, height: 16 }}
    onDismissRequest={() => setShowBottomSheet(false)}
  >
    <div className="flex flex-col">
      <Text>Custom styled bottom sheet</Text>
      <div className="h-4" />
      <TextButton
        text="Close"
        onClick={() => setShowBottomSheet(false)}
        className="w-full"
      />
    </div>
  </OverlayBottomSheet>
</Scaffold>
```

### Bottom Sheet with List Content

```tsx
const [showBottomSheet, setShowBottomSheet] = useState(false);
const [selectedItem, setSelectedItem] = useState("");

<Scaffold>
  <div className="flex flex-col gap-2">
    <TextButton
      text="Show Selection List"
      onClick={() => setShowBottomSheet(true)}
    />
    <Text>Selected: {selectedItem}</Text>
  </div>

  <OverlayBottomSheet
    show={showBottomSheet}
    title="Select Item"
    onDismissRequest={() => setShowBottomSheet(false)}
  >
    <div className="max-h-72 overflow-y-auto">
      {Array.from({ length: 20 }).map((_, index) => (
        <div
          key={index}
          onClick={() => {
            setSelectedItem(`Item ${index + 1}`);
            setShowBottomSheet(false);
          }}
          className="w-full cursor-pointer py-3"
        >
          <Text>Item {index + 1}</Text>
        </div>
      ))}
    </div>
  </OverlayBottomSheet>
</Scaffold>
```

### Without Dimming Layer

```tsx
const [showBottomSheet, setShowBottomSheet] = useState(false);

<Scaffold>
  <TextButton
    text="Show Bottom Sheet Without Dim"
    onClick={() => setShowBottomSheet(true)}
  />

  <OverlayBottomSheet
    show={showBottomSheet}
    title="No Dimming"
    enableWindowDim={false}
    onDismissRequest={() => setShowBottomSheet(false)}
  >
    <Text>This bottom sheet has no background dimming layer</Text>
    <div className="h-4" />
    <TextButton
      text="Close"
      onClick={() => setShowBottomSheet(false)}
      className="w-full"
    />
  </OverlayBottomSheet>
</Scaffold>
```

### Bottom Sheet with Action Buttons

```tsx
const [showBottomSheet, setShowBottomSheet] = useState(false);

<Scaffold>
  <TextButton
    text="Show Bottom Sheet with Actions"
    onClick={() => setShowBottomSheet(true)}
  />

  <OverlayBottomSheet
    show={showBottomSheet}
    title="Action Sheet"
    startAction={
      <TextButton
        text="Cancel"
        onClick={() => setShowBottomSheet(false)}
      />
    }
    endAction={
      <TextButton
        text="Confirm"
        onClick={() => setShowBottomSheet(false)}
        colors={ButtonDefaults.textButtonColorsPrimary()}
      />
    }
    onDismissRequest={() => setShowBottomSheet(false)}
  >
    <Text>Content with custom header actions</Text>
    <div className="h-4" />
    <Text>Start and end action buttons are displayed in the header</Text>
  </OverlayBottomSheet>
</Scaffold>
```

### Bottom Sheet with Form

```tsx
const [showBottomSheet, setShowBottomSheet] = useState(false);
const [text, setText] = useState("");
const [switchState, setSwitchState] = useState(false);

<Scaffold>
  <TextButton
    text="Show Form Bottom Sheet"
    onClick={() => setShowBottomSheet(true)}
  />

  <OverlayBottomSheet
    show={showBottomSheet}
    title="Settings Form"
    onDismissRequest={() => setShowBottomSheet(false)}
  >
    <Card color="var(--miuix-secondary-container)">
      <TextField
        value={text}
        onValueChange={setText}
        className="py-3"
        label="Enter content"
        useLabelAsPlaceholder={true}
      />
      <SwitchPreference
        title="Switch Option"
        checked={switchState}
        onCheckedChange={setSwitchState}
      />
    </Card>

    <div className="h-3" />

    <div className="flex justify-between gap-5">
      <TextButton
        text="Cancel"
        onClick={() => setShowBottomSheet(false)}
        className="flex-1"
      />
      <TextButton
        text="Confirm"
        onClick={() => setShowBottomSheet(false)}
        className="flex-1"
        colors={ButtonDefaults.textButtonColorsPrimary()}
      />
    </div>
  </OverlayBottomSheet>
</Scaffold>
```

### Adaptive Content Height

```tsx
const [showBottomSheet, setShowBottomSheet] = useState(false);

<Scaffold>
  <TextButton
    text="Show Adaptive Height Bottom Sheet"
    onClick={() => setShowBottomSheet(true)}
  />

  <OverlayBottomSheet
    show={showBottomSheet}
    title="Adaptive Height"
    onDismissRequest={() => setShowBottomSheet(false)}
  >
    <div className="flex flex-col py-4">
      <Text>The height adapts to content</Text>
      <div className="h-4" />
      <Text>Add as much content as needed</Text>
      <div className="h-4" />
      <Text>But will not cover the status bar area</Text>
      <div className="h-4" />
      <TextButton
        text="Close"
        onClick={() => setShowBottomSheet(false)}
        className="w-full"
      />
    </div>
  </OverlayBottomSheet>
</Scaffold>
```

### Non-Dismissible Bottom Sheet

```tsx
const [showBottomSheet, setShowBottomSheet] = useState(false);

<Scaffold>
  <TextButton
    text="Show Non-Dismissible Bottom Sheet"
    onClick={() => setShowBottomSheet(true)}
  />

  <OverlayBottomSheet
    show={showBottomSheet}
    title="Non-Dismissible"
    allowDismiss={false}
    onDismissRequest={() => setShowBottomSheet(false)}
  >
    <div className="flex flex-col py-4">
      <Text>This bottom sheet cannot be dismissed by dragging or back gesture</Text>
      <div className="h-4" />
      <Text>You must explicitly close it using the button below</Text>
      <div className="h-4" />
      <TextButton
        text="Close"
        onClick={() => setShowBottomSheet(false)}
        className="w-full"
      />
    </div>
  </OverlayBottomSheet>
</Scaffold>
```
