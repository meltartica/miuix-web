# GlassTransformPopup

`GlassTransformPopup` is a glass menu that transforms from an associated control.

> **Sample Preview:** [Upstream `GlassTransformPopup` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glasstransformpopup) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Warning — Background Sampling:**
> When using background sampling on upstream Compose, `backdrop` must record opaque content behind the component and exclude the glass surface that samples it. See [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass#background-sampling) for setup.

## Import

```tsx
import {
  GlassIconButton,
  GlassTransformPopup,
  GlassPopupItem,
} from "miuix-web";
```

## Basic Usage

Place `GlassTransformPopup` inside the anchor wrapper; it measures the parent anchor automatically and animates with Miuix arc bounds/position springs. Keep the call mounted until exit animation completes; do not wrap it in `{show && ...}`.

```tsx
const [show, setShow] = useState(false);

<div className="relative inline-block">
  <GlassIconButton onClick={() => setShow(true)}>
    <span>⋯</span>
  </GlassIconButton>
  <GlassTransformPopup
    show={show}
    onDismissRequest={() => setShow(false)}
  >
    <GlassPopupItem text="Rename" onClick={() => setShow(false)} />
    <GlassPopupItem text="Delete" onClick={() => setShow(false)} />
  </GlassTransformPopup>
</div>
```

## Properties

### GlassTransformPopup Properties

| Property Name       | Type            | Description                                                                                             | Default Value (Web)                       | Upstream Value                                        | Required |
| ------------------- | --------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------- | ----------------------------------------------------- | -------- |
| show / open         | `boolean`       | Whether the menu is open; keep the call mounted during exit                                             | `false`                                   | `-`                                                   | Yes      |
| onDismissRequest    | `() => void`    | Called for an outside tap or Escape/Back request                                                        | `-`                                       | `-`                                                   | Yes      |
| align               | `"start" \| "end"` | Horizontal alignment of the expanded panel relative to anchor                                        | `"end"`                                   | `Alignment.End` (`horizontalAlignment`)               | No       |
| cornerRadius        | `number`        | Settled panel corner radius                                                                             | `GlassPopupDefaults.CornerRadius` (`24`)  | `GlassPopupDefaults.CornerRadius` (`24.dp`)           | No       |
| startCornerRadius   | `number`        | Radius at the start of opening transform                                                                | `4`                                       | `4.dp`                                                | No       |
| anchor / backdrop / anchorContent | - | Measured automatically from parent element and CSS backdrop on Web                                     | Parent element                            | Required on upstream                                  | No       |
| simplified / stacked / sizing / visuals | - | Upstream layout & material options                                                                  | `.miuix-glass` CSS                        | `GlassPopupSizing()` / `GlassPopupDefaults.visuals()` | No       |
| className           | `string`        | Additional CSS classes applied to the panel                                                             | `undefined`                               | `Modifier`                                            | No       |
| children            | `ReactNode`     | Menu rows (`GlassPopupItem`)                                                                            | `-`                                       | `-`                                                   | Yes      |

### Defaults

Sizing and appearance options are documented in [GlassPopup shared defaults](./GlassPopup.md#glasspopupdefaults-object).

## Advanced Usage

### Anchor API

On upstream Compose, use `rememberGlassPopupAnchor()` and one anchor for each control/menu relationship (`Modifier.glassPopupAnchor`, `Modifier.glassPopupAnchorContent`, `Modifier.glassPopupAnchorRow`, `Modifier.glassPopupAnchorValue`). On Web, `GlassTransformPopup` automatically measures its parent anchor element via `getBoundingClientRect()`.
