# PullToRefresh

`PullToRefresh` is a pull-to-refresh component in Miuix that provides refresh functionality for lists and other scrollable content. It features an animated interactive refresh indicator suitable for various scenarios where data refresh is needed.

> **Warning:** This component is only available in touch-enabled environments (or pointer drag on Web).

For a demo, see the DropDowns page of the [Miuix Example](https://compose-miuix-ui.github.io/miuix-wasmJs/) · Local preview: `npm run demo:preview` (`http://localhost:4173/`).

## Import

```tsx
import {
  PullToRefresh,
  PullToRefreshDefaults,
  rememberPullToRefreshState,
  usePullToRefreshState,
} from "miuix-web";
```

## Basic Usage

PullToRefresh can wrap any scrollable content:

```tsx
const [isRefreshing, setIsRefreshing] = useState(false);
const pullToRefreshState = rememberPullToRefreshState();
const [items, setItems] = useState(1);

useEffect(() => {
  if (!isRefreshing) return;
  const timer = window.setTimeout(() => {
    setItems((prev) => prev + 6);
    setIsRefreshing(false);
  }, 500);
  return () => window.clearTimeout(timer);
}, [isRefreshing]);

<Surface>
  <PullToRefresh
    isRefreshing={isRefreshing}
    onRefresh={() => setIsRefreshing(true)}
    pullToRefreshState={pullToRefreshState}
  >
    <div className="flex flex-col">
      {Array.from({ length: items }).map((_, index) => (
        <ArrowPreference
          key={index}
          title={`Item ${index}`}
          className="px-4"
          onClick={() => { /* Click event */ }}
        />
      ))}
    </div>
  </PullToRefresh>
</Surface>
```

> **Tip — Contract for `isRefreshing`:**
> `isRefreshing` is the source of truth and is synchronized in both directions: raising it to `true` while the indicator is idle shows the indicator programmatically (see below), and lowering it to `false` ends the refresh. Set it to `true` promptly in `onRefresh` — synchronously (as above), or in an async task started immediately. If it is still (or already again) `false` when the indicator settles into the refreshing state, the refresh is treated as finished and the completion animation runs immediately; a `true` that arrives later shows the indicator again.

## Component States

PullToRefresh has the following states:

1. `Idle`: Initial state, no interaction
2. `Pulling`: User is pulling but hasn't reached the refresh threshold
3. `ThresholdReached`: Pull threshold reached, release to refresh
4. `Refreshing`: Currently refreshing
5. `RefreshComplete`: Refresh completed, returning to initial state

## Properties

### PullToRefresh Properties

| Property Name           | Type                      | Description                                    | Default Value (Web)                       | Upstream Value                         | Required |
| ----------------------- | ------------------------- | ---------------------------------------------- | ----------------------------------------- | -------------------------------------- | -------- |
| isRefreshing            | `boolean`                 | Refresh state                                  | None                                      | None                                   | Yes      |
| onRefresh               | `() => void`              | Refresh callback function                      | None                                      | None                                   | Yes      |
| pullToRefreshState      | `PullToRefreshState`      | PullToRefresh state                            | `rememberPullToRefreshState()`            | `rememberPullToRefreshState()`         | No       |
| contentPadding          | `string`                  | Content padding                                | `undefined` (`"0px"`)                     | `PaddingValues(0.dp)`                  | No       |
| topAppBarScrollBehavior | `MiuixScrollBehavior`     | Top app bar scroll behavior                    | `-` (handled by `Scaffold` on Web)        | `null`                                 | No       |
| color                   | `string`                  | Indicator color                                | `PullToRefreshDefaults.color` (`"gray"`)  | `PullToRefreshDefaults.color`          | No       |
| circleSize              | `number`                  | Indicator circle size                          | `PullToRefreshDefaults.circleSize` (`20`) | `PullToRefreshDefaults.circleSize` (`20.dp`) | No |
| refreshTexts            | `RefreshTextsInput`       | Text list for different states (`string[]` or object) | `PullToRefreshDefaults.refreshTexts` | `PullToRefreshDefaults.refreshTexts`   | No       |
| refreshTextStyle        | `CSSProperties`           | Refresh text style                             | `PullToRefreshDefaults.refreshTextStyle`  | `PullToRefreshDefaults.refreshTextStyle` | No     |
| onPullProgress          | `(progress: number) => void` | Real-time full-range drag progress (0-1) callback | `undefined`                       | `null`                                 | No       |
| threshold               | `number`                  | Convenience pull threshold in px               | `undefined` (derived from `refreshThreshold`) | `-` (web convenience)              | No       |
| className               | `string`                  | Container CSS classes                          | `undefined`                               | `Modifier`                             | No       |
| style                   | `CSSProperties`           | Container inline styles                        | `undefined`                               | `Modifier`                             | No       |
| children                | `ReactNode`               | Scrollable content                             | None                                      | None                                   | Yes      |

### PullToRefreshState Class

PullToRefreshState manages the UI state of the refresh indicator and can be created using `rememberPullToRefreshState()`. It should only be used for UI state, while refresh logic should be controlled by `isRefreshing` and `onRefresh`.

`rememberPullToRefreshState()` accepts an optional `refreshThreshold` parameter to customize the pull progress percentage required to trigger refresh:

| Parameter        | Type     | Description                                                                                 | Default Value (Web) | Upstream Value |
| ---------------- | -------- | ------------------------------------------------------------------------------------------- | ------------------- | -------------- |
| refreshThreshold | `number` | Pull progress threshold (0.0~1.0). 0.25 means 25% of full drag range. 0.0 triggers on any pull; 1.0 requires maximum stretch. | `0.25` | `0.25` |

| Property Name    | Type           | Description                                                     |
| ---------------- | -------------- | --------------------------------------------------------------- |
| refreshState     | `RefreshState` | Current refresh state                                           |
| pullProgress     | `number`       | Pull progress (0-1) relative to the effective trigger threshold |
| fullDragProgress | `number`       | Full-range drag progress (0-1) across the entire visual range   |
| visualProgress   | `number`       | Visual scaling progress (0-1) of the indicator circle           |

### PullToRefreshDefaults Object

PullToRefreshDefaults provides default values for the component.

| Property Name    | Type            | Description             | Value (Web)                                                                                | Upstream Value                                                                             |
| ---------------- | --------------- | ----------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `color`          | `string`        | Default indicator color | `"gray"`                                                                                   | `Color.Gray`                                                                               |
| `circleSize`     | `number`        | Default indicator size  | `20` (`20px`)                                                                              | `20.dp`                                                                                    |
| `refreshTexts`   | `string[]`      | Default text list       | `["Pull down to refresh", "Release to refresh", "Refreshing...", "Refreshed successfully"]` | `["Pull down to refresh", "Release to refresh", "Refreshing...", "Refreshed successfully"]` |
| `refreshTextStyle` | `CSSProperties` | Default text style    | `{ fontSize: 14, fontWeight: 700, color: "gray" }`                                         | `TextStyle(fontSize = 14.sp, fontWeight = Bold, color = color)`                             |

## Advanced Usage

### Programmatic Refresh

Setting `isRefreshing` to `true` while the indicator is idle shows the indicator without a gesture — for example, to refresh on entry:

```tsx
useEffect(() => {
  setIsRefreshing(true); // The indicator expands and spins until set back to false
}, []);
```

Note that while the indicator is shown, nested scrolling of the content is consumed, consistent with a gesture-triggered refresh.

### Custom Indicator Color

```tsx
<PullToRefresh
  color="blue"
  isRefreshing={isRefreshing}
  onRefresh={() => setIsRefreshing(true)}
>
  {/* Content */}
</PullToRefresh>
```

### Custom Refresh Texts

```tsx
<PullToRefresh
  refreshTexts={[
    "Pull to refresh",
    "Release to refresh",
    "Refreshing",
    "Refresh successful",
  ]}
  isRefreshing={isRefreshing}
  onRefresh={() => setIsRefreshing(true)}
>
  {/* Content */}
</PullToRefresh>
```

### Custom Refresh Threshold

```tsx
const pullToRefreshState = rememberPullToRefreshState(
  0.5 // 50% of full drag range
);

<PullToRefresh
  isRefreshing={isRefreshing}
  onRefresh={() => setIsRefreshing(true)}
  pullToRefreshState={pullToRefreshState}
>
  {/* Content */}
</PullToRefresh>
```

### Real-time Pull Progress Callback

```tsx
<PullToRefresh
  isRefreshing={isRefreshing}
  onRefresh={() => setIsRefreshing(true)}
  pullToRefreshState={pullToRefreshState}
  onPullProgress={(progress) => {
    // React to full-range drag progress in real time (0.0 to 1.0)
  }}
>
  {/* Content */}
</PullToRefresh>
```
