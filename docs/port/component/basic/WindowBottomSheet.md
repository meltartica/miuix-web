# WindowBottomSheet

`WindowBottomSheet` is a window-level bottom sheet component. It renders using platform `Dialog` and does not require `Scaffold` or `MiuixPopupHost`. It supports large-screen optimized animations, system back gesture dismissal, and a composition local (`useDismissState`) to request dismiss from inside content.

> **Sample Preview:** [Upstream `WindowBottomSheet` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/windowbottomsheet) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Tip:**
> This component is independent of `Scaffold` and can be used in any component scope.

## Import

```tsx
import {
  WindowBottomSheet,
  BottomSheetDefaults,
  useDismissState,
  type SheetMotion,
} from "miuix-web";
```

## Basic Usage

`WindowBottomSheet` component provides basic bottom sheet functionality:

```tsx
const [showBottomSheet, setShowBottomSheet] = useState(false);

// Can be used anywhere
<TextButton
  text="Show Window Bottom Sheet"
  onClick={() => setShowBottomSheet(true)}
/>

<WindowBottomSheet
  show={showBottomSheet}
  title="Window Bottom Sheet Title"
  onDismissRequest={() => setShowBottomSheet(false)}
>
  <SheetBody />
</WindowBottomSheet>
```

## Properties

### WindowBottomSheet Properties

| Property Name              | Type                                | Description                                                                                                                                         | Default Value (Web)                        | Upstream Value                        | Required |
| -------------------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ------------------------------------- | -------- |
| show                       | `boolean`                           | Whether to show the bottom sheet                                                                                                                    | `-`                                        | `-`                                   | Yes      |
| title                      | `string`                            | Optional title. The header takes up space if any of `title`, `startAction`, or `endAction` is non-null (including `title = ""`). The drag handle is unaffected. | `undefined` | `null` | No |
| startAction                | `ReactNode`                         | Optional component for start action (e.g., close button)                                                                                            | `undefined`                                | `null`                                | No       |
| endAction                  | `ReactNode`                         | Optional component for end action (e.g., submit button)                                                                                             | `undefined`                                | `null`                                | No       |
| backgroundColor            | `string`                            | Bottom sheet background color                                                                                                                       | `BottomSheetDefaults.backgroundColor()`    | `BottomSheetDefaults.backgroundColor()` | No     |
| enableWindowDim            | `boolean`                           | Whether to enable dimming layer                                                                                                                     | `true`                                     | `true`                                | No       |
| cornerRadius               | `number`                            | Corner radius of the top corners                                                                                                                    | `BottomSheetDefaults.cornerRadius` (`28`)  | `BottomSheetDefaults.cornerRadius`    | No       |
| sheetMaxWidth              | `number`                            | Maximum width of the bottom sheet                                                                                                                   | `BottomSheetDefaults.maxWidth` (`640`)     | `BottomSheetDefaults.maxWidth`        | No       |
| onDismissRequest           | `() => void`                        | Called when the user requests dismissal (outside tap or back)                                                                                       | `undefined`                                | `null`                                | No       |
| onDismissFinished          | `() => void`                        | Invoked after the hide animation completes; not invoked if the hide is cancelled mid-flight (e.g., `show` toggled back to true)                     | `undefined`                                | `null`                                | No       |
| outsideMargin              | `{ width: number; height: number }` | Bottom sheet external margin                                                                                                                        | `BottomSheetDefaults.outsideMargin`        | `BottomSheetDefaults.outsideMargin`   | No       |
| insideMargin               | `{ width: number; height: number }` | Bottom sheet internal content margin                                                                                                                | `BottomSheetDefaults.insideMargin`         | `BottomSheetDefaults.insideMargin`    | No       |
| defaultWindowInsetsPadding | `boolean`                           | Whether to apply default window insets padding                                                                                                      | `true`                                     | `true`                                | No       |
| dragHandleColor            | `string`                            | Drag indicator color                                                                                                                                | `BottomSheetDefaults.dragHandleColor()`    | `BottomSheetDefaults.dragHandleColor()` | No     |
| allowDismiss               | `boolean`                           | Whether to allow dismissing the sheet via drag or back gesture                                                                                      | `true`                                     | `true`                                | No       |
| enableNestedScroll         | `boolean`                           | Whether to enable nested scrolling for the content                                                                                                  | `true`                                     | `true`                                | No       |
| motion                     | `SheetMotion`                       | Enter, exit and drag-settle motion; see `SheetMotion`                                                                                               | `"Default"`                                | `SheetMotion.Default`                 | No       |
| children                   | `ReactNode`                         | Bottom sheet content                                                                                                                                | `-`                                        | `-`                                   | Yes      |
| className                  | `string`                            | CSS classes applied to the bottom sheet                                                                                                             | `undefined`                                | `Modifier`                            | No       |
| style                      | `CSSProperties`                     | Inline styles applied to the bottom sheet                                                                                                           | `undefined`                                | `Modifier`                            | No       |

### BottomSheetDefaults Object

The BottomSheetDefaults object provides default settings for the bottom sheet component.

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

### Action Buttons in Header

Use `startAction` and `endAction` to place buttons in the header area. `useDismissState` is provided in both action slots and the content slot:

```tsx
const [showBottomSheet, setShowBottomSheet] = useState(false);

<WindowBottomSheet
  show={showBottomSheet}
  title="Action Sheet"
  startAction={<DismissButton label="Cancel" />}
  endAction={<DismissButton label="Confirm" />}
  onDismissRequest={() => setShowBottomSheet(false)}
>
  <Text>Content with header action buttons</Text>
</WindowBottomSheet>
```

### Dismissing from Content

You can use `useDismissState` to dismiss the bottom sheet from within its content:

```tsx
function DismissExampleContent() {
  const dismiss = useDismissState();
  return (
    <TextButton
      text="Close Bottom Sheet"
      onClick={() => dismiss?.()}
    />
  );
}

<WindowBottomSheet
  show={showBottomSheet}
  title="Dismiss Example"
  onDismissRequest={() => setShowBottomSheet(false)}
>
  <DismissExampleContent />
</WindowBottomSheet>
```
