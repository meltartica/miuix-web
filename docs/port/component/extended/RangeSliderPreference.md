# RangeSliderPreference

`RangeSliderPreference` is a preference component in Miuix that combines a title/summary with a range slider control. The range slider is placed in the bottom action area of the `BasicComponent`, making it ideal for settings screens where users need to select a range of values such as price filters, frequency bands, or dual-threshold controls.

> **Sample Preview:** [Upstream `RangeSliderPreference` Live Demo](https://compose-miuix-ui.github.io/miuix/components/extended/rangesliderpreference) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { RangeSliderPreference } from "miuix-web";
```

## Basic Usage

```tsx
const [rangeValue, setRangeValue] = useState<[number, number]>([0.2, 0.8]);

<RangeSliderPreference
  value={rangeValue}
  onValueChange={setRangeValue}
  title="Range Selection"
  min={0}
  max={1}
  step={0.01}
/>
```

## With Summary

```tsx
const [priceRange, setPriceRange] = useState<[number, number]>([100, 500]);

<RangeSliderPreference
  value={priceRange}
  onValueChange={setPriceRange}
  title="Price Range"
  summary={`$${Math.round(priceRange[0])} - $${Math.round(priceRange[1])}`}
  min={0}
  max={1000}
/>
```

## Component States

### Disabled State

```tsx
const [rangeValue, setRangeValue] = useState<[number, number]>([0.3, 0.7]);

<RangeSliderPreference
  value={rangeValue}
  onValueChange={setRangeValue}
  title="Disabled Range"
  summary="This range slider is currently unavailable"
  enabled={false}
/>
```

## Properties

### RangeSliderPreference Properties

| Property Name         | Type                              | Description                                                                                                                                                                    | Default Value (Web)                       | Upstream Value                        | Required |
| --------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------- | ------------------------------------- | -------- |
| value                 | `[number, number]`                | Current values of the range slider. If either value is outside of range, it will be coerced                                                                                    | `-`                                       | `-`                                   | Yes      |
| onValueChange         | `(value: [number, number]) => void` | Lambda in which values should be updated                                                                                                                                     | `-`                                       | `-`                                   | Yes      |
| title                 | `string`                          | Title of the preference                                                                                                                                                        | `undefined`                               | `null`                                | No       |
| titleColor            | `BasicComponentColors`            | Title text color configuration                                                                                                                                                 | `BasicComponentDefaults.titleColor()`     | `BasicComponentDefaults.titleColor()` | No       |
| summary               | `string`                          | Summary description                                                                                                                                                            | `undefined`                               | `null`                                | No       |
| summaryColor          | `BasicComponentColors`            | Summary text color configuration                                                                                                                                               | `BasicComponentDefaults.summaryColor()`   | `BasicComponentDefaults.summaryColor()` | No     |
| startAction           | `ReactNode`                       | Custom start side content                                                                                                                                                      | `undefined`                               | `null`                                | No       |
| valueText             | `string`                          | Current slider value text displayed in the end area with summary-style formatting. Rendered inside the Row layout with center-vertical alignment and weight                    | `undefined` (auto-formatted)              | `null`                                | No       |
| endActions            | `ReactNode`                       | Custom end side content, rendered after valueText within the same Row                                                                                                          | `undefined`                               | `null`                                | No       |
| bottomAction          | `ReactNode`                       | Custom content at the top of the bottom area, above the range slider                                                                                                           | `undefined`                               | `null`                                | No       |
| onClick               | `() => void`                      | Callback triggered on click. When non-null, an arrow icon is displayed in the end area                                                                                         | `undefined`                               | `null`                                | No       |
| holdDownState         | `boolean`                         | Whether the component is in the pressed state                                                                                                                                  | `false`                                   | `false`                               | No       |
| enabled               | `boolean`                         | Whether the preference is enabled                                                                                                                                              | `true`                                    | `true`                                | No       |
| min / max             | `number`                          | Range of values that range slider values can take (`0..100` by default on Web; `0f..1f` `valueRange` on upstream)                                                              | `min = 0`, `max = 100`                    | `valueRange = 0f..1f`                 | No       |
| step                  | `number`                          | Step increment (`step = 1` on Web; `steps = 0` discrete count on upstream)                                                                                                     | `step = 1`                                | `steps = 0`                           | No       |
| onValueChangeFinished | `() => void`                      | Called when value change has ended                                                                                                                                             | `undefined`                               | `null`                                | No       |
| sliderHeight          | `number`                          | Height of the range slider                                                                                                                                                     | `SliderDefaults.MinHeight` (`30`)         | `SliderDefaults.MinHeight`            | No       |
| sliderColors          | `SliderColors`                    | Color configuration of the range slider                                                                                                                                        | `SliderDefaults.sliderColors()`           | `SliderDefaults.sliderColors()`       | No       |
| hapticEffect          | `SliderHapticEffect`              | Type of haptic feedback                                                                                                                                                        | `SliderDefaults.DefaultHapticEffect`      | `SliderDefaults.DefaultHapticEffect`  | No       |
| showKeyPoints         | `boolean`                         | Whether to show key point indicators on the slider. Only works when keyPoints is not null                                                                                      | `false`                                   | `false`                               | No       |
| keyPoints             | `number[]`                        | Custom key point values to display on the slider. If null, uses step positions from steps parameter. Values should be within range                                              | `undefined`                               | `null`                                | No       |
| magnetThreshold       | `number`                          | Magnetic snap threshold as a fraction (0.0 to 1.0). When slider value is within this distance from a key point, it will snap to that point. Only applies when keyPoints is set | `0.02`                                    | `0.02f`                               | No       |
| insideMargin          | `CSSProperties["padding"]`        | Internal content padding                                                                                                                                                       | `BasicComponentDefaults.InsideMargin`     | `BasicComponentDefaults.InsideMargin` | No       |
| className             | `string`                          | CSS classes applied to the component                                                                                                                                           | `undefined`                               | `Modifier`                            | No       |
| style                 | `CSSProperties`                   | Inline styles applied to the component                                                                                                                                         | `undefined`                               | `Modifier`                            | No       |

## Advanced Usage

### Price Range Filter

```tsx
const [priceRange, setPriceRange] = useState<[number, number]>([100, 500]);

<RangeSliderPreference
  value={priceRange}
  onValueChange={setPriceRange}
  title="Price Filter"
  summary={`$${Math.round(priceRange[0])} - $${Math.round(priceRange[1])}`}
  min={0}
  max={1000}
  step={10}
/>
```

### With Start Icon

```tsx
const [frequencyRange, setFrequencyRange] = useState<[number, number]>([20, 20000]);

<RangeSliderPreference
  value={frequencyRange}
  onValueChange={setFrequencyRange}
  title="Frequency Range"
  summary={`${Math.round(frequencyRange[0])}Hz - ${Math.round(frequencyRange[1])}Hz`}
  startAction={
    <Icon
      symbol={MiuixIcons.VolumeUp}
      contentDescription="Frequency Icon"
      tint="var(--miuix-on-background)"
      className="pr-4"
    />
  }
  min={20}
  max={20000}
  showKeyPoints={true}
  keyPoints={[20, 100, 1000, 5000, 10000, 20000]}
/>
```

### With Custom Key Points

```tsx
const [range, setRange] = useState<[number, number]>([20, 80]);

<RangeSliderPreference
  value={range}
  onValueChange={setRange}
  title="Custom Range"
  summary={`${Math.round(range[0])}% - ${Math.round(range[1])}%`}
  min={0}
  max={100}
  showKeyPoints={true}
  keyPoints={[0, 20, 40, 60, 80, 100]}
  magnetThreshold={0.03}
/>
```
