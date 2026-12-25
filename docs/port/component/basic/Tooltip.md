# Tooltip

`Tooltip` is a component in Miuix that briefly describes an anchor element. Following Material 3, a single `TooltipBox` anchors a tooltip to its content; you fill its `tooltip` slot with a `PlainTooltip` (a short inverse-surface label) or a `RichTooltip` (a surface-container card with an optional title and action). Tooltips are shown on hover (mouse) or long press (touch), or programmatically via `TooltipState`.

> **Sample Preview:** [Upstream `Tooltip` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/tooltip) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import {
  TooltipBox,
  RichTooltipBox,
  PlainTooltip,
  RichTooltip,
  rememberTooltipState,
  useTooltipState,
  TooltipDefaults,
  TooltipAnchorPosition,
  Tooltip,
  type TooltipState,
} from "miuix-web";
```

## Basic Usage

The quickest way to label an icon-only control is the `text` convenience prop of `TooltipBox`:

```tsx
<TooltipBox text="Search">
  <IconButton onClick={() => { /* ... */ }}>
    <Icon symbol={MiuixIcons.Search} contentDescription="Search" />
  </IconButton>
</TooltipBox>
```

## TooltipBox

`TooltipBox` anchors a tooltip to its `children`. Its `tooltip` prop is filled with `PlainTooltip` or `RichTooltip`.

```tsx
function TooltipBox(props: TooltipBoxProps)
```

| Parameter Name  | Type                    | Description                                                        | Default Value (Web)                                      | Upstream Value | Required |
| --------------- | ----------------------- | ------------------------------------------------------------------ | -------------------------------------------------------- | -------------- | -------- |
| positionProvider | `TooltipPositionProvider` | Positions the tooltip; see `TooltipDefaults.rememberTooltipPositionProvider` | `TooltipDefaults.rememberTooltipPositionProvider()` | `-` (Required) | No |
| tooltip         | `ReactNode`             | The tooltip content (`PlainTooltip` / `RichTooltip`)              | `-`                                                      | `-`            | No (or `text`) |
| text            | `string`                | Convenience plain-tooltip text                                     | `-`                                                      | `-`            | No       |
| state           | `TooltipState`          | State controlling visibility                                       | `rememberTooltipState()`                                 | `-` (Required) | No       |
| focusable       | `boolean`               | Whether the tooltip is focusable (`true` for interactive rich tooltips) | `false`                                            | `false`        | No       |
| enableUserInput | `boolean`               | Whether hover / long press on the anchor shows the tooltip         | `true`                                                   | `true`         | No       |
| enabled         | `boolean`               | Alias for `enableUserInput`                                        | `true`                                                   | `true` (convenience) | No |
| positioning     | `TooltipAnchorPosition` | Preferred anchor position when `positionProvider` is omitted       | `TooltipAnchorPosition.Below`                            | `Below` (convenience) | No |
| containerColor  | `string`                | Container color for convenience `text` tooltip                     | `TooltipDefaults.plainTooltipContainerColor`             | `onSecondaryVariant` | No |
| contentColor    | `string`                | Content color for convenience `text` tooltip                       | `TooltipDefaults.plainTooltipContentColor`               | `secondaryVariant` | No |
| className       | `string`                | Additional CSS classes applied to the anchor wrapper               | `undefined`                                              | `Modifier`     | No       |
| style           | `CSSProperties`         | Inline styles applied to the anchor wrapper                        | `undefined`                                              | `Modifier`     | No       |
| children        | `ReactNode`             | The anchor content                                                 | `-`                                                      | `-`            | Yes      |

```tsx
<TooltipBox
  positionProvider={TooltipDefaults.rememberTooltipPositionProvider()}
  tooltip={<PlainTooltip><span>Add to favorites</span></PlainTooltip>}
  state={rememberTooltipState()}
>
  <IconButton onClick={() => { /* ... */ }}>
    <Icon symbol={MiuixIcons.Ok} contentDescription="Add to favorites" />
  </IconButton>
