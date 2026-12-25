# IconButton

`IconButton` is a button component in Miuix used for providing auxiliary interaction points. They are typically used in scenarios that require compact buttons, such as toolbars or image lists.

> **Sample Preview:** [Upstream `IconButton` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/iconbutton) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { IconButton, IconButtonDefaults } from "miuix-web";
```

## Basic Usage

The `IconButton` component can be used to trigger actions or events:

```tsx
<IconButton onClick={() => {}}>
  <SymbolIcon symbol={MiuixIcons.Favorites} />
</IconButton>
```

## Component States

### Disabled State

```tsx
<IconButton onClick={() => {}} enabled={false}>
  <SymbolIcon symbol={MiuixIcons.Favorites} />
</IconButton>
```

### Hold Down State

`IconButton` supports controlling the hold down state through the `holdDownState` parameter, typically used for visual feedback when displaying pop-up dialogs:

```tsx
const [showDialog, setShowDialog] = useState(false);

<Scaffold>
  <IconButton onClick={() => setShowDialog(true)} holdDownState={showDialog}>
    <SymbolIcon symbol={MiuixIcons.Favorites} />
  </IconButton>
  <OverlayDialog
    title="Dialog"
    show={showDialog}
    onDismissRequest={() => setShowDialog(false)}
  >
    {/* Dialog content */}
  </OverlayDialog>
</Scaffold>
```

## Properties

### IconButton Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `onClick` | `React.MouseEventHandler` | Callback triggered on button click | `-` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the button | `undefined` | `Modifier` | No |
| `enabled` (`disabled` alias) | `boolean` | Whether button is clickable | `true` | `true` | No |
| `holdDownState` (`holdDown` alias) | `boolean` | Whether button is held down | `false` | `false` | No |
| `backgroundColor` | `string` | Button background color | `undefined` | `Color.Unspecified` | No |
| `cornerRadius` | `number` | Button corner radius | `IconButtonDefaults.CornerRadius` (`40`) | `IconButtonDefaults.CornerRadius` | No |
| `minHeight` | `number` | Button minimum height | `IconButtonDefaults.MinHeight` (`40`) | `IconButtonDefaults.MinHeight` | No |
| `minWidth` | `number` | Button minimum width | `IconButtonDefaults.MinWidth` (`40`) | `IconButtonDefaults.MinWidth` | No |
| `content` / `children` | `React.ReactNode` | Button content, typically an `Icon` | `-` | `-` | Yes |

### IconButtonDefaults Object

The `IconButtonDefaults` object provides default values for the icon button component.

#### Constants | Type | Description | Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `MinWidth` | `number` | Minimum button width | `40` | `40.dp` |
| `MinHeight` | `number` | Minimum button height | `40` | `40.dp` |
| `CornerRadius` | `number` | Button corner radius | `40` | `40.dp` |

## Advanced Usage

### Custom Background Color

```tsx
<IconButton onClick={() => {}} backgroundColor="rgba(211, 211, 211, 0.3)">
  <SymbolIcon symbol={MiuixIcons.Favorites} />
</IconButton>
```

### Custom Size and Corner Radius

```tsx
<IconButton onClick={() => {}} minWidth={48} minHeight={48} cornerRadius={12}>
  <SymbolIcon symbol={MiuixIcons.Favorites} />
</IconButton>
```

### Using with Other Components

```tsx
<Surface>
  <div className="flex items-center gap-2">
    <IconButton onClick={() => {}}>
      <SymbolIcon symbol={MiuixIcons.Add} />
    </IconButton>
    <Text text="Add New Item" />
  </div>
</Surface>
```

### Dynamic Icon Button

```tsx
const [isLiked, setIsLiked] = useState(false);

<IconButton onClick={() => setIsLiked(!isLiked)}>
  <SymbolIcon
    symbol={isLiked ? MiuixIcons.FavoritesFill : MiuixIcons.Favorites}
    color={isLiked ? "red" : "var(--miuix-on-background)"}
  />
</IconButton>
```
