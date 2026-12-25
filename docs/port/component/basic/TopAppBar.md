# TopAppBar

`TopAppBar` is a top application bar component in Miuix, used to provide navigation, title, and action buttons at the top of the interface. It supports both large title and regular modes, as well as dynamic effects during scrolling.

This component is typically used in conjunction with the `Scaffold` component to maintain consistent layout and behavior across different pages in the application.

> **Sample Preview:** [Upstream `TopAppBar` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/topappbar) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import {
  TopAppBar,
  SmallTopAppBar,
  TopAppBarDefaults,
  MiuixScrollBehavior,
  rememberTopAppBarState,
} from "miuix-web";
```

## Basic Usage

### Small TopAppBar

```tsx
<Scaffold
  topBar={
    <SmallTopAppBar
      title="Title"
      navigationIcon={
        <IconButton onClick={() => {}}>
          <SymbolIcon symbol={MiuixIcons.Back} />
        </IconButton>
      }
      actions={
        <IconButton onClick={() => {}}>
          <SymbolIcon symbol={MiuixIcons.More} />
        </IconButton>
      }
    />
  }
/>
```

### Large TopAppBar

```tsx
<Scaffold
  topBar={
    <TopAppBar
      title="Title"
      largeTitle="Large Title"
      navigationIcon={
        <IconButton onClick={() => {}}>
          <SymbolIcon symbol={MiuixIcons.Back} />
        </IconButton>
      }
      actions={
        <IconButton onClick={() => {}}>
          <SymbolIcon symbol={MiuixIcons.More} />
        </IconButton>
      }
    />
  }
/>
```

## Large TopAppBar Scroll Behavior (Using Scaffold)

`TopAppBar` supports changing its display state when content scrolls:

```tsx
const scrollBehavior = MiuixScrollBehavior();

<Scaffold
  topBar={
    <TopAppBar
      title="Title"
      largeTitle="Large Title"
      scrollBehavior={scrollBehavior}
    />
  }
>
  {/* Scrollable list content */}
</Scaffold>
```

## Custom Styles

### Custom Colors

```tsx
<TopAppBar
  title="Title"
  color="var(--miuix-primary)"
  titleColor="var(--miuix-on-primary)"
  largeTitleColor="var(--miuix-on-primary)"
/>
```

### Custom Content Padding

```tsx
<TopAppBar title="Title" titlePadding={32} />
```

### Custom Icon Padding

```tsx
<TopAppBar
  title="Title"
  navigationIconPadding={12}
  actionIconPadding={12}
