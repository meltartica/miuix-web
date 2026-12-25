# Checkbox

`Checkbox` is a basic selection component in Miuix, supporting three states: checked, unchecked, and indeterminate. It provides an interactive selection control with animation effects, suitable for multiple selection scenarios and enabling/disabling configuration items.

> **Sample Preview:** [Upstream `Checkbox` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/checkbox) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { Checkbox, CheckboxDefaults, type ToggleableState } from "miuix-web";
```

## Basic Usage

The `Checkbox` component can be used to create selectable options:

```tsx
const [state, setState] = useState<ToggleableState>("off");

<Checkbox
  state={state}
  onClick={() => setState(state === "on" ? "off" : "on")}
/>
```

## Component States

### Disabled State

```tsx
<Checkbox state="off" enabled={false} />
```

### Indeterminate State

The indeterminate state is typically used to represent a parent checkbox where only some child checkboxes are selected. When indeterminate, a horizontal dash is shown instead of a checkmark.

```tsx
const [parentState, setParentState] = useState<ToggleableState>("indeterminate");

// Cycle: Off → Indeterminate → On → Off
<Checkbox
  state={parentState}
  onClick={() => {
    setParentState(
      parentState === "off"
        ? "indeterminate"
        : parentState === "indeterminate"
          ? "on"
          : "off",
    );
  }}
/>
```

## Properties

### Checkbox Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `state` (`checked` alias) | `ToggleableState` (`"on" \| "off" \| "indeterminate"`) | The current state of the Checkbox (On, Off, or Indeterminate) | `"off"` (or from `checked`) | `-` | Yes |
| `onClick` (`onCheckedChange` alias) | `() => void` | Callback when the Checkbox is clicked; `undefined` = non-interactive | `undefined` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the Checkbox | `undefined` | `Modifier` | No |
| `colors` | `CheckboxColors` | Color configuration for the Checkbox | `CheckboxDefaults.checkboxColors()` | `CheckboxDefaults.checkboxColors()` | No |
| `enabled` (`disabled` alias) | `boolean` | Whether the Checkbox is interactive | `true` | `true` | No |

### CheckboxDefaults Object

The `CheckboxDefaults` object provides default color configurations for the `Checkbox` component.

#### Methods

| Method Name | Type | Description |
| :--- | :--- | :--- |
| `checkboxColors()` | `CheckboxColors` | Creates default color config for checkbox |

### CheckboxColors Class

| Property Name | Type | Description | Default Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `checkedForegroundColor` | `string` | Foreground color when checked (checkmark) | `"var(--miuix-on-primary)"` | `MiuixTheme.colorScheme.onPrimary` |
| `uncheckedForegroundColor` | `string` | Foreground color when unchecked | `"var(--miuix-secondary)"` | `MiuixTheme.colorScheme.secondary` |
| `disabledCheckedForegroundColor` | `string` | Foreground color when disabled and checked | `"var(--miuix-disabled-on-primary)"` | `MiuixTheme.colorScheme.disabledOnPrimary` |
| `disabledUncheckedForegroundColor` | `string` | Foreground color when disabled and unchecked | `"var(--miuix-disabled-on-primary)"` | `MiuixTheme.colorScheme.disabledOnPrimary` |
| `checkedBackgroundColor` | `string` | Background color when checked | `"var(--miuix-primary)"` | `MiuixTheme.colorScheme.primary` |
| `uncheckedBackgroundColor` | `string` | Background color when unchecked | `"var(--miuix-secondary)"` | `MiuixTheme.colorScheme.secondary` |
| `disabledCheckedBackgroundColor` | `string` | Background color when disabled and checked | `"var(--miuix-disabled-primary)"` | `MiuixTheme.colorScheme.disabledPrimary` |
| `disabledUncheckedBackgroundColor` | `string` | Background color when disabled and unchecked | `"var(--miuix-disabled-secondary)"` | `MiuixTheme.colorScheme.disabledSecondary` |

> The indeterminate state shares the same colors as the checked state.

## Advanced Usage

### Custom Colors

```tsx
const [state, setState] = useState<ToggleableState>("off");

<Checkbox
  state={state}
  onClick={() => setState(state === "on" ? "off" : "on")}
  colors={CheckboxDefaults.checkboxColors({
    checkedBackgroundColor: "red",
    checkedForegroundColor: "white",
  })}
/>
```

### Parent-Child Checkboxes (Indeterminate Pattern)

```tsx
const [childStates, setChildStates] = useState([false, true, false]);
const parentState: ToggleableState = childStates.every(Boolean)
  ? "on"
  : childStates.every((v) => !v)
    ? "off"
    : "indeterminate";

<div className="flex flex-col gap-2">
  <Checkbox
    state={parentState}
    onClick={() => {
      const newValue = parentState !== "on";
      setChildStates(childStates.map(() => newValue));
    }}
  />
  {childStates.map((checked, index) => (
    <Checkbox
      key={index}
      state={checked ? "on" : "off"}
      onClick={() =>
        setChildStates(childStates.map((v, i) => (i === index ? !v : v)))
      }
    />
  ))}
</div>
```

### Using with Text

```tsx
const [state, setState] = useState<ToggleableState>("off");

<div className="flex items-center gap-2 p-4">
  <Checkbox
    state={state}
    onClick={() => setState(state === "on" ? "off" : "on")}
  />
  <Text text="Accept Terms and Privacy Policy" />
</div>
```

### Using in Lists

```tsx
const options = ["Option A", "Option B", "Option C"];
const [checkedStates, setCheckedStates] = useState([false, true, false]);

<div className="flex flex-col">
  {options.map((option, index) => (
    <div key={option} className="flex items-center gap-2 p-4">
      <Checkbox
        state={checkedStates[index] ? "on" : "off"}
        onClick={() =>
          setCheckedStates(checkedStates.map((v, i) => (i === index ? !v : v)))
        }
      />
      <Text text={option} />
    </div>
  ))}
</div>
```
