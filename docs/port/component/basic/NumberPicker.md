# NumberPicker

`NumberPicker` is a basic interactive component in Miuix used for selecting a value from a range of numbers by vertical scrolling. The selected item is centered and highlighted, while surrounding items fade out and scale down. Supports infinite scrolling with the `wrapAround` parameter.

> **Sample Preview:** [Upstream `NumberPicker` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/numberpicker) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { NumberPicker, NumberPickerDefaults } from "miuix-web";
```

## Basic Usage

```tsx
const [value, setValue] = useState(5);

<NumberPicker value={value} onValueChange={setValue} range={[0, 10]} />
```

## Component States

### Disabled State

```tsx
const [value, setValue] = useState(5);

<NumberPicker value={value} onValueChange={setValue} range={[0, 10]} enabled={false} />
```

### Infinite Scrolling

When `wrapAround` is enabled, the picker wraps from the last item back to the first, allowing continuous scrolling.

```tsx
const [value, setValue] = useState(0);

<NumberPicker value={value} onValueChange={setValue} range={[0, 23]} wrapAround />
```

## Properties

### NumberPicker Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `value` | `number` | Current selected value. If outside range, it will be coerced | `-` | `-` | Yes |
| `onValueChange` | `(value: number) => void` | Callback invoked when the selected value changes | `-` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the picker | `undefined` | `Modifier` | No |
| `enabled` | `boolean` | Whether the picker is enabled for user interaction | `true` | `true` | No |
| `range` (`min` / `max`) | `[number, number]` | The range of selectable values | `[0, 100]` | `0..10` | No |
| `label` | `(value: number) => string` | Converts a value to its display string | `(v) => String(v)` | `{ it.toString() }` | No |
| `visibleItemCount` | `number` | Number of visible items. Must be odd and at least 3 | `5` | `5` | No |
| `wrapAround` | `boolean` | Whether the picker wraps around (infinite scrolling) | `false` | `false` | No |
| `colors` | `NumberPickerColors` | Color configuration of the picker | `NumberPickerDefaults.colors()` | `NumberPickerDefaults.colors()` | No |
| `textStyle` | `React.CSSProperties` | Text style for picker items | `undefined` | `MiuixTheme.textStyles.title1` | No |
| `itemHeight` | `number` | Vertical spacing between item centers | `NumberPickerDefaults.ItemHeight` (`42`) | `NumberPickerDefaults.ItemHeight` | No |

### NumberPickerDefaults Object

The `NumberPickerDefaults` object provides default configurations for the `NumberPicker` component.

#### Properties

| Property Name | Type | Description | Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `ItemHeight` | `number` | Default height of each item | `42` | `42.dp` |

#### Methods

| Method Name | Return Type | Description |
| :--- | :--- | :--- |
| `colors()` | `NumberPickerColors` | Creates default color configuration |

### NumberPickerColors Class

| Property Name | Type | Description | Default Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `selectedTextColor` | `string` | Text color for the selected (center) item | `"var(--miuix-on-surface)"` | `MiuixTheme.colorScheme.onSurface` |
| `unselectedTextColor` | `string` | Text color for unselected items | `"var(--miuix-on-surface-variant-summary)"` | `MiuixTheme.colorScheme.onSurfaceVariantSummary` |
| `disabledSelectedTextColor` | `string` | Selected text color when disabled | `"var(--miuix-disabled-on-secondary-variant)"` | `MiuixTheme.colorScheme.disabledOnSecondaryVariant` |
| `disabledUnselectedTextColor` | `string` | Unselected text color when disabled | `"var(--miuix-disabled-on-secondary-variant)"` | `MiuixTheme.colorScheme.disabledOnSecondaryVariant` |

## Advanced Usage

### Custom Label Format

```tsx
const [hour, setHour] = useState(9);

<NumberPicker
  value={hour}
  onValueChange={setHour}
  range={[0, 23]}
  label={(v) => String(v).padStart(2, "0")} // "00", "01", ... "23"
/>
```

### Time Picker

Combine two `NumberPicker`s to create a time picker:

```tsx
const [hour, setHour] = useState(16);
const [minute, setMinute] = useState(30);

<div className="flex items-center justify-center gap-2">
  <NumberPicker
    value={hour}
    onValueChange={setHour}
    range={[0, 23]}
    label={(v) => String(v).padStart(2, "0")}
    wrapAround
  />
  <Text text=":" fontWeight={700} />
  <NumberPicker
    value={minute}
    onValueChange={setMinute}
    range={[0, 59]}
    label={(v) => String(v).padStart(2, "0")}
    wrapAround
  />
</div>
```

### Custom Visible Item Count

```tsx
<NumberPicker value={value} onValueChange={setValue} range={[1, 100]} visibleItemCount={3} />
```

### Custom Colors

```tsx
<NumberPicker
  value={value}
  onValueChange={setValue}
  range={[0, 10]}
  colors={NumberPickerDefaults.colors({
    selectedTextColor: "red",
    unselectedTextColor: "gray",
  })}
/>
```
