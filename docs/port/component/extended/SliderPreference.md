# SliderPreference

`SliderPreference` is a preference component in Miuix that combines a title/summary with a slider control. The slider is placed in the bottom action area of the `BasicComponent`, making it ideal for settings screens where users need to adjust values such as volume, brightness, or font size.

> **Sample Preview:** [Upstream `SliderPreference` Live Demo](https://compose-miuix-ui.github.io/miuix/components/extended/sliderpreference) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { SliderPreference } from "miuix-web";
```

## Basic Usage

```tsx
const [sliderValue, setSliderValue] = useState(0.5);

<SliderPreference
  value={sliderValue}
  onValueChange={setSliderValue}
  title="Volume"
/>
```

## With Summary

```tsx
const [brightness, setBrightness] = useState(0.8);

<SliderPreference
  value={brightness}
  onValueChange={setBrightness}
  title="Brightness"
  summary="Adjust screen brightness level"
/>
```

## Component States

### Disabled State

```tsx
const [value, setValue] = useState(0.5);

<SliderPreference
  value={value}
  onValueChange={setValue}
  title="Disabled Slider"
  summary="This slider is currently unavailable"
  enabled={false}
/>
```

## Properties

### SliderPreference Properties

| Property Name         | Type                         | Description                                                                                                                                                                    | Default Value (Web)                       | Upstream Value                        | Required |
| --------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------- | ------------------------------------- | -------- |
| value                 | `number`                     | Current value of the slider. If outside of range provided, value will be coerced to this range                                                                                 | `-`                                       | `-`                                   | Yes      |
| onValueChange         | `(value: number) => void`    | Callback when value changes                                                                                                                                                    | `-`                                       | `-`                                   | Yes      |
| title                 | `string`                     | Title of the preference                                                                                                                                                        | `undefined`                               | `null`                                | No       |
| titleColor            | `BasicComponentColors`       | Title text color configuration                                                                                                                                                 | `BasicComponentDefaults.titleColor()`     | `BasicComponentDefaults.titleColor()` | No       |
| summary               | `string`                     | Summary description                                                                                                                                                            | `undefined`                               | `null`                                | No       |
| summaryColor          | `BasicComponentColors`       | Summary text color configuration                                                                                                                                               | `BasicComponentDefaults.summaryColor()`   | `BasicComponentDefaults.summaryColor()` | No     |
| startAction           | `ReactNode`                  | Custom start side content                                                                                                                                                      | `undefined`                               | `null`                                | No       |
| valueText             | `string`                     | Current slider value text displayed in the end area with summary-style formatting. Rendered inside the Row layout with center-vertical alignment and weight                    | `undefined` (auto-formatted)              | `null`                                | No       |
| endActions            | `ReactNode`                  | Custom end side content, rendered after valueText within the same Row                                                                                                          | `undefined`                               | `null`                                | No       |
| bottomAction          | `ReactNode`                  | Custom content at the top of the bottom area, above the slider                                                                                                                 | `undefined`                               | `null`                                | No       |
| onClick               | `() => void`                 | Callback triggered on click. When non-null, an arrow icon is displayed in the end area                                                                                         | `undefined`                               | `null`                                | No       |
| holdDownState         | `boolean`                    | Whether the component is in the pressed state                                                                                                                                  | `false`                                   | `false`                               | No       |
| enabled               | `boolean`                    | Whether the preference is enabled                                                                                                                                              | `true`                                    | `true`                                | No       |
| min / max             | `number`                     | Range of values that this slider can take (`0..100` by default on Web; `0f..1f` `valueRange` on upstream)                                                                      | `min = 0`, `max = 100`                    | `valueRange = 0f..1f`                 | No       |
| steps                 | `number`                     | Step increment (`step = 1` on Web; `steps = 0` discrete count on upstream)                                                                                                     | `step = 1`                                | `steps = 0`                           | No       |
| onValueChangeFinished | `() => void`                 | Called when value change has ended                                                                                                                                             | `undefined`                               | `null`                                | No       |
| reverseDirection      | `boolean`                    | Controls the direction of slider. When false (default), follows LayoutDirection (L-R in LTR, R-L in RTL). When true, reverses the direction.                                   | `false`                                   | `false`                               | No       |
| sliderHeight          | `number`                     | Height of the slider                                                                                                                                                           | `SliderDefaults.MinHeight` (`30`)         | `SliderDefaults.MinHeight`            | No       |
| sliderColors          | `SliderColors`               | Color configuration of the slider                                                                                                                                              | `SliderDefaults.sliderColors()`           | `SliderDefaults.sliderColors()`       | No       |
| hapticEffect          | `SliderHapticEffect`         | Type of haptic feedback                                                                                                                                                        | `SliderDefaults.DefaultHapticEffect`      | `SliderDefaults.DefaultHapticEffect`  | No       |
| showKeyPoints         | `boolean`                    | Whether to show key point indicators on the slider. Only works when keyPoints is not null                                                                                      | `false`                                   | `false`                               | No       |
| keyPoints             | `number[]`                   | Custom key point values to display on the slider. If null, uses step positions from steps parameter. Values should be within range                                              | `undefined`                               | `null`                                | No       |
| magnetThreshold       | `number`                     | Magnetic snap threshold as a fraction (0.0 to 1.0). When slider value is within this distance from a key point, it will snap to that point. Only applies when keyPoints is set | `0.02`                                    | `0.02f`                               | No       |
| insideMargin          | `CSSProperties["padding"]`   | Internal content padding                                                                                                                                                       | `BasicComponentDefaults.InsideMargin`     | `BasicComponentDefaults.InsideMargin` | No       |
| className             | `string`                     | CSS classes applied to the component                                                                                                                                           | `undefined`                               | `Modifier`                            | No       |
| style                 | `CSSProperties`              | Inline styles applied to the component                                                                                                                                         | `undefined`                               | `Modifier`                            | No       |

## Advanced Usage

### Custom Value Range with Steps

```tsx
const [temperature, setTemperature] = useState(25);

<SliderPreference
  value={temperature}
  onValueChange={setTemperature}
  title="Temperature"
  summary={`Current: ${Math.round(temperature)}°C`}
  min={16}
  max={32}
  step={1}
  hapticEffect="Step"
/>
```

### With Start Icon

```tsx
const [volume, setVolume] = useState(0.7);

<SliderPreference
  value={volume}
  onValueChange={setVolume}
  title="Volume"
  summary={`${Math.round(volume * 100)}%`}
  startAction={
    <Icon
      symbol={MiuixIcons.VolumeUp}
      contentDescription="Volume Icon"
      tint="var(--miuix-on-background)"
      className="pr-4"
    />
  }
  min={0}
  max={1}
  step={0.01}
/>
```

### With Custom Key Points

```tsx
const [fontSize, setFontSize] = useState(14);

<SliderPreference
  value={fontSize}
  onValueChange={setFontSize}
  title="Font Size"
  summary={`Current: ${Math.round(fontSize)}sp`}
  min={10}
  max={24}
  showKeyPoints={true}
  keyPoints={[10, 12, 14, 16, 18, 20, 24]}
  magnetThreshold={0.05}
  hapticEffect="Step"
/>
```
