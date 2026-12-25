# GlassTextField

`GlassTextField` is a text input field styled for translucent glass surfaces such as [GlassDialog](./GlassDialog.md) and [GlassBottomSheet](./GlassBottomSheet.md). It delegates to [TextField](../basic/TextField.md) with `GlassTextFieldDefaults.textFieldColors()` so the input container and label remain legible over frosted glass.

> **Sample Preview:** [Upstream `GlassTextField` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glasstextfield) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { GlassTextField, GlassTextFieldDefaults } from "miuix-web";
```

## Basic Usage

```tsx
const [text, setText] = useState("");

<GlassTextField
  value={text}
  onValueChange={setText}
  label="Input something..."
  useLabelAsPlaceholder={true}
/>
```

## Properties

`GlassTextField` accepts the same parameters as [TextField](../basic/TextField.md#properties), with `colors` defaulting to `GlassTextFieldDefaults.textFieldColors()`, `cornerRadius` defaulting to `GlassTextFieldDefaults.CornerRadius`, and `insideMargin` defaulting to `GlassTextFieldDefaults.InsideMargin`.

## Defaults

### GlassTextFieldDefaults

| Name                 | Type              | Description |
| -------------------- | ----------------- | ----------- |
| `CornerRadius`       | `number`          | Default corner radius (`TextFieldDefaults.CornerRadius` = `18`) |
| `InsideMargin`       | `string`          | Default inner padding (`TextFieldDefaults.InsideMargin` = `"16px 16px"`) |
| `textFieldColors()`  | `TextFieldColors` | Translucent tonal fill and higher-contrast label color for glass surfaces |