</TooltipBox>
```

## PlainTooltip

`PlainTooltip` is a short, non-interactive label rendered on the Miuix inverse surface. Use it inside the `TooltipBox` `tooltip` prop.

```tsx
function PlainTooltip(props: PlainTooltipProps)
```

| Parameter Name | Type          | Description                                  | Default Value (Web)                        | Upstream Value                           | Required |
| -------------- | ------------- | -------------------------------------------- | ------------------------------------------ | ---------------------------------------- | -------- |
| caretShape     | `string \| null` | Caret shape (`TooltipDefaults.caretShape()`) | `null`                                     | `null`                                   | No       |
| maxWidth       | `number`      | Maximum width of the plain tooltip           | `TooltipDefaults.PlainTooltipMaxWidth` (`200`) | `TooltipDefaults.PlainTooltipMaxWidth` | No       |
| cornerRadius   | `number`      | Corner radius of the plain tooltip           | `TooltipDefaults.PlainTooltipCornerRadius` (`12`) | `TooltipDefaults.PlainTooltipCornerRadius` | No |
| containerColor | `string`      | Container background color                   | `TooltipDefaults.plainTooltipContainerColor` | `TooltipDefaults.plainTooltipContainerColor` | No |
| contentColor   | `string`      | Text/content color                           | `TooltipDefaults.plainTooltipContentColor` | `TooltipDefaults.plainTooltipContentColor` | No       |
| insideMargin   | `string`      | Inner padding of the plain tooltip           | `TooltipDefaults.PlainTooltipInsideMargin` (`"8px 12px"`) | `TooltipDefaults.PlainTooltipInsideMargin` | No |
| className      | `string`      | Additional CSS classes                       | `undefined`                                | `Modifier`                               | No       |
| style          | `CSSProperties` | Inline styles                              | `undefined`                                | `Modifier`                               | No       |
| children       | `ReactNode`   | Tooltip label content                        | `-`                                        | `-`                                      | Yes      |

By default the plain tooltip uses an inverse surface tone (a dark bubble in light theme, a light bubble in dark theme). Pass `caretShape={TooltipDefaults.caretShape()}` to draw a caret pointing at the anchor; the default is caret-less.

## RichTooltip

`RichTooltip` is a persistent, interactive card with an optional title and action, rendered on a normal `surfaceContainer`. Use it inside the `TooltipBox` `tooltip` prop.

```tsx
function RichTooltip(props: RichTooltipProps)
```

| Parameter Name | Type              | Description                                  | Default Value (Web)                       | Upstream Value                          | Required |
| -------------- | ----------------- | -------------------------------------------- | ----------------------------------------- | --------------------------------------- | -------- |
| title          | `ReactNode`       | Optional title shown above the body          | `undefined`                               | `null`                                  | No       |
| action         | `ReactNode`       | Optional action shown below the body         | `undefined`                               | `null`                                  | No       |
| caretShape     | `string \| null`  | Caret shape (`TooltipDefaults.caretShape()`) | `null`                                    | `null`                                  | No       |
| maxWidth       | `number`          | Maximum width of the rich tooltip            | `TooltipDefaults.RichTooltipMaxWidth` (`320`) | `TooltipDefaults.RichTooltipMaxWidth` | No     |
| cornerRadius   | `number`          | Corner radius of the rich tooltip            | `TooltipDefaults.RichTooltipCornerRadius` (`16`) | `TooltipDefaults.RichTooltipCornerRadius` | No |
| colors         | `RichTooltipColors` | Color configuration                        | `TooltipDefaults.richTooltipColors()`     | `TooltipDefaults.richTooltipColors()`   | No       |
| insideMargin   | `string`          | Inner padding of the rich tooltip            | `TooltipDefaults.RichTooltipInsideMargin` (`"16px"`) | `TooltipDefaults.RichTooltipInsideMargin` | No |
| className      | `string`          | Additional CSS classes                       | `undefined`                               | `Modifier`                              | No       |
| style          | `CSSProperties`   | Inline styles                                | `undefined`                               | `Modifier`                              | No       |
| children / text | `ReactNode`      | Body content of the tooltip                  | `-`                                       | `-`                                     | Yes      |

A rich tooltip is interactive, so set `focusable={true}` on the `TooltipBox` (the convenience `RichTooltipBox` does this for you) so an outside tap dismisses it and its action is reachable.

```tsx
const tooltipState = rememberTooltipState({ isPersistent: true });

