# FloatingActionButton

`FloatingActionButton` is a floating button component in Miuix, typically used to display the most important or frequently used actions on a page. It usually floats above the interface with a prominent visual effect for quick user access.

This component is typically used in conjunction with the `Scaffold` component to maintain consistent layout and behavior across different pages in the application.

> **Sample Preview:** [Upstream `FloatingActionButton` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/floatingactionbutton) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import {
  FloatingActionButton,
  FloatingActionButtonDefaults,
  Icon,
  MiuixIcons,
} from "miuix-web";
```

## Basic Usage

The FloatingActionButton component can be used to trigger important actions:

```tsx
<FloatingActionButton
  onClick={() => { /* Handle click event */ }}
  aria-label="Add"
>
  <Icon
    symbol={MiuixIcons.Add}
    tint="var(--miuix-on-primary)"
    contentDescription="Add"
  />
</FloatingActionButton>
```

## Component States

Since this component is typically used for the most common actions, it does not have built-in state variations.

## Properties

### FloatingActionButton Properties

| Parameter Name  | Type            | Description                                              | Default Value (Web)                                | Upstream Value                                 | Required |
| --------------- | --------------- | -------------------------------------------------------- | -------------------------------------------------- | ---------------------------------------------- | -------- |
| onClick         | `() => void`    | Callback triggered when clicked                          | `-`                                                | `-`                                            | Yes      |
| shape           | `string`        | CSS border-radius string for the button                  | `"9999px"` (`CircleShape`)                         | `CircleShape`                                  | No       |
| cornerRadius    | `number`        | Convenience numeric border radius in px                  | `undefined` (uses `shape`)                         | `shape`                                        | No       |
| containerColor  | `string`        | Background color of the button                           | `"var(--miuix-primary)"`                           | `MiuixTheme.colorScheme.primary`               | No       |
| shadowElevation | `number`        | Shadow elevation of the button in px                     | `FloatingActionButtonDefaults.ShadowElevation` (`4`) | `FloatingActionButtonDefaults.ShadowElevation` (`4.dp`) | No |
| minWidth        | `number`        | Minimum width of the button                              | `FloatingActionButtonDefaults.MinWidth` (`60`)     | `FloatingActionButtonDefaults.MinWidth` (`60.dp`) | No |
| minHeight       | `number`        | Minimum height of the button                             | `FloatingActionButtonDefaults.MinHeight` (`60`)    | `FloatingActionButtonDefaults.MinHeight` (`60.dp`) | No |
| size            | `number`        | Convenience shorthand overriding both `minWidth` and `minHeight` | `undefined` (defaults to `60`)             | `-` (web convenience)                          | No       |
| className       | `string`        | Additional CSS classes applied to the button             | `undefined`                                        | `Modifier`                                     | No       |
| style           | `CSSProperties` | Inline styles applied to the button                      | `undefined`                                        | `Modifier`                                     | No       |
| aria-label      | `string`        | Accessible label for screen readers                      | `undefined`                                        | `-`                                            | No       |
| children        | `ReactNode`     | Content inside the button (typically an `Icon`)          | `-`                                                | `-`                                            | Yes      |

### FloatingActionButtonDefaults Object

The FloatingActionButtonDefaults object provides default values for FloatingActionButton components.

#### Constants

| Constant Name     | Type     | Description                         | Value (Web) | Upstream Value |
| ----------------- | -------- | ----------------------------------- | ----------- | -------------- |
| `MinWidth`        | `number` | Minimum width of the button         | `60` (`60px`) | `60.dp`      |
| `MinHeight`       | `number` | Minimum height of the button        | `60` (`60px`) | `60.dp`      |
| `ShadowElevation` | `number` | Shadow elevation of the button      | `4` (`4px`) | `4.dp`         |

## Advanced Usage

### Custom Color

```tsx
<FloatingActionButton
  onClick={() => { /* Handle click event */ }}
  containerColor="red"
>
  <Icon
    symbol={MiuixIcons.Favorites}
    contentDescription="Favorites"
    tint="white"
  />
</FloatingActionButton>
```

### Extended Floating Action Button

```tsx
<FloatingActionButton
  onClick={() => { /* Handle click event */ }}
  cornerRadius={16}
  minWidth={120}
>
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "0 16px",
      gap: 8,
    }}
  >
    <Icon
      symbol={MiuixIcons.Add}
      contentDescription="Add"
      tint="white"
    />
    <span style={{ color: "white" }}>Add</span>
  </div>
</FloatingActionButton>
```

### Floating Action Button with Scaffold

```tsx
<Scaffold
  floatingActionButton={
    <FloatingActionButton onClick={() => { /* Handle click event */ }}>
      <Icon
        symbol={MiuixIcons.Add}
        tint="var(--miuix-on-primary)"
        contentDescription="Add"
      />
    </FloatingActionButton>
  }
  floatingActionButtonPosition={FabPosition.End}
>
  {(padding) => (
    // Content area needs to consider padding
    <div style={{ paddingTop: padding.top, paddingBottom: padding.bottom }}>
      {/* ... */}
    </div>
  )}
</Scaffold>
```

### Animated Floating Action Button

```tsx
const [expanded, setExpanded] = useState(false);
const animatedSize = expanded ? 65 : 60;

<FloatingActionButton
  onClick={() => setExpanded((v) => !v)}
  minWidth={animatedSize}
  minHeight={animatedSize}
  style={{ transition: "min-width 150ms ease, min-height 150ms ease" }}
>
  <Icon
    symbol={expanded ? MiuixIcons.Remove : MiuixIcons.Add}
    contentDescription={expanded ? "Remove" : "Add"}
    tint="white"
  />
</FloatingActionButton>
```
