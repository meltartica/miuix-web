# Scaffold

`Scaffold` is a scaffolding component in Miuix used to implement basic design layout structures. It provides the fundamental framework for application interfaces, including containers for top bars, bottom bars, floating action buttons, and other elements.

> **Sample Preview:** [Upstream `Scaffold` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/scaffold) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

> **Warning:** The `Scaffold` component provides a suitable container for cross-platform popup windows. Components such as `OverlayDialog`, `OverlayDropdownPreference`, `OverlaySpinnerPreference`, and `OverlayListPopup` are all implemented based on this and therefore need to be wrapped by this component.

> **Info:** Why not use the official `Popup` and `Dialog` instead of creating our own popup window container? Because their cross-platform support is currently incomplete, with some parameters that cannot be modified.

> **Tip:** Each `Scaffold` automatically manages its own isolated popup state. Multiple nested or side-by-side `Scaffold`s work correctly without any extra configuration — no need to manually set `popupHost`.

## Import

```tsx
import {
  Scaffold,
  FabPosition,
  ToolbarPosition,
  SmallTopAppBar,
  TopAppBar,
  NavigationBar,
  NavigationBarItem,
  FloatingActionButton,
  SnackbarHost,
  useSnackbarHostState,
} from "miuix-web";
```

## Basic Usage

The `Scaffold` component can be used to build a page layout with a top bar:

```tsx
<Scaffold
  topBar={<SmallTopAppBar title="Title" />}
  content={(padding) => (
    <div style={{ paddingTop: padding.top, paddingLeft: 26 }}>
      Content area
    </div>
  )}
/>
```

## Properties

### Scaffold Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the scaffold | `undefined` | `Modifier` | No |
| `topBar` | `React.ReactNode` | Top bar, usually a `TopAppBar` | `undefined` | `{}` | No |
| `bottomBar` | `React.ReactNode` | Bottom bar, usually a `NavigationBar` | `undefined` | `{}` | No |
| `floatingActionButton` | `React.ReactNode` | Floating action button | `undefined` | `{}` | No |
| `floatingActionButtonPosition` | `FabPosition` | Position to display the floating action button | `FabPosition.End` (`"end"`) | `FabPosition.End` | No |
| `floatingToolbar` | `React.ReactNode` | Floating toolbar | `undefined` | `{}` | No |
| `floatingToolbarPosition` | `ToolbarPosition` | Position to display the floating toolbar | `ToolbarPosition.BottomCenter` (`"bottomCenter"`) | `ToolbarPosition.BottomCenter` | No |
| `snackbarHost` | `React.ReactNode` | Container for displaying `Snackbar`, usually a `SnackbarHost` | `undefined` | `{}` | No |
| `popupHost` | `React.ReactNode` | Container for displaying popup windows | `undefined` (modals/popups portal to `document.body`) | `{ MiuixPopupHost() }` | No |
| `containerColor` | `string` | Background color of the scaffold | `"var(--miuix-surface)"` | `MiuixTheme.colorScheme.surface` | No |
| `contentWindowInsets` | `WindowInsets` | Window insets passed to the content | `undefined` | `WindowInsets.systemBars.union(WindowInsets.displayCutout)` | No |
| `content` / `children` | `React.ReactNode \| ((padding: Required<WindowInsets>) => React.ReactNode)` | Main content area of the scaffold | `undefined` | `-` | Yes |
| `showScrollBar` | `boolean` | Show `VerticalScrollBar` overlay | `true` | N/A (separate in `example/`) | No |
| `enableOverScroll` | `boolean` | Enable vertical overscroll bounce | `true` | N/A (via `Modifier.overScrollVertical`) | No |

### FabPosition Options

| Option Name | Web Value | Description |
| :--- | :--- | :--- |
| `Start` | `"start"` | Places the floating action button at the bottom left of the screen, above the bottom bar |
| `Center` | `"center"` | Places the floating action button at the bottom center of the screen, above the bottom bar |
| `End` | `"end"` | Places the floating action button at the bottom right of the screen, above the bottom bar |
| `EndOverlay` | `"endOverlay"` | Places the floating action button at the bottom right of the screen, overlaying the bottom bar |

### ToolbarPosition Options

| Option Name | Web Value | Description |
| :--- | :--- | :--- |
| `TopStart` | `"topStart"` | Places the floating toolbar at the top start corner |
| `CenterStart` | `"centerStart"` | Places the floating toolbar vertically centered on the start edge |
| `BottomStart` | `"bottomStart"` | Places the floating toolbar at the bottom start corner |
| `TopEnd` | `"topEnd"` | Places the floating toolbar at the top end corner |
| `CenterEnd` | `"centerEnd"` | Places the floating toolbar vertically centered on the end edge |
| `BottomEnd` | `"bottomEnd"` | Places the floating toolbar at the bottom end corner |
| `TopCenter` | `"topCenter"` | Places the floating toolbar horizontally centered at the top edge |
| `BottomCenter` | `"bottomCenter"` | Places the floating toolbar horizontally centered at the bottom edge |

## Advanced Usage

### Page Layout with Top Bar and Bottom Bar

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);
const pages = ["Home", "Settings"];

<Scaffold
  topBar={
    <TopAppBar
      title="Title"
      navigationIcon={
        <IconButton onClick={() => {}}>
          <SymbolIcon symbol={MiuixIcons.Back} />
        </IconButton>
      }
    />
  }
  bottomBar={
    <NavigationBar>
      {pages.map((label, index) => (
        <NavigationBarItem
          key={label}
          selected={selectedIndex === index}
          onClick={() => setSelectedIndex(index)}
          icon={<SymbolIcon symbol={index === 0 ? MiuixIcons.VerticalSplit : MiuixIcons.Settings} />}
          label={label}
        />
      ))}
    </NavigationBar>
  }
>
  {Array.from({ length: 20 }, (_, i) => (
    <ArrowPreference key={i} title={`Item ${i}`} onClick={() => {}} />
  ))}
</Scaffold>
```

### Page Layout with Floating Action Button

```tsx
<Scaffold
  topBar={<SmallTopAppBar title="Title" />}
  floatingActionButton={
    <FloatingActionButton onClick={() => {}}>
      <SymbolIcon symbol={MiuixIcons.Add} />
    </FloatingActionButton>
  }
  floatingActionButtonPosition={FabPosition.End}
>
  <div className="pl-[26px]">
    <Text text="Click the button in the bottom right corner to add content" />
  </div>
</Scaffold>
```

### Page Layout with Snackbar

```tsx
const snackbarHostState = useSnackbarHostState();

<Scaffold
  snackbarHost={<SnackbarHost state={snackbarHostState} />}
  topBar={<SmallTopAppBar title="Title" />}
  floatingActionButton={
    <FloatingActionButton
      onClick={() => snackbarHostState.showSnackbar("This is a message!")}
    >
      <SymbolIcon symbol={MiuixIcons.Info} />
    </FloatingActionButton>
  }
>
  <div className="pl-[26px]">
    <Text text="Click the button to show Snackbar" />
  </div>
</Scaffold>
```

### Custom Window Insets

```tsx
<Scaffold
  contentWindowInsets={{ top: 24, bottom: 16, left: 0, right: 0 }}
  topBar={<SmallTopAppBar title="Title" />}
  content={(padding) => (
    <div style={{ paddingTop: padding.top, paddingLeft: 26 }}>
      <Text text="Content area considering system bars" />
    </div>
  )}
/>
```
