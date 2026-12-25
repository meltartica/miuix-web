# Slider

`Slider` is a basic interactive component in Miuix used for selecting values within a continuous range. Users can adjust values by dragging the slider, making it suitable for scenarios such as volume adjustment, brightness control, and progress display.

Miuix also provides `VerticalSlider` (upstream) and `RangeSlider` for selecting a range of values.

> **Sample Preview:** [Upstream `Slider` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/slider) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { Slider, RangeSlider, SliderDefaults } from "miuix-web";
```

## Basic Usage

### Slider

```tsx
const [sliderValue, setSliderValue] = useState(0.5);

<Slider value={sliderValue} onValueChange={setSliderValue} />
```

### RangeSlider

```tsx
const [rangeValue, setRangeValue] = useState<[number, number]>([20, 80]);

<RangeSlider value={rangeValue} onValueChange={setRangeValue} />
```

## Component States

### Disabled State

```tsx
const [value, setValue] = useState(0.5);

<Slider value={value} onValueChange={setValue} enabled={false} />
```

## Haptic Feedback

`Slider` supports haptic feedback, which can be customized through the `hapticEffect` parameter. See [SliderHapticEffect](#sliderhapticeffect) for details.

```tsx
const [value, setValue] = useState(0.5);

<Slider
  value={value}
  onValueChange={setValue}
  hapticEffect={SliderDefaults.SliderHapticEffect.Step}
/>
```

## Properties

### Slider Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `value` | `number` | Current value of the slider. If outside of `valueRange` provided, value will be coerced to this range | `-` | `-` | Yes |
| `onValueChange` | `(value: number) => void` | Callback when value changes | `-` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the slider | `undefined` | `Modifier` | No |
| `enabled` (`disabled` alias) | `boolean` | Whether the slider is enabled | `true` | `true` | No |
| `valueRange` (`min` / `max`) | `number` / `number` | Range of values that this slider can take. The passed value will be coerced to this range | `min = 0, max = 1` | `0f..1f` | No |
| `steps` (`step`) | `number` | Amount of discrete allowable values (Web uses `step` increment). If `0`, the slider behaves continuously. Must not be negative | `0.01` | `0` | No |
| `onValueChangeFinished` | `() => void` | Called when value change has ended | `undefined` | `null` | No |
| `reverseDirection` | — | Controls the direction of slider. When `false` (default), follows layout direction (L-R in LTR, R-L in RTL). When `true`, reverses the direction | Omitted (follows CSS `dir`) | `false` | No |
| `height` | `number` | Height of the slider | `SliderDefaults.MinHeight` (`28`) | `SliderDefaults.MinHeight` | No |
| `colors` | `SliderColors` | Color configuration of the slider | `SliderDefaults.sliderColors()` | `SliderDefaults.sliderColors()` | No |
| `hapticEffect` | `SliderHapticEffect` | Type of haptic feedback | `SliderDefaults.DefaultHapticEffect` (`"edge"`) | `SliderDefaults.DefaultHapticEffect` | No |
| `showKeyPoints` | `boolean` | Whether to show key point indicators on the slider. Only works when `keyPoints` is not null | `false` | `false` | No |
| `keyPoints` | `number[]` | Custom key point values to display on the slider. If null, uses step positions from `steps` parameter. Values should be within `valueRange` | `undefined` | `null` | No |
| `magnetThreshold` | `number` | Magnetic snap threshold as a fraction (`0.0` to `1.0`). When slider value is within this distance from a key point, it will snap to that point. Only applies when `keyPoints` is set | `0.02` | `0.02f` | No |

### RangeSlider Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `value` | `[number, number]` | Current `[start, end]` values of the RangeSlider. If either value is outside of `valueRange`, it will be coerced | `-` | `-` | Yes |
| `onValueChange` | `(value: [number, number]) => void` | Lambda in which values should be updated | `-` | `-` | Yes |
| `modifier` (`className`) | `string` | Modifier applied to the slider | `undefined` | `Modifier` | No |
| `enabled` (`disabled` alias) | `boolean` | Whether the slider is enabled | `true` | `true` | No |
| `valueRange` (`min` / `max`) | `number` / `number` | Range of values that RangeSlider values can take | `min = 0, max = 100` | `0f..1f` | No |
| `steps` (`step`) | `number` | Amount of discrete allowable values (Web uses `step` increment) | `1` | `0` | No |
| `height` | `number` | Height of the slider | `28` | `SliderDefaults.MinHeight` | No |
| `showKeyPoints` | `boolean` | Whether to show key point indicators on the slider. Only works when `keyPoints` is not null | `false` | `false` | No |
| `keyPoints` | `number[]` | Custom key point values to display on the slider. If null, uses step positions from `steps` parameter. Values should be within `valueRange` | `undefined` | `null` | No |

### SliderDefaults Object

The `SliderDefaults` object provides default configurations for the `Slider` component.

#### Constants

| Constant Name | Type | Value (Web) | Upstream Value | Description |
| :--- | :--- | :---: | :---: | :--- |
| `MinHeight` | `number` | `28` | `28.dp` | Default height of the slider |
| `KeyPointRadius` | `number` | `3.855` | `3.855.dp` | Default radius of key points |
| `DefaultHapticEffect` | `SliderHapticEffect` | `"edge"` | `SliderHapticEffect.Edge` | Default haptic feedback type |

### SliderHapticEffect

| Value | Web Value | Description |
| :--- | :--- | :--- |
| `None` | `"none"` | No haptic feedback |
| `Edge` | `"edge"` | Haptic feedback at edges |
| `Step` | `"step"` | Haptic feedback at each step |

#### Methods

| Method Name | Return Type | Description |
| :--- | :--- | :--- |
| `sliderColors()` | `SliderColors` | Creates default color configuration |

### SliderColors Class

| Property Name | Type | Description | Default Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `foregroundColor` | `string` | Foreground color of the slider | `"var(--miuix-primary)"` | `MiuixTheme.colorScheme.primary` |
| `disabledForegroundColor` | `string` | Foreground color when disabled | `"var(--miuix-disabled-primary-slider)"` | `MiuixTheme.colorScheme.disabledPrimarySlider` |
| `backgroundColor` | `string` | Background color of the slider | `"var(--miuix-slider-bg)"` | `tertiaryContainerVariant` |
| `disabledBackgroundColor` | `string` | Background color when disabled | `"var(--miuix-slider-bg)"` | `disabledSecondaryVariant` |
| `thumbColor` | `string` | Thumb color | `"#ffffff"` | `Color.White` |
| `disabledThumbColor` | `string` | Thumb color when disabled | `"rgba(255, 255, 255, 0.7)"` | `Color.White.copy(0.7f)` |
| `keyPointColor` | `string` | Color of key point indicators in background | `"var(--miuix-slider-key-point)"` | `onSurfaceVariantSummary` |
| `keyPointForegroundColor` | `string` | Color of key point indicators in foreground | `"var(--miuix-slider-key-point-fg)"` | `onPrimary` |

## Advanced Usage

### Custom Value Range

```tsx
const [temperature, setTemperature] = useState(25);

