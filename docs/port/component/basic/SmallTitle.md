# SmallTitle

`SmallTitle` is a basic title component in Miuix used to create small-sized title text. It follows Miuix's design style with preset font size, weight, and padding.

> **Sample Preview:** [Upstream `SmallTitle` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/smalltitle) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { SmallTitle, SmallTitleDefaults } from "miuix-web";
```

## Basic Usage

`SmallTitle` component can be used to display small title text:

```tsx
<SmallTitle text="Small Title" />
```

## Customization

### Custom Color

```tsx
<SmallTitle text="Small Title with Custom Color" textColor="red" />
```

### Custom Padding

```tsx
<SmallTitle
  text="Small Title with Custom Padding"
  insideMargin="4px 16px"
/>
```

## Properties

### SmallTitle Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `text` | `string` | Text content to display | `undefined` (`children` alias supported) | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to component | `undefined` | `Modifier` | No |
| `textColor` | `string` | Title text color | `"var(--miuix-on-background-variant)"` | `MiuixTheme.colorScheme.onBackgroundVariant` | No |
| `insideMargin` | `string \| number` | Component internal padding | `SmallTitleDefaults.InsideMargin` (`"8px 28px"`) | `SmallTitleDefaults.InsideMargin` | No |

### SmallTitleDefaults Object

The `SmallTitleDefaults` object provides default values for `SmallTitle` components.

#### Constants

| Constant Name | Type | Description | Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `InsideMargin` | `string` | Component internal padding | `"8px 28px"` | `PaddingValues(28.dp, 8.dp)` |

## Advanced Usage

### Using with Other Components

```tsx
const [checked, setChecked] = useState(false);

<div>
  <SmallTitle text="Settings" />
  <Card className="mx-3 mb-3">
    <SwitchPreference
      title="Bluetooth"
      checked={checked}
      onCheckedChange={setChecked}
    />
  </Card>
  <HorizontalDivider className="mx-3" />
  <SmallTitle text="Advanced Settings" />
  {/* Other settings items */}
</div>
```

### Custom Styling

```tsx
<SmallTitle
  text="Fully Customized Style"
  className="w-full bg-gray-300"
  textColor="blue"
  insideMargin="12px 32px"
/>
```
