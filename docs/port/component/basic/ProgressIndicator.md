# ProgressIndicator

`ProgressIndicator` is a progress indication component in Miuix used to display the progress status of operations. It provides three styles: linear progress bar, circular progress indicator, and infinite spinning indicator, suitable for different loading and progress display scenarios.

> **Sample Preview:** [Upstream `ProgressIndicator` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/progressindicator) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import {
  LinearProgressIndicator,
  CircularProgressIndicator,
  InfiniteProgressIndicator,
  ProgressIndicatorDefaults,
} from "miuix-web";
```

## Basic Usage

### Linear Progress Bar

Linear progress bar can be used to show operation progress:

```tsx
// Linear progress bar with determinate progress
const [progress, setProgress] = useState(0.6);

<LinearProgressIndicator progress={progress} />
```

```tsx
// Linear progress bar with indeterminate progress
<LinearProgressIndicator />
```

### Circular Progress Indicator

Circular progress indicator is suitable for space-saving scenarios:

```tsx
// Circular progress indicator with determinate progress
const [progress, setProgress] = useState(0.75);

<CircularProgressIndicator progress={progress} />
```

```tsx
// Circular progress indicator with indeterminate progress
<CircularProgressIndicator />
```

### Infinite Progress Indicator

Infinite progress indicator is suitable for scenarios where operation duration is uncertain:

```tsx
<InfiniteProgressIndicator />
```

## Component States

All progress indicator components support both determinate and indeterminate progress states:

### Determinate Progress State

When a specific progress value (number between `0.0`–`1.0`) is provided, the progress indicator shows exact progress:

```tsx
const [progress, setProgress] = useState(0.6);

