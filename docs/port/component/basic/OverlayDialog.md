# OverlayDialog

`OverlayDialog` is a dialog component in Miuix used to display important information, collect user input, or confirm user actions. The dialog appears above the current interface and supports custom styles and content layouts.

> **Sample Preview:** [Upstream `OverlayDialog` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/overlaydialog) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Danger — Prerequisite:**
> On upstream Compose, this component depends on `Scaffold` providing `MiuixPopupHost` to render popup content. It must be used within `Scaffold`, otherwise popup content will not render correctly.

## Import

```tsx
import {
  OverlayDialog,
  DialogDefaults,
  type DialogMotion,
} from "miuix-web";
```

## Basic Usage

OverlayDialog component provides basic dialog functionality:

```tsx
const [showDialog, setShowDialog] = useState(false);

<Scaffold>
  <TextButton
    text="Show Dialog"
    onClick={() => setShowDialog(true)}
  />

  <OverlayDialog
    title="Dialog Title"
    summary="This is a basic dialog example that can contain various content."
    show={showDialog}
    onDismissRequest={() => setShowDialog(false)} // Close dialog
  >
    <TextButton
      text="Confirm"
      onClick={() => setShowDialog(false)} // Close dialog
      className="w-full"
    />
  </OverlayDialog>
</Scaffold>
```

## Properties

### OverlayDialog Properties

| Property Name              | Type                                | Description                                                                                                                                                   | Default Value (Web)                        | Upstream Value                      | Required |
| -------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ----------------------------------- | -------- |
| show                       | `boolean`                           | Whether to show the dialog                                                                                                                                    | `-`                                        | `-`                                 | Yes      |
| title                      | `string`                            | Dialog title                                                                                                                                                  | `undefined`                                | `null`                              | No       |
| titleColor                 | `string`                            | Title text color                                                                                                                                              | `DialogDefaults.titleColor()`              | `DialogDefaults.titleColor()`       | No       |
| summary                    | `string`                            | Dialog summary text                                                                                                                                           | `undefined`                                | `null`                              | No       |
| summaryColor               | `string`                            | Summary text color                                                                                                                                            | `DialogDefaults.summaryColor()`            | `DialogDefaults.summaryColor()`     | No       |
| backgroundColor            | `string`                            | Dialog background color                                                                                                                                       | `DialogDefaults.backgroundColor()`         | `DialogDefaults.backgroundColor()`  | No       |
| enableWindowDim            | `boolean`                           | Whether to enable dimming layer                                                                                                                               | `true`                                     | `true`                              | No       |
| onDismissRequest           | `() => void`                        | Called when the user requests dismissal (outside tap or back)                                                                                                 | `undefined`                                | `null`                              | No       |
| onDismissFinished          | `() => void`                        | Invoked after the hide animation completes; not invoked if the hide is cancelled mid-flight (e.g., `show` toggled back to true)                               | `undefined`                                | `null`                              | No       |
| outsideMargin              | `{ width: number; height: number }` | Dialog external margin                                                                                                                                        | `DialogDefaults.outsideMargin`             | `DialogDefaults.outsideMargin`      | No       |
| insideMargin               | `{ width: number; height: number }` | Dialog internal content margin                                                                                                                                | `DialogDefaults.insideMargin`              | `DialogDefaults.insideMargin`       | No       |
| defaultWindowInsetsPadding | `boolean`                           | Whether to apply default window insets padding                                                                                                                | `true`                                     | `true`                              | No       |
| renderInRootScaffold       | `boolean`                           | Whether to render the dialog in the root (outermost) Scaffold. When true, the dialog covers the full screen. When false, it renders within the current Scaffold's bounds | `true` | `true` | No |
| maxWidth                   | `number`                            | Maximum width of the dialog                                                                                                                                   | `DialogDefaults.MaxWidth` (`420`)          | `DialogDefaults.MaxWidth`           | No       |
| largeScreen                | `boolean`                           | Overrides the large-screen presentation (centered scale/fade instead of bottom slide-in). When null, detected from the window size                           | `undefined`                                | `null`                              | No       |
| cornerRadius               | `number`                            | Overrides the dialog corner radius. When null, `DialogDefaults.CornerRadius` for the centered presentation, or derived from the screen corner radius (clamped to 32dp..48dp) when bottom-attached | `undefined` (`26` fallback) | `null` | No |
| dimColor                   | `string`                            | Dimming color before opening/closing and predictive-back progress are applied                                                                                 | `"var(--miuix-window-dimming)"`            | `MiuixTheme.colorScheme.windowDimming` | No   |
| motion                     | `DialogMotion`                      | Enter and exit motion; see `DialogMotion`                                                                                                                     | `"Default"`                                | `DialogMotion.Default`              | No       |
| surface                    | -                                   | Replaces the default background and clip on upstream, before content padding                                                                                  | `-`                                        | `null`                              | No       |
| children                   | `ReactNode`                         | Dialog content                                                                                                                                                | `undefined`                                | `-`                                 | No       |
| className                  | `string`                            | CSS classes applied to the dialog                                                                                                                             | `undefined`                                | `Modifier`                          | No       |
| style                      | `CSSProperties`                     | Inline styles applied to the dialog                                                                                                                           | `undefined`                                | `Modifier`                          | No       |

