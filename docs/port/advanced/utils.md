# Utility Functions

Miuix provides a series of utility functions to help you develop applications more efficiently. Below is a detailed introduction and usage examples of the main utility functions.

> **Upstream Documentation:** [Utility Functions](https://compose-miuix-ui.github.io/miuix/guide/utils) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Popup Utilities (`MiuixPopupUtils`)

`MiuixPopupUtils` is a utility class on upstream Compose for displaying dialog layout and popup layout. This class is already integrated into the `Scaffold` component and can be used directly.

Each `Scaffold` automatically manages its own isolated popup state, so multiple nested or side-by-side `Scaffold`s work correctly without any extra configuration.

### DialogLayout

Normally, you don't need to use it actively. See the [OverlayDialog](../component/basic/OverlayDialog.md) or [OverlayBottomSheet](../component/basic/OverlayBottomSheet.md) documentation for details.

### PopupLayout

Normally, you don't need to use it actively. See the [OverlayListPopup](../component/basic/OverlayListPopup.md) documentation for details.

## Overscroll Effects

Miuix provides easy-to-use overscroll effect utilities for smoother and more natural scrolling experiences.

On upstream Compose, the overscroll effect engages only during press or pan gestures (touch drag; trackpad pan on Android). Mouse wheel and keyboard scrolling pass through unchanged. On Web (`miuix-web`), `Scaffold` automatically attaches spring-based overscroll bounce on its scroll container.

### Touch Scrolling on Web

When Compose should own touch scrolling and overscroll, set `touch-action: none` on the HTML container passed to `ComposeViewport`:

```css
#composeApp {
  touch-action: none;
}
```

Use your actual viewport container ID. Apply this rule before the first gesture; changing `touch-action` after a touch begins does not affect that gesture.

### Vertical Overscroll

Keep the app bar connection after the overscroll modifier: `contentOffset` records actual list scrolling, while `overscrollOffset` tracks damped displacement through dragging and spring rebound. Glass app bars read `overscrollOffset` alongside `isContentScrolled` to activate progressive blur and button materials during elastic rebound. Do not accumulate overscroll consumption into `contentOffset`: spring rebound does not generate inverse scroll events. When the list already owns the app bar connection, do not also pass the same behavior to an enclosing `PullToRefresh`.

### Via OverscrollFactory (Theme-Level Integration)

`MiuixOverscrollFactory` implements the Compose `OverscrollFactory` interface and provides the same spring-based overscroll physics as `overScrollVertical()`, integrated at the theme level in `MiuixTheme`.

**Comparison with `overScrollVertical()`:**

| Feature                                           | `overScrollVertical()`   | `MiuixOverscrollFactory`  |
| :------------------------------------------------ | :----------------------: | :-----------------------: |
| How it's applied                                  | `Modifier` per component | Theme-level, automatic    |
| Spring physics                                    | Identical                | Identical                 |
| Platforms enabled by default                      | All platforms            | All platforms (via theme) |
| Triggers when content does not overflow container | ✅                       | ❌                        |
| Requires a modifier on each component             | ✅                       | ❌                        |

> **Limitation:** `MiuixOverscrollFactory` works by receiving the delta that the scrollable component could not consume after reaching its scroll boundary. If the content does not overflow the container, the overscroll effect will **not** trigger; use `overScrollVertical()` instead.

## Scroll End Haptic Feedback (`Modifier.scrollEndHaptic()`)

Miuix provides a `scrollEndHaptic` modifier on upstream Compose to trigger haptic feedback (`HapticFeedbackType.TextHandleMove` by default) when a scrollable container is flung to its start or end boundaries.

## Press Feedback Effects (`Modifier.pressable()` / `.miuix-sink`)

Miuix provides visual feedback effects to enhance user interaction experience, improving operability through tactile-like responses.

### Sink Effect

The `SinkFeedback` indication applies a "sink" visual when the component is pressed, which is achieved by smoothly scaling the component. On Web, apply the `.miuix-sink` CSS class.

### Tilt Effect

The `TiltFeedback` indication applies a "tilt" effect based on the position of the user pressing the component. The tilt direction is determined by the touch offset, so that one corner "sinks" while the other corner remains "still".

### Press Feedback Type (`PressFeedbackType`)

| Type   | Description                                                                           |
| ------ | ------------------------------------------------------------------------------------- |
| `None` | No visual feedback                                                                    |
| `Sink` | Applies a sink effect, where the component scales down slightly when pressed          |
| `Tilt` | Applies a tilt effect, where the component tilts slightly based on the touch position |

## Pager Gesture Conflict Resolution (`Modifier.pagerGestureOverride()`)

Use `pagerGestureOverride` on upstream Compose for horizontal paging during a child list's fling or Miuix overscroll rebound; vertical swipes stay with the list.

> **Warning — Cross-Axis configuration:**
> Set `userScrollEnabled = false` and pass the same `flingBehavior` to the modifier and pager. Cross-Axis handles touch separately while preserving the pager's wheel, Shift+wheel, trackpad, and snap behavior. Use `PagerGestureNestedScrollConnection` so vertical child scrolling remains available while a page is settling.

### Pager Interception Modes (`PagerInterceptionMode`)

| Mode                  | Behavior                                                 |
| :-------------------- | :------------------------------------------------------- |
| `CrossAxis` (default) | Switch pages while a list is scrolling or bouncing back. |
| `Native`              | Use Compose's native pager gestures.                     |

### Spring Page Navigation (`springAnimateToPage()`)

Use `springAnimateToPage` to animate to a page when a tab or navigation item is clicked.

## Display Cutout Fix (`ProvideDisplayCutoutFix`)

`ProvideDisplayCutoutFix` resolves display cutout dispatching bugs on certain OEM Android devices (e.g. tablets in landscape orientation and foldable devices) by supplementing missing cutout data from `WindowManager.currentWindowMetrics`.

It is integrated automatically in `MiuixTheme`. For details, see the [Theme System](./theme.md#display-cutout-adaptation-providedisplaycutoutfix) guide.
