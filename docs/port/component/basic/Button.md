# Button

`Button` is a basic interactive component in Miuix, used to trigger actions or events. It provides multiple style options, including primary buttons, secondary buttons, and text buttons.

> **Sample Preview:** [Upstream `Button` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/button) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { Button, TextButton, ButtonDefaults } from "miuix-web";
```

## Basic Usage

The `Button` component can be used to trigger actions or events:

```tsx
<Button onClick={() => {}}>Button</Button>
```

## Button Types

Miuix provides various types of buttons suitable for different scenarios and levels of importance:

### Primary Button

```tsx
<Button onClick={() => {}} colors={ButtonDefaults.buttonColorsPrimary()}>
  Primary Button
</Button>
```

### Secondary Button

```tsx
<Button onClick={() => {}} colors={ButtonDefaults.buttonColors()}>
  Secondary Button
</Button>
```

### Text Button

```tsx
<TextButton text="Text Button" onClick={() => {}} />
```

## Component States

### Disabled State

```tsx
<Button onClick={() => {}} enabled={false}>
  Disabled Button
</Button>
```

## Properties

### Button Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `onClick` | `React.MouseEventHandler` | Callback triggered on click | `-` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the button | `undefined` | `Modifier` | No |
| `enabled` (`disabled` alias) | `boolean` | Whether the button is clickable | `true` | `true` | No |
| `cornerRadius` | `number` | Corner radius of the button | `ButtonDefaults.CornerRadius` (`16`) | `ButtonDefaults.CornerRadius` | No |
| `minWidth` | `number` | Minimum width of the button | `ButtonDefaults.MinWidth` (`58`) | `ButtonDefaults.MinWidth` | No |
| `minHeight` | `number` | Minimum height of the button | `ButtonDefaults.MinHeight` (`40`) | `ButtonDefaults.MinHeight` | No |
| `colors` | `ButtonColors` | Button color configuration | `ButtonDefaults.buttonColors()` | `ButtonDefaults.buttonColors()` | No |
| `insideMargin` | `string \| number` | Internal padding of the button | `ButtonDefaults.InsideMargin` (`"13px 16px"`) | `ButtonDefaults.InsideMargin` | No |
| `interactionSource` | — | Interaction source for the button | Omitted (DOM button) | `null` | No |
| `indication` | — | Indication for click interactions | Omitted (`miuix-sink`) | `LocalIndication.current` | No |
| `content` / `children` | `React.ReactNode` | Button content | `-` | `-` | Yes |

### TextButton Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `text` | `string` | Text displayed on the button | `-` | `-` | Yes |
| `onClick` | `React.MouseEventHandler` | Callback triggered on click | `-` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the button | `undefined` | `Modifier` | No |
| `enabled` (`disabled` alias) | `boolean` | Whether the button is clickable | `true` | `true` | No |
| `cornerRadius` | `number` | Corner radius of the button | `ButtonDefaults.CornerRadius` (`16`) | `ButtonDefaults.CornerRadius` | No |
| `minWidth` | `number` | Minimum width of the button | `ButtonDefaults.MinWidth` (`58`) | `ButtonDefaults.MinWidth` | No |
| `minHeight` | `number` | Minimum height of the button | `ButtonDefaults.MinHeight` (`40`) | `ButtonDefaults.MinHeight` | No |
| `colors` | `TextButtonColors` | Text button color configuration | `ButtonDefaults.textButtonColors()` | `ButtonDefaults.textButtonColors()` | No |
| `insideMargin` | `string \| number` | Internal padding of the button | `ButtonDefaults.InsideMargin` (`"13px 16px"`) | `ButtonDefaults.InsideMargin` | No |
| `textStyle` | `React.CSSProperties` | Text style of the button text | `undefined` | `null` (`MiuixTheme.textStyles.button`) | No |
| `interactionSource` | — | Interaction source for the button | Omitted (DOM button) | `null` | No |
| `indication` | — | Indication for click interactions | Omitted (`miuix-sink`) | `LocalIndication.current` | No |

### ButtonDefaults Object

The `ButtonDefaults` object provides default values and color configurations for button components.

#### Constants

| Constant Name | Type | Description | Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `MinWidth` | `number` | Minimum width of the button | `58` | `58.dp` |
| `MinHeight` | `number` | Minimum height of the button | `40` | `40.dp` |
| `CornerRadius` | `number` | Corner radius of the button | `16` | `16.dp` |
| `InsideMargin` | `string` | Internal padding of the button | `"13px 16px"` | `PaddingValues(horizontal = 16.dp, vertical = 13.dp)` |

#### Methods

| Method Name | Type | Description |
| :--- | :--- | :--- |
| `buttonColors()` | `ButtonColors` | Creates color configuration for secondary buttons |
| `buttonColorsPrimary()` | `ButtonColors` | Creates color configuration for primary buttons |
| `textButtonColors()` | `TextButtonColors` | Creates color configuration for secondary text buttons |
| `textButtonColorsPrimary()` | `TextButtonColors` | Creates color configuration for primary text buttons |

## Advanced Usage

### Button with Icon

```tsx
<Button onClick={() => {}}>
  <SymbolIcon symbol={MiuixIcons.Favorites} />
  <span>Button with Icon</span>
</Button>
```

### Custom Style Button

```tsx
<Button
  onClick={() => {}}
  colors={ButtonDefaults.buttonColors({ color: "rgba(255, 0, 0, 0.7)" })}
  cornerRadius={8}
>
  Custom Button
</Button>
```

### Loading State Button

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
