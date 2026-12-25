# GlassTopAppBar

`GlassTopAppBar` is a glass top bar with collapsing titles and action slots. Use [GlassIconButton](./GlassIconButton.md) for matching navigation and action buttons.

When `expandable` is enabled and `scrollBehavior` is provided, the background band follows the collapse progress. Otherwise, it fades in when content is scrolled and fades out at the top. `backgroundAlpha` scales the band opacity in both cases.

The default band follows the measured title, subtitle and `bottomContent` height. A smooth fade starts 12.dp inside the bottom edge and ends at `bandOverhang` below it. This keeps the lower subtitle area covered while providing a long fading tail without an opaque extension below the bar. The full fade fits inside the background layer even at partial opacity, so it does not suddenly appear when scrolling reaches full opacity. This does not increase foreground layout height. Custom brushes retain their existing stretched-band behavior.

With the default button size, the controls sit at least 12.dp from the window top and align with [GlassNavigationRail](./GlassNavigationRail.md). A custom `buttonSize` changes the space above the button within the bar.

> **Sample Preview:** [Upstream `GlassTopAppBar` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glasstopappbar) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Warning — Background Sampling:**
> On upstream Compose, record an opaque background without the glass surface itself. See [Glass Surfaces](https://compose-miuix-ui.github.io/miuix/guide/glass#background-sampling).

## Import

```tsx
import {
  MiuixScrollBehavior,
  GlassIconButton,
  GlassTopAppBar,
  GlassTopAppBarDefaults,
} from "miuix-web";
```

## Basic Usage

```tsx
const scrollBehavior = new MiuixScrollBehavior();

<Scaffold
  topBar={
    <GlassTopAppBar
      title="Library"
      isContentScrolled={true}
      scrollBehavior={scrollBehavior}
      navigationIcon={
        <GlassIconButton onClick={onBack}>
          <Icon symbol={MiuixIcons.Back} contentDescription="Back" />
        </GlassIconButton>
      }
    />
  }
>
  {(padding) => (
    <div style={{ paddingTop: padding.top }}>
      {Array.from({ length: 50 }).map((_, index) => (
        <Text key={index} className="p-4">Item {index}</Text>
      ))}
    </div>
  )}
</Scaffold>
```

Only the list is recorded into `backdrop` on upstream. The glass controls use the bar's backdrop and material automatically.

## Component States

### Content at the Top or Scrolled

- Use `listState.canScrollBackward` (or `scrollTop > 0` on Web) for `isContentScrolled`. The scrolled state controls the button material and the background band when the band is independent of collapse progress. The overload without `isContentScrolled` infers the state from `scrollBehavior` or treats content as scrolled when no behavior is provided.
- Elastic overscroll can also trigger the button material and the scroll-driven band. Bind `overScrollVertical(onOffsetChanged = ...)` before `.nestedScroll(...)` on upstream.

## Properties

### GlassTopAppBar Properties

These parameters are shared by both overloads:

| Property Name              | Type                  | Description                                                                                             | Default Value (Web)                        | Upstream Value                                                       | Required |
| -------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------ | -------------------------------------------------------------------- | -------- |
| title                      | `string`              | Compact title                                                                                           | `-`                                        | `-`                                                                  | Yes      |
| contentModifier            | -                     | Modifier applied only to the foreground bar                                                             | `-`                                        | `Modifier`                                                           | No       |
| expandable                 | `boolean`             | Allow the large title to expand; `false` keeps the bar compact                                          | `true`                                     | `true`                                                               | No       |
| backdrop                   | -                     | CSS `backdrop-filter` used automatically on Web                                                         | `-`                                        | `null`                                                               | No       |
| largeTitle                 | `string`              | Expanded title                                                                                          | `title`                                    | `title`                                                              | No       |
| subtitle                   | `string`              | Subtitle                                                                                                | `""`                                       | `""`                                                                 | No       |
| scrollBehavior             | `MiuixScrollBehavior` | Title collapse and shadow behavior                                                                      | `undefined`                                | `null`                                                               | No       |
| bandBrush                  | -                     | Background band gradient                                                                                | CSS progressive blur                       | `GlassTopAppBarDefaults.bandBrush(MiuixTheme.colorScheme.surface)`   | No       |
| bandOverhang               | `number`              | Band extension below the bar                                                                            | `GlassTopAppBarDefaults.BandOverhang` (`10`) | `GlassTopAppBarDefaults.BandOverhang`                              | No       |
| titleBlurRadius            | `number`              | Maximum blur radius during title collapse/expand transitions                                            | `GlassTopAppBarDefaults.TitleBlurRadius` (`8`) | `GlassTopAppBarDefaults.TitleBlurRadius`                         | No       |
| style                      | `CSSProperties`       | Inline styles (`GlassStyle` on upstream)                                                                | `undefined`                                | `GlassDefaults.Style`                                                | No       |
| alpha                      | `number`              | Additional button surface opacity multiplier                                                            | `1`                                        | `1f`                                                                 | No       |
| buttonSize                 | `number`              | Default diameter for nested glass buttons                                                               | `GlassTopAppBarDefaults.ButtonSize` (`44`) | `GlassTopAppBarDefaults.ButtonSize`                                  | No       |
| buttonShape                | `number`              | Default shape for nested glass buttons                                                                  | `buttonSize / 2`                           | `GlassShape(buttonSize / 2)`                                         | No       |
| fill                       | `string`              | Button fallback fill                                                                                    | `GlassTopAppBarDefaults.buttonFill()`      | `GlassTopAppBarDefaults.buttonFill()`                                | No       |
| stroke                     | `string \| null`      | Button stroke; `null` removes it                                                                        | `GlassTopAppBarDefaults.buttonStroke()`    | `GlassTopAppBarDefaults.buttonStroke()`                              | No       |
| buttonShadow               | `string \| null`      | Button shadow; `null` removes it                                                                        | `undefined`                                | `GlassShadows.Regular`                                               | No       |
| defaultWindowInsetsPadding | `boolean`             | Apply horizontal cutout and navigation bar insets and use the rail’s top insets. Top system-bar insets always apply | `true` | `true` | No |
| titleAlpha                 | `() => number`        | Draw-phase opacity multiplier for compact and large titles and subtitles                                | `() => 1`                                  | `{ 1f }`                                                             | No       |
| navigationIcon             | `ReactNode`           | Leading control slot                                                                                    | `undefined`                                | `{}`                                                                 | No       |
| actions                    | `ReactNode`           | Trailing action slot                                                                                    | `undefined`                                | `{}`                                                                 | No       |
| bottomContent              | `ReactNode`           | Content below the titles                                                                                | `undefined`                                | `{}`                                                                 | No       |
| isContentScrolled          | `boolean`             | Explicit button material floating state and background band visibility                                  | `undefined`                                | `-` (Required on explicit-overlap overload)                          | No       |
| className                  | `string`              | Additional CSS classes applied to the bar                                                               | `undefined`                                | `Modifier`                                                           | No       |

### GlassTopAppBarDefaults Object

#### Constants

| Constant Name         | Type     | Description                                       | Value (Web) | Upstream Value |
| --------------------- | -------- | ------------------------------------------------- | ----------- | -------------- |
| `HorizontalPadding`   | `number` | Leading and trailing control inset                | `12`        | `12.dp`        |
| `RampStart`           | `number` | Shadow ramp start offset                          | `0`         | `0.dp`         |
| `RampDistance`        | `number` | Scroll distance for the shadow ramp               | `32`        | `32.dp`        |
| `TitleBlurRadius`     | `number` | Title transition blur radius                      | `8`         | `8.dp`         |
| `ButtonSize`          | `number` | Button diameter                                   | `44`        | `44.dp`        |
| `PressedContentAlpha` | `number` | Content opacity while pressed                     | `0.6`       | `0.6f`         |
| `BandOverhang`        | `number` | Band extension below the bar                      | `10`        | `10.dp`        |

#### Methods

| Method Name              | Return Type | Description |
| ------------------------ | ----------- | ----------- |
| `collapseRamp(...)`      | `number`    | Shadow progress from the supplied position or behavior; returns `1` when neither is provided |
| `buttonFill()`           | `string`    | `var(--miuix-surface-container-high)` (`surfaceContainerHigh`) |
| `buttonMaterial()`       | -           | Theme-selected `GlassMaterials.puredThinGlass` |
| `buttonStroke()`         | `string`    | `GlassEdgeStrokes.SmallLight` in light mode; `SmallDark` in dark mode |
| `buttonPressedOverlay()` | `string`    | Black at 0.10 alpha in light mode; white at 0.14 alpha in dark mode |
| `bandBrush(color)`       | -           | Vertical page-color gradient, smoothly fading from translucent near the top to transparent at the bottom |

## Advanced Usage

### Adding Tabs

Place [GlassTabRow or GlassSegmentedTabRow](./GlassTabRow.md) in `bottomContent`. They inherit the backdrop and blur; set `surfaceAlpha` from page scroll state.

With `progressiveBlur = true`, non-empty `bottomContent` is included automatically in the progressive band's coverage. The band follows the measured slot height and title collapse without changing layout height. With no bottom content, it keeps the compact-toolbar coverage. Tabs in `bottomContent` use the bar's backdrop context while retaining their own glass material and styling.

### Transforming the Foreground

Use `contentModifier` on upstream to transform foreground content without moving the background band, and `titleAlpha` to fade titles independently of controls:

```tsx
<GlassTopAppBar
  title="Library"
  isContentScrolled={true}
  scrollBehavior={scrollBehavior}
  titleAlpha={() => titleOpacity}
/>
```

The band's overhang, button shadows and title blur do not increase layout height. Avoid clipping them in parent containers.