<div>
  <Text text={`Temperature: ${Math.round(temperature)}°C`} />
  <Slider value={temperature} onValueChange={setTemperature} min={16} max={32} step={1} />
</div>
```

### Discrete Steps

```tsx
const [rating, setRating] = useState(3);

<div>
  <Text text={`Rating: ${Math.round(rating)}/5`} />
  <Slider value={rating} onValueChange={setRating} min={1} max={5} step={1} />
</div>
```

### Custom Colors

```tsx
<Slider
  value={volume}
  onValueChange={setVolume}
  colors={SliderDefaults.sliderColors({
    foregroundColor: "red",
    backgroundColor: "lightgray",
  })}
/>
```

### Custom Height

```tsx
<Slider value={brightness} onValueChange={setBrightness} height={40} />
```

### Slider with Haptic Feedback

```tsx
const [value, setValue] = useState(0.5);

<Slider
  value={value}
  onValueChange={setValue}
  hapticEffect={SliderDefaults.SliderHapticEffect.Step}
/>
```

### RangeSlider for Price Filter

```tsx
const [priceRange, setPriceRange] = useState<[number, number]>([100, 500]);

<div>
  <Text text={`Price: $${Math.round(priceRange[0])} - $${Math.round(priceRange[1])}`} />
  <RangeSlider
    value={priceRange}
    onValueChange={setPriceRange}
    min={0}
    max={1000}
    step={10}
  />
</div>
```

### Complete Example with Value Change Callback

```tsx
const [value, setValue] = useState(50);
const [finalValue, setFinalValue] = useState(50);

<div>
  <Text text={`Current: ${value}`} />
  <Text text={`Final: ${finalValue}`} />
  <Slider
    value={value}
    onValueChange={setValue}
    onValueChangeFinished={() => setFinalValue(value)}
    min={0}
    max={100}
    step={1}
  />
</div>
```

### Slider with Custom Key Points

```tsx
const [value, setValue] = useState(50);

<div>
  <Text text={`Value: ${Math.round(value)}`} />
  <Slider
    value={value}
    onValueChange={setValue}
    min={0}
    max={100}
    showKeyPoints
    keyPoints={[0, 25, 50, 75, 100]}
    magnetThreshold={0.05}
    hapticEffect={SliderDefaults.SliderHapticEffect.Step}
  />
</div>
```

### RangeSlider with Key Points

```tsx
const [range, setRange] = useState<[number, number]>([20, 80]);

<div>
  <Text text={`Range: ${Math.round(range[0])} - ${Math.round(range[1])}`} />
  <RangeSlider
    value={range}
    onValueChange={setRange}
    min={0}
    max={100}
    showKeyPoints
    keyPoints={[0, 20, 40, 60, 80, 100]}
  />
</div>
```
