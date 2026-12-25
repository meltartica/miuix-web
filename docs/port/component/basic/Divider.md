# Divider

`Divider` is a basic layout component in Miuix used to separate content in lists and layouts. It provides both horizontal and vertical divider styles.

> **Sample Preview:** [Upstream `Divider` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/divider) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import {
  HorizontalDivider, // Horizontal divider
  VerticalDivider,   // Vertical divider
  DividerDefaults,
} from "miuix-web";
```

## Basic Usage

### Horizontal Divider

Horizontal divider is used to separate vertically arranged content:

```tsx
<div className="flex flex-col">
  <Text>Content Above</Text>
  <HorizontalDivider />
  <Text>Content Below</Text>
</div>
```

### Vertical Divider

Vertical divider is used to separate horizontally arranged content:

```tsx
<div className="flex flex-row items-center">
  <Text>Left Content</Text>
  <VerticalDivider />
  <Text>Right Content</Text>
</div>
```

## Properties

### HorizontalDivider Properties

| Property Name | Type            | Description                     | Default Value (Web)            | Upstream Value                 | Required |
| ------------- | --------------- | ------------------------------- | ------------------------------ | ------------------------------ | -------- |
| thickness     | `number`        | Thickness of the divider        | `DividerDefaults.Thickness` (`0.75`) | `DividerDefaults.Thickness` | No |
| color         | `string`        | Color of the divider            | `DividerDefaults.DividerColor` (`var(--miuix-divider-line)`) | `DividerDefaults.DividerColor` | No |
| inset         | `number`        | Horizontal inset margin in px   | `0`                            | `-` (web convenience)          | No       |
| className     | `string`        | Additional CSS classes applied to the divider | `undefined`      | `Modifier`                     | No       |
| style         | `CSSProperties` | Inline styles applied to the divider | `undefined`               | `Modifier`                     | No       |

### VerticalDivider Properties

| Property Name | Type            | Description                     | Default Value (Web)            | Upstream Value                 | Required |
| ------------- | --------------- | ------------------------------- | ------------------------------ | ------------------------------ | -------- |
| thickness     | `number`        | Thickness of the divider        | `DividerDefaults.Thickness` (`0.75`) | `DividerDefaults.Thickness` | No |
| color         | `string`        | Color of the divider            | `DividerDefaults.DividerColor` (`var(--miuix-divider-line)`) | `DividerDefaults.DividerColor` | No |
| className     | `string`        | Additional CSS classes applied to the divider | `undefined`      | `Modifier`                     | No       |
| style         | `CSSProperties` | Inline styles applied to the divider | `undefined`               | `Modifier`                     | No       |

### DividerDefaults Object

The DividerDefaults object provides default values for the divider components.

#### Constants

| Constant Name | Type     | Description                  | Value (Web)                  | Upstream Value                     |
| ------------- | -------- | ---------------------------- | ---------------------------- | ---------------------------------- |
| `Thickness`   | `number` | Default thickness of divider | `0.75` (`0.75px`)            | `0.75.dp`                          |
| `DividerColor` | `string` | Default color of divider    | `"var(--miuix-divider-line)"` | `MiuixTheme.colorScheme.dividerLine` |

## Advanced Usage

### Custom Thickness Divider

```tsx
<div className="flex flex-col">
  <Text>Content Above</Text>
  <HorizontalDivider thickness={2} />
  <Text>Content Below</Text>
</div>
```

### Custom Color Divider

```tsx
<div className="flex flex-col">
  <Text>Content Above</Text>
  <HorizontalDivider color="red" />
  <Text>Content Below</Text>
</div>
```

### Divider with Padding

```tsx
<div className="flex flex-col">
  <Text>Content Above</Text>
  <HorizontalDivider inset={16} />
  <Text>Content Below</Text>
</div>
```

### Using Vertical Divider Between Buttons

```tsx
<div className="flex flex-row items-center justify-between">
  <Button onClick={() => { /* Handle click event */ }}>
    <Text>Cancel</Text>
  </Button>
  <VerticalDivider className="h-6" />
  <Button onClick={() => { /* Handle click event */ }}>
    <Text>Confirm</Text>
  </Button>
</div>
```
