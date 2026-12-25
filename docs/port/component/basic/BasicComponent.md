# BasicComponent

`BasicComponent` is a foundational standard component in Miuix. It provides customizable content areas on the start and end sides, along with a title and summary, making it suitable for building list items, settings items, and other UI elements.

This project builds upon it to provide some extended components, enabling developers to quickly create UI components that conform to design specifications. See the usage of Extended Components for details.

> **Sample Preview:** [Upstream `BasicComponent` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/basiccomponent) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { BasicComponent, BasicComponentDefaults } from "miuix-web";
```

## Basic Usage

The `BasicComponent` can be used to display title and summary information:

```tsx
<BasicComponent
  title="Setting Item Title"
  summary="This is the description text for the setting item"
/>
```

## Component Variants

### Clickable Component

```tsx
<BasicComponent
  title="Wi-Fi"
  summary="Connected to MIUI-WiFi"
  onClick={() => {
    /* Handle click event */
  }}
/>
```

### With Start Icon

```tsx
<BasicComponent
  title="Nickname"
  summary="A brief introduction"
  startAction={
    <SymbolIcon
      className="mr-4"
      symbol={MiuixIcons.Contacts}
      size={22}
    />
  }
  onClick={() => {
    /* Handle click event */
  }}
/>
```

### With End Actions

```tsx
const [isFlightMode, setIsFlightMode] = useState(false);

<BasicComponent
  title="Flight Mode"
  endActions={
    <Switch
      checked={isFlightMode}
      onCheckedChange={setIsFlightMode}
    />
  }
/>
```

### Custom Content Variant

In addition to the title and summary variant, `BasicComponent` also provides an overload that accepts custom content. This is useful when you want full control over the layout inside the component while still reusing the container and interactions:

```tsx
<BasicComponent
  startAction={
    <SymbolIcon
      className="mr-4"
      symbol={MiuixIcons.Contacts}
      size={22}
    />
  }
  endActions={<Text text="Details" />}
>
  <Text text="Custom Title" variant="headline1" />
  <Text text="Custom content description" variant="body2" />
</BasicComponent>
```

## Component States

### Disabled State

```tsx
<BasicComponent
  title="Mobile Network"
  summary="SIM card not inserted"
  enabled={false}
/>
```

## Properties

### BasicComponent Properties (title and summary variant)

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier for the component | `undefined` | `Modifier` | No |
| `title` | `string` | Title of the component | `undefined` | `null` | No |
| `titleColor` | `BasicComponentColors` | Title color configuration | `BasicComponentDefaults.titleColor()` | `BasicComponentDefaults.titleColor()` | No |
| `summary` | `string` | Summary of the component | `undefined` | `null` | No |
| `summaryColor` | `BasicComponentColors` | Summary color configuration | `BasicComponentDefaults.summaryColor()` | `BasicComponentDefaults.summaryColor()` | No |
| `startAction` | `React.ReactNode` | Content on the start side of the component | `undefined` | `null` | No |
| `endActions` | `React.ReactNode` | Content on the end side of the component | `undefined` | `null` | No |
| `bottomAction` | `React.ReactNode` | Content at the bottom of the component | `undefined` | `null` | No |
| `insideMargin` | `string \| number` | Internal padding of the component | `BasicComponentDefaults.InsideMargin` (`"16px"`) | `BasicComponentDefaults.InsideMargin` | No |
| `onClick` | `() => void` | Callback triggered when the component is clicked | `undefined` | `null` | No |
| `onClickLabel` | `string` | Accessibility label (`aria-label`) describing the click action | `undefined` | `null` | No |
| `role` | `React.AriaRole` | Semantic role for accessibility services | `undefined` (`"button"` when clickable) | `null` | No |
| `holdDownState` | `boolean` | Shows pressed feedback even without `onClick` | `false` | `false` | No |
| `enabled` | `boolean` | Whether the component is enabled | `true` | `true` | No |
| `interactionSource` | — | Interaction source of the component | Omitted (DOM/CSS hover & active) | `null` | No |

### BasicComponent Properties (custom content variant)

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier for the component | `undefined` | `Modifier` | No |
| `startAction` | `React.ReactNode` | Content on the start side of the component | `undefined` | `null` | No |
| `endActions` | `React.ReactNode` | Content on the end side of the component | `undefined` | `null` | No |
| `bottomAction` | `React.ReactNode` | Content at the bottom of the component | `undefined` | `null` | No |
| `insideMargin` | `string \| number` | Internal padding of the component | `BasicComponentDefaults.InsideMargin` (`"16px"`) | `BasicComponentDefaults.InsideMargin` | No |
| `onClick` | `() => void` | Callback triggered when the component is clicked | `undefined` | `null` | No |
| `onClickLabel` | `string` | Accessibility label (`aria-label`) describing the click action | `undefined` | `null` | No |
| `role` | `React.AriaRole` | Semantic role for accessibility services | `undefined` (`"button"` when clickable) | `null` | No |
| `holdDownState` | `boolean` | Shows pressed feedback even without `onClick` | `false` | `false` | No |
| `enabled` | `boolean` | Whether the component is enabled | `true` | `true` | No |
| `interactionSource` | — | Interaction source of the component | Omitted (DOM/CSS hover & active) | `null` | No |
| `content` / `children` | `React.ReactNode` | Custom content of the component | `undefined` | `-` | Yes |

### BasicComponentDefaults Object

The `BasicComponentDefaults` object provides default values and color configurations for the `BasicComponent`.

#### BasicComponentDefaults Constants

| Constant Name | Type | Description | Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `InsideMargin` | `string` | Internal padding of the component | `"16px"` | `PaddingValues(16.dp)` |

#### BasicComponentDefaults Methods

| Method Name | Type | Description |
| :--- | :--- | :--- |
| `titleColor()` | `BasicComponentColors` | Creates title color configuration |
| `summaryColor()` | `BasicComponentColors` | Creates summary color configuration |

### BasicComponentColors Class

Used to configure the color states of the component.

| Property Name | Type | Description | Default Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `color` | `string` | Color in normal state (`titleColor` / `summaryColor`) | `"var(--miuix-on-background)"` / `"var(--miuix-on-surface-variant-summary)"` | `MiuixTheme.colorScheme.onBackground` / `onSurfaceVariantSummary` |
| `disabledColor` | `string` | Color in disabled state | `"var(--miuix-disabled-on-secondary-variant)"` | `MiuixTheme.colorScheme.disabledOnSecondaryVariant` |

## Advanced Usage

### Complex Layout Component

```tsx
<BasicComponent
  title="Volume"
  summary="Media Volume: 70%"
  startAction={<SymbolIcon symbol={MiuixIcons.Play} size={22} />}
  endActions={
    <div className="flex items-center gap-2">
      <IconButton onClick={() => {}}><SymbolIcon symbol={MiuixIcons.Remove} /></IconButton>
      <Text text="70%" />
      <IconButton onClick={() => {}}><SymbolIcon symbol={MiuixIcons.Add} /></IconButton>
    </div>
  }
/>
```

### Custom Style Component

```tsx
<BasicComponent
  title="Custom Component"
  summary="Using custom colors"
  titleColor={{ color: "blue", disabledColor: "gray" }}
  summaryColor={{ color: "darkgray", disabledColor: "lightgray" }}
  insideMargin="12px 24px"
  onClick={() => {}}
/>
```

### Usage in a List

```tsx
const options = ["Option 1", "Option 2", "Option 3", "Option 4"];

<div>
  {options.map((option) => (
    <BasicComponent
      key={option}
      title={option}
      onClick={() => {}}
    />
  ))}
</div>
```
