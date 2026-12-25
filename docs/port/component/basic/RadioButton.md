# RadioButton

`RadioButton` is a basic selection component in Miuix, supporting two states: selected and unselected. When selected, it displays an animated checkmark indicator. When unselected, no indicator is shown. It is suitable for single selection scenarios where only one option can be chosen from a group.

> **Sample Preview:** [Upstream `RadioButton` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/radiobutton) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { RadioButton, RadioButtonDefaults } from "miuix-web";
```

## Basic Usage

The `RadioButton` component is typically used within a mutually exclusive group:

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);

<div>
  <RadioButtonPreference
    title="Option A"
    selected={selectedIndex === 0}
    onClick={() => setSelectedIndex(0)}
  />
  <RadioButtonPreference
    title="Option B"
    selected={selectedIndex === 1}
    onClick={() => setSelectedIndex(1)}
  />
</div>
```

## Component States

### Disabled State

```tsx
<RadioButton selected={true} enabled={false} />
```

## Properties

### RadioButton Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `selected` | `boolean` | Whether the `RadioButton` is currently selected | `-` | `-` | Yes |
| `onClick` | `() => void` | Callback when the `RadioButton` is clicked; `undefined` = non-interactive | `undefined` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the `RadioButton` | `undefined` | `Modifier` | No |
| `colors` | `RadioButtonColors` | Color configuration for the `RadioButton` | `RadioButtonDefaults.radioButtonColors()` | `RadioButtonDefaults.radioButtonColors()` | No |
| `enabled` (`disabled` alias) | `boolean` | Whether the `RadioButton` is interactive | `true` | `true` | No |

### RadioButtonDefaults Object

The `RadioButtonDefaults` object provides default color configurations for the `RadioButton` component.

#### Methods

| Method Name | Type | Description |
| :--- | :--- | :--- |
| `radioButtonColors()` | `RadioButtonColors` | Creates default color config for radio button |

### RadioButtonColors Class

| Property Name | Type | Description | Default Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `selectedColor` | `string` | Checkmark color when selected | `"var(--miuix-primary)"` | `MiuixTheme.colorScheme.primary` |
| `disabledSelectedColor` | `string` | Checkmark color when disabled and selected | `"var(--miuix-disabled-primary)"` | `MiuixTheme.colorScheme.disabledPrimary` |

## Advanced Usage

### Custom Colors

```tsx
const [selected, setSelected] = useState(false);

<RadioButton
  selected={selected}
  onClick={() => setSelected(!selected)}
  colors={RadioButtonDefaults.radioButtonColors({
    selectedColor: "red",
  })}
/>
```

### Using in Lists

```tsx
const options = ["Option A", "Option B", "Option C"];
const [selectedIndex, setSelectedIndex] = useState(0);

{options.map((option, index) => (
  <Card key={option} className="mb-3">
    <RadioButtonPreference
      title={option}
      selected={selectedIndex === index}
      onClick={() => setSelectedIndex(index)}
    />
  </Card>
))}
```