/>
```

## Properties

### TopAppBar Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `title` | `string` | Top bar title | `-` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the top bar | `undefined` | `Modifier` | No |
| `expandable` | `boolean` | Allow the large title to expand; `false` keeps the bar compact | `true` | `true` | No |
| `color` | `string` | Top bar background color | `"var(--miuix-surface)"` | `MiuixTheme.colorScheme.surface` | No |
| `titleColor` | `string` | Color of the collapsed small title text | `"var(--miuix-on-surface)"` | `MiuixTheme.colorScheme.onSurface` | No |
| `largeTitle` | `string` | Large title text | `title` | `title` | No |
| `largeTitleColor` | `string` | Color of the expanded large title text | `"var(--miuix-on-surface)"` | `MiuixTheme.colorScheme.onSurface` | No |
| `subtitle` (`subTitle` alias) | `string` | Subtitle text displayed below the title bar | `""` | `""` | No |
| `subtitleColor` | `string` | Color of the subtitle text | `"var(--miuix-on-surface-variant-summary)"` | `MiuixTheme.colorScheme.onSurfaceVariantSummary` | No |
| `navigationIcon` | `React.ReactNode` | Navigation icon area | `undefined` | `{}` | No |
| `actions` | `React.ReactNode` | Action buttons area | `undefined` | `{}` | No |
| `scrollBehavior` | `TopAppBarScrollBehavior` | Controls top bar scroll behavior | `undefined` | `null` | No |
| `defaultWindowInsetsPadding` | `boolean` | Whether to apply default window insets padding | `true` | `true` | No |
| `titlePadding` | `number` | Horizontal content padding | `TopAppBarDefaults.TitlePadding` (`26`) | `TopAppBarDefaults.TitlePadding` | No |
| `navigationIconPadding` | `number` | Start padding of the navigation icon | `TopAppBarDefaults.NavigationIconPadding` (`16`) | `TopAppBarDefaults.NavigationIconPadding` | No |
| `actionIconPadding` | `number` | End padding of the action icons | `TopAppBarDefaults.ActionIconPadding` (`16`) | `TopAppBarDefaults.ActionIconPadding` | No |
| `bottomContent` | `React.ReactNode` | Content displayed below the title bar area | `undefined` | `{}` | No |

### SmallTopAppBar Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `title` | `string` | Top bar title | `-` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the top bar | `undefined` | `Modifier` | No |
| `color` | `string` | Top bar background color | `"var(--miuix-surface)"` | `MiuixTheme.colorScheme.surface` | No |
| `titleColor` | `string` | Color of the title text | `"var(--miuix-on-surface)"` | `MiuixTheme.colorScheme.onSurface` | No |
| `subtitle` (`subTitle` alias) | `string` | Subtitle text displayed below the title bar | `""` | `""` | No |
| `subtitleColor` | `string` | Color of the subtitle text | `"var(--miuix-on-surface-variant-summary)"` | `MiuixTheme.colorScheme.onSurfaceVariantSummary` | No |
| `navigationIcon` | `React.ReactNode` | Navigation icon area | `undefined` | `{}` | No |
| `actions` | `React.ReactNode` | Action buttons area | `undefined` | `{}` | No |
| `scrollBehavior` | `TopAppBarScrollBehavior` | Controls top bar scroll behavior | `undefined` | `null` | No |
| `defaultWindowInsetsPadding` | `boolean` | Whether to apply default window insets padding | `true` | `true` | No |
| `titlePadding` | `number` | Horizontal content padding | `TopAppBarDefaults.TitlePadding` (`26`) | `TopAppBarDefaults.TitlePadding` | No |
| `navigationIconPadding` | `number` | Start padding of the navigation icon | `TopAppBarDefaults.NavigationIconPadding` (`16`) | `TopAppBarDefaults.NavigationIconPadding` | No |
| `actionIconPadding` | `number` | End padding of the action icons | `TopAppBarDefaults.ActionIconPadding` (`16`) | `TopAppBarDefaults.ActionIconPadding` | No |
| `bottomContent` | `React.ReactNode` | Content displayed below the title bar area | `undefined` | `{}` | No |

### TopAppBarDefaults Object

The `TopAppBarDefaults` object provides default values for `TopAppBar` and `SmallTopAppBar` components.

#### Constants

| Constant Name | Type | Description | Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `TitlePadding` | `number` | Horizontal padding of the title and large title | `26` | `26.dp` |
| `TitleControlSpacing` | `number` | Spacing between title and side controls | `12` | `12.dp` |
| `NavigationIconPadding` | `number` | Start padding of the navigation icon | `16` | `16.dp` |
| `ActionIconPadding` | `number` | End padding of the action icons | `16` | `16.dp` |
| `CollapsedHeight` | `number` | Collapsed height of the `TopAppBar` | `52` | `52.dp` |
| `SmallTopAppBarCenterHeight` | `number` | Vertical center height for `SmallTopAppBar` layout | `50` | `50.dp` |
| `LargeTitleBottomPadding` | `number` | Bottom padding below the large title when no subtitle is present | `4` | `4.dp` |
| `SubtitleBottomPadding` | `number` | Bottom padding below the subtitle (both large and small) | `8` | `8.dp` |

### ScrollBehavior

`MiuixScrollBehavior` is a configuration object used to control the scroll behavior of the top bar.

#### rememberTopAppBarState

Used to create and remember `TopAppBarState`:

`contentOffset` stores actual content scrolling. For elastic visual effects, update the transient `overscrollOffset` from the overscroll modifier's `onOffsetChanged` callback; `visualContentOffset` is their sum. The transient displacement is not saved/restored and does not change title collapse. Glass top bars use it to follow both dragging and spring rebound.

```tsx
const scrollBehavior = MiuixScrollBehavior({
  state: rememberTopAppBarState(),
  canScroll: () => true,
});
```

| Parameter Name | Type | Default Value (Web) | Upstream Value | Description |
| :--- | :--- | :--- | :--- | :--- |
| `state` | `TopAppBarScrollState` | `rememberTopAppBarState()` | `rememberTopAppBarState()` | State object controlling scroll state (`heightOffsetLimit`, `heightOffset`, `contentOffset`, `overscrollOffset`, `visualContentOffset`, `collapsedFraction`, `overlappedFraction`) |
| `canScroll` | `() => boolean` | `() => true` | `{ true }` | Callback to control whether scrolling is allowed |
| `isPinned` | `boolean` | `false` | `false` | Pins bar in compact state |
| `snapAnimationSpec` | — | CSS / smooth scroll (`180ms` settle) | `spring(stiffness = 2500f)` | Defines snap animation after scrolling |
| `flingAnimationSpec` | — | Browser native scroll decay | `rememberSplineBasedDecay()` | Defines decay animation for fling |

## Advanced Usage

### Handling Window Insets

```tsx
<TopAppBar
  title="Title"
  largeTitle="Large Title"
  defaultWindowInsetsPadding={false}
/>
```

### Custom Scroll Behavior

```tsx
const [isScrollingEnabled, setIsScrollingEnabled] = useState(true);
const scrollBehavior = MiuixScrollBehavior({
  canScroll: () => isScrollingEnabled,
});

<TopAppBar
  title="Title"
  largeTitle="Large Title"
  scrollBehavior={scrollBehavior}
/>
```

### Combining Large and Small Titles

```tsx
const [useSmallTopBar, setUseSmallTopBar] = useState(false);

{useSmallTopBar ? (
  <SmallTopAppBar
    title="Compact Mode"
    navigationIcon={
      <IconButton onClick={() => setUseSmallTopBar(false)}>
        <SymbolIcon symbol={MiuixIcons.Back} />
      </IconButton>
    }
  />
) : (
  <TopAppBar
    title="Title"
    largeTitle="Expanded Mode"
    navigationIcon={
      <IconButton onClick={() => setUseSmallTopBar(true)}>
        <SymbolIcon symbol={MiuixIcons.Back} />
      </IconButton>
    }
  />
)}
```
