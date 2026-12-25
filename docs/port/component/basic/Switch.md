# Switch

`Switch` is a basic toggle component in Miuix used to switch between two states. It provides an interactive switch control with animation effects, suitable for enabling and disabling settings.

> **Sample Preview:** [Upstream `Switch` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/switch) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { Switch, SwitchDefaults } from "miuix-web";
```

## Basic Usage

The `Switch` component can be used to toggle between two states:

```tsx
const [checked, setChecked] = useState(false);

<Switch checked={checked} onCheckedChange={setChecked} />
```

## Component States

### Disabled State

```tsx
const [checked, setChecked] = useState(false);

<Switch checked={checked} onCheckedChange={setChecked} enabled={false} />
```

## Properties

### Switch Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `checked` | `boolean` | Whether the switch is checked | `-` | `-` | Yes |
| `onCheckedChange` | `(checked: boolean) => void` | Callback when switch state changes | `undefined` | `-` | No |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the switch | `undefined` | `Modifier` | No |
| `colors` | `SwitchColors` | Color configuration for the switch | `SwitchDefaults.switchColors()` | `SwitchDefaults.switchColors()` | No |
| `enabled` (`disabled` alias) | `boolean` | Whether the switch is interactive | `true` | `true` | No |

### SwitchDefaults Object

The `SwitchDefaults` object provides default color configurations for the `Switch` component.

#### Methods

| Method Name | Type | Description |
| :--- | :--- | :--- |
| `switchColors()` | `SwitchColors` | Creates default color config for the switch |

### SwitchColors Class

| Property Name | Type | Description | Default Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `checkedThumbColor` | `string` | Thumb color when checked | `"var(--miuix-on-primary)"` | `MiuixTheme.colorScheme.onPrimary` |
| `uncheckedThumbColor` | `string` | Thumb color when unchecked | `"var(--miuix-on-secondary)"` | `MiuixTheme.colorScheme.onSecondary` |
| `disabledCheckedThumbColor` | `string` | Thumb color when disabled and checked | `"var(--miuix-disabled-on-primary)"` | `MiuixTheme.colorScheme.disabledOnPrimary` |
| `disabledUncheckedThumbColor` | `string` | Thumb color when disabled and unchecked | `"var(--miuix-disabled-on-secondary)"` | `MiuixTheme.colorScheme.disabledOnSecondary` |
| `checkedTrackColor` | `string` | Track color when checked | `"var(--miuix-primary)"` | `MiuixTheme.colorScheme.primary` |
| `uncheckedTrackColor` | `string` | Track color when unchecked | `"var(--miuix-secondary)"` | `MiuixTheme.colorScheme.secondary` |
| `disabledCheckedTrackColor` | `string` | Track color when disabled and checked | `"var(--miuix-disabled-primary)"` | `MiuixTheme.colorScheme.disabledPrimary` |
| `disabledUncheckedTrackColor` | `string` | Track color when disabled and unchecked | `"var(--miuix-disabled-secondary)"` | `MiuixTheme.colorScheme.disabledSecondary` |

## Advanced Usage

### Custom Colors

```tsx
const [checked, setChecked] = useState(false);

<Switch
  checked={checked}
  onCheckedChange={setChecked}
  colors={SwitchDefaults.switchColors({
    checkedTrackColor: "red",
    checkedThumbColor: "white",
  })}
/>
```

### Using with Text

```tsx
const [checked, setChecked] = useState(false);

<div className="flex items-center gap-2 p-4">
  <Switch checked={checked} onCheckedChange={setChecked} />
  <Text text={checked ? "Enabled" : "Disabled"} />
</div>
```

### Using in Lists

```tsx
const options = ["Airplane Mode", "Bluetooth", "Location Services"];
const [checkedStates, setCheckedStates] = useState([false, true, false]);

<div>
  {options.map((label, index) => (
    <div
      key={label}
      className="flex w-full items-center justify-between p-4"
    >
      <Text text={label} />
      <Switch
        checked={checkedStates[index]}
        onCheckedChange={(next) =>
          setCheckedStates((prev) =>
            prev.map((v, i) => (i === index ? next : v))
          )
        }
      />
    </div>
  ))}
</div>
```

### Clickable List Row

```tsx
const [options, setOptions] = useState([
  { text: "Airplane Mode", isSelected: false },
  { text: "Bluetooth", isSelected: true },
  { text: "Location Services", isSelected: false },
]);

const toggleOption = (index: number) => {
  setOptions((prev) =>
    prev.map((opt, i) =>
      i === index ? { ...opt, isSelected: !opt.isSelected } : opt
    )
  );
};

<div>
  {options.map((opt, index) => (
    <div
      key={opt.text}
      onClick={() => toggleOption(index)}
      className="flex w-full cursor-pointer items-center justify-between p-4"
    >
      <Text text={opt.text} />
      <Switch
        checked={opt.isSelected}
        onCheckedChange={() => toggleOption(index)}
      />
    </div>
  ))}
</div>
```