### DialogDefaults Object

The DialogDefaults object provides default settings for the OverlayDialog component.

#### Properties

| Property Name   | Type     | Description                                                       | Value (Web)                | Upstream Value |
| --------------- | -------- | ----------------------------------------------------------------- | -------------------------- | -------------- |
| `MaxWidth`      | `number` | Default maximum dialog width                                      | `420` (`420px`)            | `420.dp`       |
| `CornerRadius`  | `number` | Default corner radius of the centered (large-screen) presentation | `32` (`32px`)              | `32.dp`        |
| `outsideMargin` | `object` | Default dialog external margin                                    | `{ width: 12, height: 12 }` | `DpSize(12.dp, 12.dp)` |
| `insideMargin`  | `object` | Default dialog internal margin                                    | `{ width: 24, height: 24 }` | `DpSize(24.dp, 24.dp)` |

#### Functions

| Function Name       | Return Type | Description                         | Value (Web)                                | Upstream Value |
| ------------------- | ----------- | ----------------------------------- | ------------------------------------------ | -------------- |
| `titleColor()`      | `string`    | Get default title color             | `"var(--miuix-on-surface)"`                | `MiuixTheme.colorScheme.onSurface` |
| `summaryColor()`    | `string`    | Get default summary color           | `"var(--miuix-on-surface-variant-summary)"` | `MiuixTheme.colorScheme.onSurfaceVariantSummary` |
| `backgroundColor()` | `string`    | Get default dialog background color | `"var(--miuix-surface-container)"`         | `MiuixTheme.colorScheme.surfaceContainer` |

### DialogMotion

Presets for how the dialog opens and closes. Both cover the bottom-attached and the centered (large-screen) presentation.

| Preset    | Description |
| --------- | ----------- |
| `Default` | Standard system dialog motion |
| `Glass`   | Glass dialog motion, used by `GlassDialog` |

## Advanced Usage

### Custom Surface

The optional `surface` slot on upstream replaces the dialog background and clipping while retaining the host's layout, animation, insets and dismissal behavior. `backgroundColor` applies only when `surface` is null. The slot receives a `DialogSurfaceScope`:

| Property       | Type           | Description |
| -------------- | -------------- | ----------- |
| `cornerRadius` | `Dp`           | Resolved radius, including explicit overrides and screen-dependent defaults |
| `scrimColor`   | `State<Color>` | Current animated dimming color; transparent when window dimming is disabled |
| `scale`        | `State<Float>` | Combined opening/closing and predictive-back scale, for screen-aligned backdrop sampling |

Read animated state in the drawing phase so custom drawing follows the host's current animation.

### Custom Styled Dialog

```tsx
const [showDialog, setShowDialog] = useState(false);

<Scaffold>
  <TextButton
    text="Show Custom Styled Dialog"
    onClick={() => setShowDialog(true)}
  />

  <OverlayDialog
    title="Custom Style"
    summary="This dialog uses custom colors and margins"
    show={showDialog}
    onDismissRequest={() => setShowDialog(false)} // Close dialog
    titleColor="blue"
    summaryColor="gray"
    backgroundColor="#F5F5F5"
    outsideMargin={{ width: 20, height: 20 }}
    insideMargin={{ width: 30, height: 30 }}
  >
    <Text className="py-4">Custom Content Area</Text>

    <TextButton
      text="Close"
      onClick={() => setShowDialog(false)} // Close dialog
      className="w-full"
    />
  </OverlayDialog>
</Scaffold>
```

### Creating a Confirmation Dialog

