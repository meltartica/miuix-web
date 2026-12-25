# GlassSearchOverlay

`GlassSearchOverlay` is a full-screen glass search overlay with a progressive blur header band, glassmorphic search input capsule, animated cancel button, and scrollable result area.

> **Sample Preview:** [Upstream `GlassSearchOverlay` Live Demo](https://compose-miuix-ui.github.io/miuix/components/glass/glasssearchoverlay) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import {
  GlassSearchOverlay,
  GlassSearchOverlayDefaults,
} from "miuix-web";
```

## Basic Usage

Pair `GlassSearchOverlay` with your page's top bar so the search overlay opens smoothly when entering search mode.

```tsx
const [searchExpanded, setSearchExpanded] = useState(false);
const [query, setQuery] = useState("");

<div className="relative h-full">
  <Scaffold
    topBar={
      <GlassTopAppBar
        title="Search"
        actions={
          <GlassIconButton onClick={() => setSearchExpanded(true)}>
            <Icon symbol={MiuixIcons.Search} contentDescription="Search" />
          </GlassIconButton>
        }
      />
    }
  >
    {/* Page content */}
  </Scaffold>

  <GlassSearchOverlay
    expanded={searchExpanded}
    onDismissRequest={() => setSearchExpanded(false)}
    label="Search items"
    query={query}
    onQueryChange={setQuery}
  >
    {/* Filtered results */}
  </GlassSearchOverlay>
</div>
```

## Setting the Query

Hoist `query` state to put text into the search input, for example when the user taps a recent search:

```tsx
const [query, setQuery] = useState("");

<GlassSearchOverlay
  expanded={searchExpanded}
  onDismissRequest={() => setSearchExpanded(false)}
  query={query}
  onQueryChange={setQuery}
>
  {query.length === 0 ? (
    recentSearches.map((recent) => (
      <BasicComponent
        key={recent}
        title={recent}
        onClick={() => setQuery(recent)}
      />
    ))
  ) : (
    /* Filtered results */
  )}
</GlassSearchOverlay>
```

## API Reference

### GlassSearchOverlay

| Property                  | Type                      | Default Value (Web)                        | Upstream Value                                        | Description |
| ------------------------- | ------------------------- | ------------------------------------------ | ----------------------------------------------------- | ----------- |
| `expanded`                | `boolean`                 | `true`                                     | `-` (Required)                                        | Whether the search overlay is expanded |
| `onDismissRequest`        | `() => void`              | `undefined` (or `onCancel`)                | `-` (Required)                                        | Callback invoked when the user cancels or presses Back/Escape |
| `scrollMaterialThreshold` | -                         | `-`                                        | `Dp.Unspecified`                                      | Pass the initial gap from the input to the first result. The input and cancel button fade between a solid fill and glass over 450 ms as results cross that gap |
| `label` / `placeholder`   | `string`                  | `"Search"`                                 | `"Search"`                                            | Placeholder text shown when the query is empty |
| `scrollOffset`            | -                         | `-`                                        | `{ 0f }`                                              | Result-list scroll offset in pixels, or `0` when the list is empty |
| `topInsets` / `searchTopPadding` | -                  | `-`                                        | `WindowInsets.statusBars` / `{ 0.dp }`                | Top safe-area insets and additional top offset |
| `blurEnabled`             | `boolean`                 | `true`                                     | `true`                                                | Whether blur and glass effects are enabled |
| `style`                   | `CSSProperties`           | `undefined`                                | `GlassDefaults.Style`                                 | Inline styles / glass appearance style |
| `material` / `stroke` / `shadow` | -                  | `.miuix-glass` CSS                         | `GlassSearchOverlayDefaults.*`                        | Glass material, edge stroke, and drop shadow |
| `searchIcon` / `closeIcon` | -                        | Built-in `Search` / `"Cancel"` button      | `MiuixIcons.Symbol.Search` / `Close1`                 | Leading search icon and cancel action |
| `query` / `onQueryChange` | `string` / `(q: string) => void` | Controlled or internal state        | `rememberTextFieldState()`                            | Query text and change handler |
| `children`                | `ReactNode`               | `undefined`                                | `{}`                                                  | Search result content |

### GlassSearchOverlayDefaults

| Property / Function        | Type     | Value (Web)                               | Upstream Value |
| -------------------------- | -------- | ----------------------------------------- | -------------- |
| `BarHeight`                | `number` | `44` (`44px`)                             | `44.dp`        |
| `HorizontalPadding`        | `number` | `12` (`GlassTopAppBarDefaults.HorizontalPadding`) | `GlassTopAppBarDefaults.HorizontalPadding` |
| `VerticalPadding`          | `number` | `4` (`4px`)                               | `4.dp`         |
| `ProgressiveBlurOverhang`  | `number` | `24` (`24px`)                             | `24.dp`        |
| `material()`               | -        | `.miuix-glass` CSS                        | `GlassNavigationRailDefaults.material()` |
| `stroke()`                 | -        | `.miuix-glass` border                     | `GlassNavigationRailDefaults.stroke()` |
| `shadow()`                 | -        | `.miuix-glass` shadow                     | `GlassShadows.Float` |
