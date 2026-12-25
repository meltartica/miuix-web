# ArrowPreference

`ArrowPreference` is a directional indicator component in Miuix, typically used for navigation or displaying additional content. It provides a title, summary, and right arrow icon with click interaction support, commonly used in settings, menu items, or list items.

> **Sample Preview:** [Upstream `ArrowPreference` Live Demo](https://compose-miuix-ui.github.io/miuix/components/extended/arrowpreference) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { ArrowPreference, ArrowPreferenceDefaults } from "miuix-web";
```

## Basic Usage

The ArrowPreference component provides basic click navigation functionality:

```tsx
<ArrowPreference
  title="Setting Item"
  onClick={() => { /* Handle click event */ }}
/>
```

## Arrow with Summary

```tsx
<ArrowPreference
  title="Wireless Network"
  summary="Connected to WIFI-HOME"
  onClick={() => { /* Handle click event */ }}
/>
```

## Component States

### Disabled State

```tsx
<ArrowPreference
  title="Disabled Item"
  summary="This item is currently unavailable"
  enabled={false}
  onClick={() => { /* Won't be triggered */ }}
/>
```

### Hold Down State

ArrowPreference supports controlling the hold-down state through the `holdDownState` parameter, typically used for visual feedback when displaying popup dialogs:

```tsx
const [showDialog, setShowDialog] = useState(false);

<Scaffold>
  <ArrowPreference
    title="Open Dialog"
    summary="Click to show dialog"
    onClick={() => setShowDialog(true)}
    holdDownState={showDialog}
  />
  {/* Define dialog elsewhere */}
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

### ArrowPreference Properties

| Property Name | Type                   | Description                      | Default Value (Web)                       | Upstream Value                        | Required |
| ------------- | ---------------------- | -------------------------------- | ----------------------------------------- | ------------------------------------- | -------- |
| title         | `string`               | Arrow item title                 | `-`                                       | `-`                                   | Yes      |
| titleColor    | `BasicComponentColors` | Title text color configuration   | `BasicComponentDefaults.titleColor()`     | `BasicComponentDefaults.titleColor()` | No       |
| summary       | `string`               | Arrow item summary description   | `undefined`                               | `null`                                | No       |
| summaryColor  | `BasicComponentColors` | Summary text color configuration | `BasicComponentDefaults.summaryColor()`   | `BasicComponentDefaults.summaryColor()` | No     |
| startAction   | `ReactNode`            | Custom start side content        | `undefined`                               | `null`                                | No       |
| endActions    | `ReactNode`            | Custom end side content (slot)   | `undefined`                               | `{}`                                  | No       |
| bottomAction  | `ReactNode`            | Custom bottom content            | `undefined`                               | `null`                                | No       |
| insideMargin  | `CSSProperties["padding"]` | Internal content padding     | `BasicComponentDefaults.InsideMargin`     | `BasicComponentDefaults.InsideMargin` | No       |
| onClick       | `() => void`           | Callback triggered on click      | `undefined`                               | `null`                                | No       |
| holdDownState | `boolean`              | Whether component is held down   | `false`                                   | `false`                               | No       |
| enabled       | `boolean`              | Whether component is interactive | `true`                                    | `true`                                | No       |
| href          | `string`               | Optional external link URL       | `undefined`                               | `-` (web convenience)                 | No       |
| className     | `string`               | CSS classes applied to component | `undefined`                               | `Modifier`                            | No       |
| style         | `CSSProperties`        | Inline styles applied to component | `undefined`                             | `Modifier`                            | No       |

### ArrowPreferenceDefaults Object

The ArrowPreferenceDefaults object provides default color configuration for the trailing arrow icon.

#### ArrowPreferenceDefaults Methods

| Method Name       | Type              | Description                                         |
| ----------------- | ----------------- | --------------------------------------------------- |
| `endActionColors` | `EndActionColors` | Returns tint colors used by the trailing arrow icon |

### Arrow Tint

- The trailing arrow icon is always shown and tinted automatically.
- Tint uses `var(--miuix-on-surface-variant-actions)` (`MiuixTheme.colorScheme.onSurfaceVariantActions`) when `enabled = true`.
- Tint uses `var(--miuix-disabled-on-secondary-variant)` (`MiuixTheme.colorScheme.disabledOnSecondaryVariant`) when `enabled = false`.

## Advanced Usage

### With Start Icon

```tsx
<ArrowPreference
  title="Personal Information"
  summary="View and edit your profile"
  startAction={
    <Icon
      symbol={MiuixIcons.Contacts}
      contentDescription="Personal Icon"
      tint="var(--miuix-on-background)"
      className="pr-4"
    />
  }
  onClick={() => { /* Handle click event */ }}
/>
```

### With End Actions

```tsx
<ArrowPreference
  title="Storage Space"
  summary="Manage app storage space"
  endActions={<Text>12.5 GB</Text>}
  onClick={() => { /* Handle click event */ }}
/>
```

### Using with Dialog

```tsx
const [showDialog, setShowDialog] = useState(false);
const [language, setLanguage] = useState("Simplified Chinese");

<Scaffold>
  <ArrowPreference
    title="Language Settings"
    summary="Select app display language"
    endActions={<Text>{language}</Text>}
    onClick={() => setShowDialog(true)}
    holdDownState={showDialog}
  />
  <OverlayDialog
    title="Select Language"
    show={showDialog}
    onDismissRequest={() => setShowDialog(false)}
  >
    {/* Dialog content */}
    <Card>
      <ArrowPreference
        title="Simplified Chinese"
        onClick={() => {
          setLanguage("Simplified Chinese");
          setShowDialog(false);
        }}
      />
      <ArrowPreference
        title="English"
        onClick={() => {
          setLanguage("English");
          setShowDialog(false);
        }}
      />
    </Card>
    <div className="flex justify-between">
      <TextButton
        text="Cancel"
        onClick={() => setShowDialog(false)}
        className="flex-1 pt-2"
      />
    </div>
  </OverlayDialog>
</Scaffold>
```
