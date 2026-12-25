# Surface

`Surface` is a foundational container component in Miuix, used to provide consistent background and border effects for application content, offering a unified visual foundation for interface elements. It supports simple custom styles.

> **Sample Preview:** [Upstream `Surface` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/surface) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { Surface, SurfaceDefaults } from "miuix-web";
```

## Basic Usage

The `Surface` component can wrap other content, providing them with background, border, and shadow effects:

```tsx
<Surface
  className="h-[200px] w-[200px] p-4"
  color="var(--miuix-background)"
  cornerRadius={16}
  shadowElevation={4}
>
  <Text text="Surface Example" className="p-4 block" />
</Surface>
```

## Properties

### Basic Surface Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifiers applied to `Surface` | `undefined` | `Modifier` | No |
| `shape` / `cornerRadius` | `string` / `number \| string` | Shape / corner radius of the `Surface` | `SurfaceDefaults.CornerRadius` (`0`) | `SurfaceDefaults.Shape` | No |
| `color` | `string` | Background color of `Surface` | `"var(--miuix-surface)"` | `MiuixTheme.colorScheme.surface` | No |
| `contentColor` | `string` | Content color of `Surface` | `"var(--miuix-on-surface)"` | `MiuixTheme.colorScheme.onSurface` | No |
| `border` | `string` | Border style of `Surface` | `undefined` | `null` | No |
| `shadowElevation` | `number` | Shadow elevation of `Surface` | `SurfaceDefaults.ShadowElevation` (`0`) | `SurfaceDefaults.ShadowElevation` | No |
| `content` / `children` | `React.ReactNode` | Content area of `Surface` | `-` | `-` | Yes |

### Additional Properties for Clickable Surface

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `onClick` | `() => void` | Callback triggered on click | `undefined` | `-` | Yes (clickable overload) |
| `enabled` | `boolean` | Whether the component is clickable | `true` | `true` | No |
| `interactionSource` | — | Interaction source for the component | Omitted (DOM pointer/focus) | `null` | No |
| `indication` | — | Indication for click interactions | Omitted (CSS transition) | `LocalIndication.current` | No |

### SurfaceDefaults Object

The `SurfaceDefaults` object provides default values for `Surface` components.

#### Constants

| Constant Name | Type | Description | Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `Shape` / `CornerRadius` | `number` | Default corner radius / shape of the `Surface` | `0` | `RectangleShape` |
| `ShadowElevation` | `number` | Default shadow elevation | `0` | `0.dp` |

## Advanced Usage

### Clickable Surface

Create an interactive `Surface` to respond to user clicks:

```tsx
<Surface
  onClick={() => {}}
  className="flex h-[200px] w-[200px] items-center justify-center p-4 text-center"
  cornerRadius={16}
  color="var(--miuix-primary-container)"
  shadowElevation={4}
>
  <Text text="Clickable, like a button" />
</Surface>
```

### Custom Styles

Create custom styles with different shapes, colors, and borders:

```tsx
<Surface
  className="flex h-[200px] w-[200px] items-center justify-center p-4 text-center"
  shape="9999px"
  color="var(--miuix-secondary-container)"
  border="2px solid var(--miuix-secondary)"
  shadowElevation={8}
>
  <Text text="Circular Surface" />
</Surface>
```

### Combined Usage

Combine `Surface` with other components to create card-like layouts:

```tsx
<Surface
  className="w-full p-4"
  cornerRadius={16}
  color="var(--miuix-surface)"
  border="1px solid color-mix(in srgb, var(--miuix-outline) 20%, transparent)"
  shadowElevation={4}
>
  <div className="flex flex-col gap-2">
    <Text text="Card Title" variant="headline1" />
    <Text
      text="This is the card content area, where various components and information can be placed. The Surface component provides a unified visual container."
      variant="body1"
    />
    <div className="pt-2">
      <Button onClick={() => {}}>Action Button</Button>
    </div>
  </div>
</Surface>
```

### Disabled State

Create a clickable `Surface` with a disabled state:

```tsx
const [isEnabled, setIsEnabled] = useState(false);

<Surface
  onClick={() => {}}
  enabled={isEnabled}
  className="flex h-[200px] w-[200px] items-center justify-center p-4 text-center"
  cornerRadius={16}
  color="color-mix(in srgb, var(--miuix-surface) 60%, transparent)"
  shadowElevation={1}
>
  <Text text="Disabled Click State" />
</Surface>
```
