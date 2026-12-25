# Card

`Card` is a basic container component in Miuix, used to hold related content and actions. It provides a card container with Miuix style, suitable for scenarios such as information display and content grouping. Supports both static display and interactive modes.

> **Sample Preview:** [Upstream `Card` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/card) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { Card, CardDefaults, TextButton, ButtonDefaults } from "miuix-web";
```

## Basic Usage

The `Card` component can be used to wrap and organize content (static card):

```tsx
<Card>
  <Text text="This is card content" />
</Card>
```

## Properties

### Card Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required | Applies To |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the card | `undefined` | `Modifier` | No | All |
| `cornerRadius` | `number` | Card corner radius | `CardDefaults.CornerRadius` (`16`) | `CardDefaults.CornerRadius` | No | All |
| `insideMargin` | `string \| number` | Card inner padding | `CardDefaults.InsideMargin` (`0`) | `CardDefaults.InsideMargin` | No | All |
| `colors` | `CardColors` | Card color configuration | `CardDefaults.defaultColors()` | `CardDefaults.defaultColors()` | No | All |
| `pressFeedbackType` | `PressFeedbackType` | Feedback type when pressed (`"none" \| "sink" \| "tilt"`) | `"none"` | `PressFeedbackType.None` | No | Interactive |
| `showIndication` | `boolean` | Show indication on interaction | Omitted | `false` | No | Interactive |
| `holdDownState` | `boolean` | Whether the card is in the pressed state | `false` | `false` | No | Interactive |
| `onClick` | `() => void` | Callback when clicked | `undefined` | `null` | No | Interactive |
| `onLongPress` | `() => void` | Callback when long pressed (`500ms`) | `undefined` | `null` | No | Interactive |
| `content` / `children` | `React.ReactNode` | Card content area | `-` | `-` | Yes | All |

> **Warning:** Some properties are only available when creating an interactive card!

### CardDefaults Object

The `CardDefaults` object provides default values and color configurations for the card component.

#### Constants

| Constant Name | Type | Description | Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `CornerRadius` | `number` | Card corner radius | `16` | `16.dp` |
| `InsideMargin` | `number` | Card inner padding | `0` | `PaddingValues(0.dp)` |

#### Methods

| Method Name | Type | Description |
| :--- | :--- | :--- |
| `defaultColors()` | `CardColors` | The default color for card |

### CardColors

| Property Name | Type | Description | Default Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `color` | `string` | Default background color of card | `"var(--miuix-surface-container)"` | `MiuixTheme.colorScheme.surfaceContainer` |
| `contentColor` | `string` | Default content color of card | `"var(--miuix-on-surface-container)"` | `MiuixTheme.colorScheme.onSurfaceContainer` |

## Advanced Usage

### Custom Style Card

```tsx
<Card
  cornerRadius={8}
  insideMargin={16}
  colors={CardDefaults.defaultColors({
    color: "var(--miuix-primary-variant)",
  })}
>
  <Text text="Custom Style Card" />
</Card>
```

### Content-Rich Card

```tsx
<Card className="p-4" insideMargin={16}>
  <Text text="Card Title" variant="title2" />
  <div className="mt-2">
    <Text text="This is a detailed description of the card, which can contain multiple lines of text." />
  </div>
  <div className="mt-4 flex w-full justify-end gap-2">
    <TextButton text="Cancel" onClick={() => {}} />
    <TextButton
      text="Confirm"
      colors={ButtonDefaults.textButtonColorsPrimary()}
      onClick={() => {}}
    />
  </div>
</Card>
```

### Cards in a List

```tsx
<div className="flex flex-col">
  {Array.from({ length: 5 }, (_, index) => (
    <Card
      key={index}
      className="mx-4 my-2 w-full"
      insideMargin={16}
    >
      <Text text={`List Item ${index + 1}`} />
    </Card>
  ))}
</div>
```

### Interactive Card

```tsx
<Card
  className="p-4"
  pressFeedbackType="sink"
  showIndication
  onClick={() => {}}
  onLongPress={() => {}}
>
  <Text text="Interactive Card" />
</Card>
```