<LinearProgressIndicator progress={progress} />
<CircularProgressIndicator progress={progress} />
```

### Indeterminate Progress State

When the `progress` value is `null` or omitted, the progress indicator shows an animation indicating an ongoing operation with unknown progress:

```tsx
<LinearProgressIndicator progress={null} />
<CircularProgressIndicator progress={null} />
```

## Properties

### LinearProgressIndicator Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the progress bar | `undefined` | `Modifier` | No |
| `progress` | `number \| null` | Current progress value, `null` for indeterminate | `null` | `null` | No |
| `colors` | `ProgressIndicatorColors` | Color configuration for the progress bar | `ProgressIndicatorDefaults.progressIndicatorColors()` | `ProgressIndicatorDefaults.progressIndicatorColors()` | No |
| `height` | `number` | Height of the progress bar | `ProgressIndicatorDefaults.DefaultLinearProgressIndicatorHeight` (`6`) | `DefaultLinearProgressIndicatorHeight` | No |

### CircularProgressIndicator Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the progress indicator | `undefined` | `Modifier` | No |
| `progress` | `number \| null` | Current progress value, `null` for indeterminate | `null` | `null` | No |
| `colors` | `ProgressIndicatorColors` | Color configuration for the progress indicator | `ProgressIndicatorDefaults.progressIndicatorColors()` | `ProgressIndicatorDefaults.progressIndicatorColors()` | No |
| `strokeWidth` | `number` | Stroke width of the circular track | `ProgressIndicatorDefaults.DefaultCircularProgressIndicatorStrokeWidth` (`4`) | `DefaultCircularProgressIndicatorStrokeWidth` | No |
| `size` | `number` | Size of the circular indicator | `ProgressIndicatorDefaults.DefaultCircularProgressIndicatorSize` (`30`) | `DefaultCircularProgressIndicatorSize` | No |

### InfiniteProgressIndicator Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the indicator | `undefined` | `Modifier` | No |
| `color` | `string` | Color of the progress indicator | `"#8e8e93"` | `Color.Gray` | No |
| `size` | `number` | Size of the indicator | `ProgressIndicatorDefaults.DefaultInfiniteProgressIndicatorSize` (`20`) | `DefaultInfiniteProgressIndicatorSize` | No |
| `strokeWidth` | `number` | Stroke width of the circular track | `ProgressIndicatorDefaults.DefaultInfiniteProgressIndicatorStrokeWidth` (`2`) | `DefaultInfiniteProgressIndicatorStrokeWidth` | No |
| `orbitingDotSize` | `number` | Size of the orbiting dot | `ProgressIndicatorDefaults.DefaultInfiniteProgressIndicatorOrbitingDotSize` (`2`) | `DefaultInfiniteProgressIndicatorOrbitingDotSize` | No |

### ProgressIndicatorDefaults Object

The `ProgressIndicatorDefaults` object provides default values and color configurations for progress indicator components.

#### Constants

| Constant Name | Type | Value (Web) | Upstream Value | Description |
| :--- | :--- | :---: | :---: | :--- |
| `DefaultLinearProgressIndicatorHeight` | `number` | `6` | `6.dp` | Default height of linear progress bar |
| `DefaultCircularProgressIndicatorStrokeWidth` | `number` | `4` | `4.dp` | Default stroke width of circular indicator |
| `DefaultCircularProgressIndicatorSize` | `number` | `30` | `30.dp` | Default size of circular indicator |
| `DefaultInfiniteProgressIndicatorStrokeWidth` | `number` | `2` | `2.dp` | Default stroke width of infinite indicator |
| `DefaultInfiniteProgressIndicatorOrbitingDotSize` | `number` | `2` | `2.dp` | Default orbiting dot size of infinite indicator |
| `DefaultInfiniteProgressIndicatorSize` | `number` | `20` | `20.dp` | Default size of infinite indicator |

#### Methods

| Method Name | Type | Description |
| :--- | :--- | :--- |
| `progressIndicatorColors()` | `ProgressIndicatorColors` | Creates default color configuration for indicators |

### ProgressIndicatorColors Class

| Property Name | Type | Description | Default Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `foregroundColor` | `string` | Foreground color of the progress indicator | `"var(--miuix-primary)"` | `MiuixTheme.colorScheme.primary` |
| `disabledForegroundColor` | `string` | Foreground color when indicator is disabled | `"var(--miuix-disabled-primary)"` | `MiuixTheme.colorScheme.disabledPrimary` |
| `backgroundColor` | `string` | Background color of the progress indicator | `"var(--miuix-slider-bg)"` | `tertiaryContainerVariant` |

## Advanced Usage

### Custom Colored Linear Progress Bar

```tsx
<LinearProgressIndicator
  progress={0.4}
  colors={ProgressIndicatorDefaults.progressIndicatorColors({
    foregroundColor: "red",
    backgroundColor: "lightgray",
  })}
/>
```

### Resized Circular Progress Indicator

```tsx
<CircularProgressIndicator progress={0.75} size={50} strokeWidth={6} />
```

### Loading State with Button

```tsx
const [isLoading, setIsLoading] = useState(false);

<Button
  disabled={isLoading}
  onClick={() => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  }}
>
  {isLoading ? <CircularProgressIndicator size={20} strokeWidth={4} /> : null}
  <span>Submit</span>
</Button>
```

### Custom Infinite Progress Indicator

```tsx
<InfiniteProgressIndicator
  color="var(--miuix-primary)"
  size={40}
  strokeWidth={3}
  orbitingDotSize={4}
/>
```

### Loading State with Card

```tsx
const [isLoading, setIsLoading] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => setIsLoading(false), 3000);
  return () => clearTimeout(timer);
}, []);

<Card className="w-full h-[200px] p-4">
  <div className="w-full h-full flex items-center justify-center">
    {isLoading ? (
      <div className="flex flex-col items-center gap-4">
        <CircularProgressIndicator />
        <Text text="Loading..." />
      </div>
    ) : (
      <Text text="Content Loaded" />
    )}
  </div>
</Card>
```