```tsx
const [showConfirmDialog, setShowConfirmDialog] = useState(false);
const [result, setResult] = useState("");

<Scaffold>
  <div className="flex flex-col gap-2">
    <TextButton
      text="Show Confirmation Dialog"
      onClick={() => setShowConfirmDialog(true)}
    />
    <Text>Result: {result}</Text>
  </div>

  <OverlayDialog
    title="Confirm Action"
    summary="This action is irreversible, do you want to proceed?"
    show={showConfirmDialog}
    onDismissRequest={() => setShowConfirmDialog(false)} // Close dialog
  >
    <div className="flex justify-between gap-5">
      <TextButton
        text="Cancel"
        onClick={() => {
          setResult("User cancelled the action");
          setShowConfirmDialog(false); // Close dialog
        }}
        className="flex-1"
      />
      <TextButton
        text="Confirm"
        onClick={() => {
          setResult("User confirmed the action");
          setShowConfirmDialog(false); // Close dialog
        }}
        className="flex-1"
        colors={ButtonDefaults.textButtonColorsPrimary()}
      />
    </div>
  </OverlayDialog>
</Scaffold>
```

### Dialog with Input Field

```tsx
const [showDialog, setShowDialog] = useState(false);
const [text, setText] = useState("");

<Scaffold>
  <TextButton
    text="Show Input Dialog"
    onClick={() => setShowDialog(true)}
  />

  <OverlayDialog
    title="Please Enter Content"
    show={showDialog}
    onDismissRequest={() => setShowDialog(false)} // Close dialog
  >
    <TextField
      value={text}
      onValueChange={setText}
      className="mb-4"
    />

    <div className="flex justify-between gap-5">
      <TextButton
        text="Cancel"
        onClick={() => setShowDialog(false)} // Close dialog
        className="flex-1"
      />
      <TextButton
        text="Confirm"
        onClick={() => setShowDialog(false)} // Close dialog
        className="flex-1"
        colors={ButtonDefaults.textButtonColorsPrimary()} // Use theme color
      />
    </div>
  </OverlayDialog>
</Scaffold>
```

### Dialog with Form

```tsx
const [showDialog, setShowDialog] = useState(false);
const [dropdownSelectedOption, setDropdownSelectedOption] = useState(0);
const [switchState, setSwitchState] = useState(false);
const dropdownOptions = ["Option 1", "Option 2"];

<Scaffold>
  <TextButton
    text="Show Form Dialog"
    onClick={() => setShowDialog(true)}
  />

  <OverlayDialog
    title="Form Dialog"
    show={showDialog}
    onDismissRequest={() => setShowDialog(false)} // Close dialog
  >
    <Card color="var(--miuix-secondary-container)">
      <OverlayDropdownPreference
        title="Dropdown Selection"
        items={dropdownOptions}
        selectedIndex={dropdownSelectedOption}
        onSelectedIndexChange={setDropdownSelectedOption}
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
        onClick={() => setShowDialog(false)} // Close dialog
        className="flex-1"
      />
      <TextButton
        text="Confirm"
        onClick={() => setShowDialog(false)} // Close dialog
        className="flex-1"
        colors={ButtonDefaults.textButtonColorsPrimary()} // Use theme color
      />
    </div>
  </OverlayDialog>
</Scaffold>
```

### Dialog with Color Picker

```tsx
const [showColorDialog, setShowColorDialog] = useState(false);
const [selectedColor, setSelectedColor] = useState("#FF0000");

<Scaffold>
  <TextButton
    text="Select Color"
    onClick={() => setShowColorDialog(true)}
  />

  <OverlayDialog
    title="Select Color"
    show={showColorDialog}
    onDismissRequest={() => setShowColorDialog(false)} // Close dialog
  >
    <div className="flex flex-col">
      <ColorPicker
        color={selectedColor}
        onColorChanged={setSelectedColor}
      />
      <div className="h-4" />
      <div className="flex w-full gap-2">
        <TextButton
          className="flex-1"
          text="Cancel"
          onClick={() => setShowColorDialog(false)} // Close dialog
        />
        <TextButton
          className="flex-1"
          text="Confirm"
          colors={ButtonDefaults.textButtonColorsPrimary()} // Use theme color
          onClick={() => {
            setShowColorDialog(false); // Close dialog
            // Handle confirm logic
          }}
        />
      </div>
    </div>
  </OverlayDialog>
</Scaffold>
```
