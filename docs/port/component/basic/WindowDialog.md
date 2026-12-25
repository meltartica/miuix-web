# WindowDialog

`WindowDialog` is a window-level dialog component. It renders using platform `Dialog` and does not require `Scaffold` or `MiuixPopupHost`. It supports large-screen optimized animations, system back gesture dismissal, and a composition local (`useDismissState`) to request dismiss from inside content.

> **Sample Preview:** [Upstream `WindowDialog` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/windowdialog) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Tip:**
> This component is independent of `Scaffold` and can be used in any component scope.

## Import

```tsx
import {
  WindowDialog,
  DialogDefaults,
  useDismissState,
  type DialogMotion,
} from "miuix-web";
```

## Basic Usage

```tsx
const [showDialog, setShowDialog] = useState(false);

<TextButton
  text="Open"
  onClick={() => setShowDialog(true)}
/>

<WindowDialog
  title="WindowDialog"
  summary="A basic window-level dialog"
  show={showDialog}
  onDismissRequest={() => setShowDialog(false)}
>
  <ConfirmDismissButton />
</WindowDialog>
```

## Properties

### WindowDialog Properties

| Property Name              | Type                                | Description                                                                                                                                                   | Default Value (Web)                | Upstream Value                     | Required |
| -------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | ---------------------------------- | -------- |
| show                       | `boolean`                           | Whether to show the dialog                                                                                                                                    | `-`                                | `-`                                | Yes      |
| title                      | `string`                            | Dialog title                                                                                                                                                  | `undefined`                        | `null`                             | No       |
| titleColor                 | `string`                            | Title color                                                                                                                                                   | `DialogDefaults.titleColor()`      | `DialogDefaults.titleColor()`      | No       |
| summary                    | `string`                            | Dialog summary                                                                                                                                                | `undefined`                        | `null`                             | No       |
| summaryColor               | `string`                            | Summary color                                                                                                                                                 | `DialogDefaults.summaryColor()`    | `DialogDefaults.summaryColor()`    | No       |
| backgroundColor            | `string`                            | Dialog background color                                                                                                                                       | `DialogDefaults.backgroundColor()` | `DialogDefaults.backgroundColor()` | No       |
| enableWindowDim            | `boolean`                           | Whether to enable dimming layer                                                                                                                               | `true`                             | `true`                             | No       |
| onDismissRequest           | `() => void`                        | Called when the user requests dismissal (outside tap or back)                                                                                                 | `undefined`                        | `null`                             | No       |
| onDismissFinished          | `() => void`                        | Invoked after the hide animation completes; not invoked if the hide is cancelled mid-flight (e.g., `show` toggled back to true)                               | `undefined`                        | `null`                             | No       |
| outsideMargin              | `{ width: number; height: number }` | Outer margin (window edges)                                                                                                                                   | `DialogDefaults.outsideMargin`     | `DialogDefaults.outsideMargin`     | No       |
| insideMargin               | `{ width: number; height: number }` | Inner padding for dialog content                                                                                                                              | `DialogDefaults.insideMargin`      | `DialogDefaults.insideMargin`      | No       |
| defaultWindowInsetsPadding | `boolean`                           | Apply default insets padding (IME, nav, caption)                                                                                                              | `true`                             | `true`                             | No       |
| maxWidth                   | `number`                            | Maximum width of the dialog                                                                                                                                   | `DialogDefaults.MaxWidth` (`420`)  | `DialogDefaults.MaxWidth`          | No       |
| largeScreen                | `boolean`                           | Overrides the large-screen presentation (centered scale/fade instead of bottom slide-in). When null, detected from the window size                           | `undefined`                        | `null`                             | No       |
| cornerRadius               | `number`                            | Overrides the dialog corner radius. When null, `DialogDefaults.CornerRadius` for the centered presentation, or derived from the screen corner radius (clamped to 32dp..48dp) when bottom-attached | `undefined` (`26` fallback) | `null` | No |
| motion                     | `DialogMotion`                      | Enter and exit motion; see `DialogMotion`                                                                                                                     | `"Default"`                        | `DialogMotion.Default`             | No       |
| children                   | `ReactNode`                         | Dialog content                                                                                                                                                | `undefined`                        | `-`                                | No       |
| className                  | `string`                            | CSS classes applied to the dialog                                                                                                                             | `undefined`                        | `Modifier`                         | No       |
| style                      | `CSSProperties`                     | Inline styles applied to the dialog                                                                                                                           | `undefined`                        | `Modifier`                         | No       |

### DialogDefaults

#### Properties

| Name            | Type     | Description                                                       | Value (Web)                | Upstream Value |
| --------------- | -------- | ----------------------------------------------------------------- | -------------------------- | -------------- |
| `MaxWidth`      | `number` | Default maximum dialog width                                      | `420` (`420px`)            | `420.dp`       |
| `CornerRadius`  | `number` | Default corner radius of the centered (large-screen) presentation | `32` (`32px`)              | `32.dp`        |
| `outsideMargin` | `object` | Default outer margin for dialog                                   | `{ width: 12, height: 12 }` | `DpSize(12.dp, 12.dp)` |
| `insideMargin`  | `object` | Default inner padding for dialog                                  | `{ width: 24, height: 24 }` | `DpSize(24.dp, 24.dp)` |

#### Functions

| Name                | Return Type | Description                         | Value (Web)                                | Upstream Value |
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

### LocalDismissState (`useDismissState`)

Provides a `(() -> Unit)?` (`(() => void) | undefined`) function to close the current popup from within the content. This is a unified dismiss state provided by all overlay/window components.

```tsx
const dismiss = useDismissState();
<TextButton
  text="Close"
  onClick={() => dismiss?.()}
/>
```