<TooltipBox
  positionProvider={TooltipDefaults.rememberTooltipPositionProvider()}
  tooltip={
    <RichTooltip
      title={<span>What's new</span>}
      action={<TextButton text="Got it" onClick={() => tooltipState.dismiss()} />}
    >
      <span>Rich tooltips support a title, supporting text, and an action.</span>
    </RichTooltip>
  }
  state={tooltipState}
  focusable={true}
>
  <IconButton onClick={() => tooltipState.show()}>
    <Icon symbol={MiuixIcons.Ok} contentDescription="What's new" />
  </IconButton>
</TooltipBox>
```

## TooltipState

`TooltipState` controls the tooltip's visibility. A single active dismiss callback ensures only one tooltip is visible at a time.

```tsx
interface TooltipState {
  isVisible: boolean;
  isPersistent: boolean;
  show: () => void;
  dismiss: () => void;
  onDispose: () => void;
}

function rememberTooltipState(options?: {
  initialIsVisible?: boolean;
  isPersistent?: boolean;
}): TooltipState
```

| Parameter Name   | Type      | Description                                        | Default Value (Web) | Upstream Value | Required |
| ---------------- | --------- | -------------------------------------------------- | ------------------- | -------------- | -------- |
| initialIsVisible | `boolean` | Whether the tooltip is initially visible           | `false`             | `false`        | No       |
| isPersistent     | `boolean` | Whether the tooltip stays visible until dismissed  | `false`             | `false`        | No       |
| mutatorMutex     | -         | Handled internally on Web via single active tracker | Single active ref   | `BasicTooltipDefaults.GlobalMutatorMutex` | No |

When `isPersistent` is `false` (plain tooltips), the tooltip is dismissed automatically after a short timeout (`1500ms`). When `true` (rich tooltips), it stays until `dismiss()`, an outside pointer down, or pressing `Escape`.

## TooltipDefaults

`TooltipDefaults` provides position providers, colors, the caret, and dimension constants.

### Position provider

```tsx
TooltipDefaults.rememberTooltipPositionProvider(
  positioning = TooltipAnchorPosition.Below,
  spacingBetweenTooltipAndAnchor = TooltipDefaults.SpacingBetweenTooltipAndAnchor,
)
```

`TooltipAnchorPosition` selects the preferred side: `Above`, `Below`, `Left`, `Right`, `Start`, `End`. The tooltip is centered on the cross axis and flips to the opposite side when there is not enough room.

### Colors

```tsx
// Plain tooltip (inverse surface)
const plainContainer = TooltipDefaults.plainTooltipContainerColor; // var(--miuix-on-secondary-variant)
const plainContent = TooltipDefaults.plainTooltipContentColor;     // var(--miuix-secondary-variant)

// Rich tooltip (surface container)
const richColors = TooltipDefaults.richTooltipColors({
  containerColor: "var(--miuix-surface-container)",
  contentColor: "var(--miuix-on-surface-container-variant)",
  titleContentColor: "var(--miuix-on-surface-container)",
  actionContentColor: "var(--miuix-primary)",
});
```

`RichTooltipColors` is an interface of `containerColor`, `contentColor`, `titleContentColor`, and `actionContentColor`.

### Caret

```tsx
TooltipDefaults.caretShape() // "caret"
TooltipDefaults.caretSize    // { width: 16, height: 8 }
```

Pass `caretShape={TooltipDefaults.caretShape()}` to `PlainTooltip` / `RichTooltip` to draw a caret pointing at the anchor (for `Above` / `Below` positioning). The default is caret-less, matching the rest of Miuix's floating surfaces.

### Constants

| Constant Name                   | Type     | Description                                  | Value (Web)                                      | Upstream Value                                     |
| ------------------------------- | -------- | -------------------------------------------- | ------------------------------------------------ | -------------------------------------------------- |
| `SpacingBetweenTooltipAndAnchor` | `number` | Spacing between a tooltip and its anchor     | `8` (`8px`)                                      | `8.dp`                                             |
| `PlainTooltipMaxWidth`          | `number` | Maximum width of a plain tooltip             | `200` (`200px`)                                  | `200.dp`                                           |
| `PlainTooltipCornerRadius`      | `number` | Corner radius of a plain tooltip             | `12` (`12px`)                                    | `12.dp`                                            |
| `PlainTooltipInsideMargin`      | `string` | Inner padding of a plain tooltip             | `"8px 12px"`                                     | `PaddingValues(horizontal = 12.dp, vertical = 8.dp)` |
| `RichTooltipMaxWidth`           | `number` | Maximum width of a rich tooltip              | `320` (`320px`)                                  | `320.dp`                                           |
| `RichTooltipCornerRadius`       | `number` | Corner radius of a rich tooltip              | `16` (`16px`)                                    | `16.dp`                                            |
| `RichTooltipInsideMargin`       | `string` | Inner padding of a rich tooltip              | `"16px"`                                         | `PaddingValues(all = 16.dp)`                       |
| `RichTooltipActionCornerRadius` | `number` | Corner radius of a rich tooltip action button | `8` (`8px`)                                     | `8.dp`                                             |
| `RichTooltipActionInsideMargin` | `string` | Inner padding of a rich tooltip action button | `"6px 12px"`                                    | `PaddingValues(horizontal = 12.dp, vertical = 6.dp)` |
| `caretSize`                     | `object` | Size of the caret                            | `{ width: 16, height: 8 }`                       | `DpSize(16.dp, 8.dp)`                              |

## Convenience overloads

For the common cases you can skip the position provider and content components.

### Plain tooltip

```tsx
<TooltipBox
  text="Search"
  positioning={TooltipAnchorPosition.Below}
>
  {children}
</TooltipBox>
```

### Rich tooltip

```tsx
function RichTooltipBox(props: RichTooltipBoxProps)
```

`RichTooltipBox` is persistent and focusable. Trigger it via long press / hover, or hoist `state` and call `state.show()` from the anchor's own click. The action invokes `onActionClick` then dismisses the tooltip.

```tsx
const richState = rememberTooltipState({ isPersistent: true });

<RichTooltipBox
  title="Rich tooltip"
  text="Rich tooltips support a title, supporting text, and an action."
  actionText="Got it"
  onActionClick={() => { /* ... */ }}
  state={richState}
>
  <TextButton
    text="Show rich tooltip"
    onClick={() => richState.show()}
  />
</RichTooltipBox>
```
