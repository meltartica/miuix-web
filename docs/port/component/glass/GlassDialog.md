# GlassDialog

`GlassDialog` is a glass dialog for confirmations and input. It provides layout, animation, dismissal, and `GlassDialogButton` actions.

> **Sample Preview:** [Upstream `GlassDialog` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glassdialog) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Danger — Prerequisite:**
> On upstream Compose, this component depends on `Scaffold` providing `MiuixPopupHost` to render popup content. It must be used within `Scaffold`, otherwise popup content will not render correctly.

> **Warning — Background Sampling:**
> When using background sampling on upstream Compose, `backdrop` must record opaque content behind the component and exclude the glass surface that samples it. See [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass#background-sampling) for setup.

## Import

```tsx
import {
  GlassDialog,
  GlassDialogDefaults,
  GlassDialogButton,
  GlassDialogButtonDefaults,
  GlassDialogButtonRole,
} from "miuix-web";
```

## Basic Usage

```tsx
const [showDialog, setShowDialog] = useState(false);

<Scaffold>
  <TextButton text="Show dialog" onClick={() => setShowDialog(true)} />

  <GlassDialog
    show={showDialog}
    onDismissRequest={() => setShowDialog(false)}
    title="Discard changes?"
    summary="Your unsaved changes will be lost."
  >
    <div className="flex gap-3">
      <GlassDialogButton
        onClick={() => setShowDialog(false)}
        className="flex-1"
      >
        <span>Cancel</span>
      </GlassDialogButton>
      <GlassDialogButton
        onClick={() => setShowDialog(false)}
        className="flex-1"
        role={GlassDialogButtonRole.Destructive}
      >
        <span>Discard</span>
      </GlassDialogButton>
    </div>
  </GlassDialog>
</Scaffold>
```

## Properties

### GlassDialog Properties

| Property Name              | Type                                | Description                                                                                      | Default Value (Web)                       | Upstream Value                      | Required |
| -------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------ | ----------------------------------------- | ----------------------------------- | -------- |
| onDismissRequest           | `() => void`                        | Called on an outside tap or Escape/Back gesture; update `show` to dismiss                        | `-`                                       | `-`                                 | Yes      |
| show / open                | `boolean`                           | Target visibility of the dialog                                                                  | `false`                                   | `-`                                 | Yes      |
| enableWindowDim            | `boolean`                           | Draw and sample the animated scrim                                                               | `true`                                    | `true`                              | No       |
| title                      | `string`                            | Dialog title                                                                                     | `undefined`                               | `null`                              | No       |
| titleColor                 | `string`                            | Title text color                                                                                 | `DialogDefaults.titleColor()`             | `DialogDefaults.titleColor()`       | No       |
| summary                    | `string`                            | Supporting text                                                                                  | `undefined`                               | `null`                              | No       |
| summaryColor               | `string`                            | Summary text color                                                                               | `DialogDefaults.summaryColor()`           | `DialogDefaults.summaryColor()`     | No       |
| cornerRadius               | `number`                            | Corner radius override                                                                           | `undefined` (`26` fallback)               | `null`                              | No       |
| maxWidth                   | `number`                            | Maximum dialog width                                                                             | `DialogDefaults.MaxWidth` (`420`)         | `DialogDefaults.MaxWidth`           | No       |
| outsideMargin              | `{ width: number; height: number }` | External margins                                                                                 | `DialogDefaults.outsideMargin`            | `DialogDefaults.outsideMargin`      | No       |
| insideMargin               | `{ width: number; height: number }` | Content padding                                                                                  | `DialogDefaults.insideMargin`             | `DialogDefaults.insideMargin`       | No       |
| containerColor             | `string`                            | Opaque fallback fill                                                                             | `undefined` (`.miuix-glass` CSS)          | `GlassDialogDefaults.containerColor()` | No    |
| dimColor                   | `string`                            | Scrim color before animation progress is applied                                                 | `GlassDialogDefaults.ScrimColor`          | `GlassDialogDefaults.ScrimColor`    | No       |
| onDismissFinished          | `() => void`                        | Called after the hide animation completes                                                        | `undefined`                               | `null`                              | No       |
| children                   | `ReactNode`                         | Dialog content, drawn sharply above the material                                                 | `undefined`                               | `-`                                 | No       |
| className                  | `string`                            | Additional CSS classes applied to the dialog panel                                               | `undefined`                               | `Modifier`                          | No       |
| style                      | `CSSProperties`                     | Inline styles applied to the dialog panel                                                        | `undefined`                               | `Modifier`                          | No       |

### GlassDialogButton Properties {#glassdialogbutton}

`GlassDialogButton` draws an action over the dialog material without separate sampling or blur.

| Property Name | Type                    | Description                                  | Default Value (Web)                       | Upstream Value                        | Required |
| ------------- | ----------------------- | -------------------------------------------- | ----------------------------------------- | ------------------------------------- | -------- |
| onClick       | `() => void`            | Called when the enabled button is clicked    | `-`                                       | `-`                                   | Yes      |
| enabled       | `boolean`               | Whether the button accepts input             | `true`                                    | `true`                                | No       |
| role          | `GlassDialogButtonRole` | Action color treatment                       | `GlassDialogButtonRole.Normal`            | `GlassDialogButtonRole.Normal`        | No       |
| cornerRadius  | `number`                | Button corner radius                         | `GlassDialogButtonDefaults.CornerRadius` (`16`) | `GlassDialogButtonDefaults.CornerRadius` | No |
| minWidth      | `number`                | Minimum button width                         | `GlassDialogButtonDefaults.MinWidth` (`0`) | `GlassDialogButtonDefaults.MinWidth` | No       |
| minHeight     | `number`                | Minimum button height                        | `GlassDialogButtonDefaults.MinHeight` (`50`) | `GlassDialogButtonDefaults.MinHeight` | No    |
| insideMargin  | `string`                | Content padding                              | `GlassDialogButtonDefaults.InsideMargin` (`"0 24px"`) | `GlassDialogButtonDefaults.InsideMargin` | No |
| className     | `string`                | Additional CSS classes                       | `undefined`                               | `Modifier`                            | No       |
| style         | `CSSProperties`         | Inline styles                                | `undefined`                               | `Modifier`                            | No       |
| children      | `ReactNode`             | Centered button content                      | `-`                                       | `-`                                   | Yes      |

`GlassDialogButtonRole` has three values:

| Value         | Description |
| ------------- | ----------- |
| `Normal`      | Tonal fill with normal content color |
| `Primary`     | Theme primary fill and matching content color |
| `Destructive` | Tonal fill with error-colored content |

### GlassDialogDefaults Object

#### Constants

| Constant Name | Type     | Description                         | Value (Web)           | Upstream Value       |
| ------------- | -------- | ----------------------------------- | --------------------- | -------------------- |
| `ScrimColor`  | `string` | Scrim color before host animation   | `"rgba(0, 0, 0, 0.2)"` | `Color(0x33000000)` |

#### Methods

| Method Name        | Return Type | Description |
| ------------------ | ----------- | ----------- |
| `containerColor()` | `string`    | Theme background color (`var(--miuix-surface-container)`) for the opaque fallback |

### GlassDialogButtonDefaults Object

#### Constants

| Constant Name  | Type     | Description                  | Value (Web)   | Upstream Value                    |
| -------------- | -------- | ---------------------------- | ------------- | --------------------------------- |
| `CornerRadius` | `number` | Default button corner radius | `16` (`16px`) | `16.dp`                           |
| `MinWidth`     | `number` | Default minimum width        | `0`           | `0.dp`                            |
| `MinHeight`    | `number` | Default minimum height       | `50` (`50px`) | `50.dp`                           |
| `InsideMargin` | `string` | Default content padding      | `"0 24px"`    | `PaddingValues(horizontal = 24.dp)` |

## Advanced Usage

### Applying Glass to an Existing Dialog

Use `OverlayDialog` with `motion="Glass"` or `GlassDialog` directly when building glass confirmation dialogs. Set `enableWindowDim = false` to disable dimming.

### Dismissal and Insets

Use `onDismissFinished` for work that waits until exit animation completes.
