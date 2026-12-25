# GlassBottomSheet

`GlassBottomSheet` is a glass sheet that slides up from the screen edge. It supports a header, dismissal gestures, predictive Back, and nested scrolling.

> **Sample Preview:** [Upstream `GlassBottomSheet` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glassbottomsheet) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Danger — Prerequisite:**
> On upstream Compose, this component depends on `Scaffold` providing `MiuixPopupHost` to render popup content. It must be used within `Scaffold`, otherwise popup content will not render correctly.

> **Warning — Background Sampling:**
> When using background sampling on upstream Compose, `backdrop` must record opaque content behind the component and exclude the glass surface that samples it. See [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass#background-sampling) for setup.

## Import

```tsx
import {
  GlassBottomSheet,
  GlassBottomSheetDefaults,
} from "miuix-web";
```

## Basic Usage

```tsx
const [showSheet, setShowSheet] = useState(false);

<Scaffold>
  <TextButton text="Show sheet" onClick={() => setShowSheet(true)} />

  <GlassBottomSheet
    show={showSheet}
    onDismissRequest={() => setShowSheet(false)}
    title="Details"
  >
    <div className="max-h-72 overflow-y-auto pb-4">
      {Array.from({ length: 24 }).map((_, index) => (
        <Text key={index}>Item {index + 1}</Text>
      ))}
    </div>
  </GlassBottomSheet>
</Scaffold>
```

## Properties

### GlassBottomSheet Properties

| Property Name       | Type                                | Description                                                                          | Default Value (Web)                       | Upstream Value                         | Required |
| ------------------- | ----------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------- | -------------------------------------- | -------- |
| onDismissRequest    | `() => void`                        | Called on an allowed outside tap, drag dismissal or Escape/Back; update `show` to dismiss | `-`                                 | `-`                                    | Yes      |
| show                | `boolean`                           | Target visibility of the sheet                                                       | `-`                                       | `-`                                    | Yes      |
| enableWindowDim     | `boolean`                           | Draw and sample the animated scrim                                                   | `true`                                    | `true`                                 | No       |
| allowDismiss        | `boolean`                           | Allow dismissal by outside tap, drag or Back                                         | `true`                                    | `true`                                 | No       |
| progressiveBlur     | `boolean`                           | Overlay the header with a progressive blur band while scrolling                      | `false`                                   | `false`                                | No       |
| title               | `string`                            | Optional title; header shows if any of `title`, `startAction`, or `endAction` is non-null | `undefined`                         | `null`                                 | No       |
| startAction         | `ReactNode`                         | Leading header action                                                                | `undefined`                               | `null`                                 | No       |
| endAction           | `ReactNode`                         | Trailing header action                                                               | `undefined`                               | `null`                                 | No       |
| headerBottomContent | `ReactNode`                         | Content pinned below the title inside the header                                     | `undefined`                               | `{}`                                   | No       |
| cornerRadius        | `number`                            | Top-corner radius; bottom corners remain square                                      | `BottomSheetDefaults.cornerRadius` (`28`) | `BottomSheetDefaults.cornerRadius`     | No       |
| sheetMaxWidth       | `number`                            | Maximum sheet width                                                                  | `BottomSheetDefaults.maxWidth` (`640`)    | `BottomSheetDefaults.maxWidth`         | No       |
| outsideMargin       | `{ width: number; height: number }` | Horizontal external margins use `width`                                              | `BottomSheetDefaults.outsideMargin`       | `BottomSheetDefaults.outsideMargin`    | No       |
| insideMargin        | `{ width: number; height: number }` | Horizontal content padding uses `width`                                              | `GlassBottomSheetDefaults.InsideMargin`   | `GlassBottomSheetDefaults.InsideMargin` | No      |
| dragHandleColor     | `string`                            | Handle color                                                                         | `BottomSheetDefaults.dragHandleColor()`   | `BottomSheetDefaults.dragHandleColor()` | No      |
| containerColor      | `string`                            | Opaque fallback fill                                                                 | `undefined` (`.miuix-glass` CSS)          | `GlassBottomSheetDefaults.containerColor()` | No  |
| dimColor            | `string`                            | Scrim color before animation progress is applied                                     | `GlassBottomSheetDefaults.ScrimColor`     | `GlassBottomSheetDefaults.ScrimColor`  | No       |
| onDismissFinished   | `() => void`                        | Called after the hide animation completes                                            | `undefined`                               | `null`                                 | No       |
| children            | `ReactNode`                         | Sheet body                                                                           | `-`                                       | `-`                                    | Yes      |
| className           | `string`                            | Additional CSS classes applied to the sheet panel                                    | `undefined`                               | `Modifier`                             | No       |
| style               | `CSSProperties`                     | Inline styles applied to the sheet panel                                             | `undefined`                               | `Modifier`                             | No       |

### GlassBottomSheetDefaults Object

#### Constants

| Constant Name             | Type     | Description                                              | Value (Web)               | Upstream Value                                        |
| ------------------------- | -------- | -------------------------------------------------------- | ------------------------- | ----------------------------------------------------- |
| `ScrimColor`              | `string` | Scrim color before host animation                        | `"rgba(0, 0, 0, 0.2)"`    | `GlassDialogDefaults.ScrimColor` (`Color(0x33000000)`) |
| `InsideMargin`            | `object` | Default panel content padding                            | `{ width: 12, height: 0 }` | `DpSize(12.dp, 0.dp)`                                |
| `ProgressiveBlurRadius`   | `number` | Maximum blur radius of the progressive header band       | `32` (`32px`)             | `32.dp`                                               |
| `ProgressiveBlurOverhang` | `number` | Extension of the progressive header band below title row | `24` (`24px`)             | `24.dp`                                               |
| `ButtonSize`              | `number` | Diameter of header action buttons                        | `44` (`44px`)             | `44.dp`                                               |

#### Methods

| Method Name        | Return Type | Description |
| ------------------ | ----------- | ----------- |
| `containerColor()` | `string`    | Default opaque fallback fill (`var(--miuix-surface-container)`) |

## Advanced Usage

### Dismissal and Insets

`allowDismiss = false` prevents outside taps and Escape from dismissing the sheet; the caller can still update `show`. Set `enableWindowDim = false` to disable dimming. Use `onDismissFinished` for work that waits until closing completes.
