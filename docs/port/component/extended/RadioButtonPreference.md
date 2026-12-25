# RadioButtonPreference

`RadioButtonPreference` is a radio button component in Miuix that provides a title, summary, and radio button control. It supports click interactions and is commonly used in single-select settings and selection lists. When an item is selected, its title and summary are tinted with the theme color.

> **Sample Preview:** [Upstream `RadioButtonPreference` Live Demo](https://compose-miuix-ui.github.io/miuix/components/extended/radiobuttonpreference) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import {
  RadioButtonPreference,
  RadioButtonPreferenceDefaults,
  RadioButtonLocation,
} from "miuix-web";
```

## Basic Usage

RadioButtonPreference is typically used within a mutually exclusive group, with each option placed in its own card:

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

## RadioButton with Summary

```tsx
const [selectedIndex, setSelectedIndex] = useState(0);

<RadioButtonPreference
  title="Option A"
  summary="Description for option A"
  selected={selectedIndex === 0}
  onClick={() => setSelectedIndex(0)}
/>
```

## Component States

### Disabled State

```tsx
<RadioButtonPreference
  title="Disabled RadioButton"
  summary="This radio button is currently unavailable"
  selected={true}
  onClick={() => {}}
  enabled={false}
/>
```

## Properties

### RadioButtonPreference Properties

| Property Name       | Type                          | Description                             | Default Value (Web)                                           | Upstream Value                                                | Required |
| ------------------- | ----------------------------- | --------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | -------- |
| title               | `string`                      | Title of the radio button item          | `-`                                                           | `-`                                                           | Yes      |
| selected            | `boolean`                     | Radio button selected state             | `-`                                                           | `-`                                                           | Yes      |
| onClick             | `() => void`                  | Callback when radio button is clicked   | `undefined`                                                   | `-` (Required)                                                | Yes      |
| summary             | `string`                      | Summary description                     | `undefined`                                                   | `null`                                                        | No       |
| colors              | `RadioButtonPreferenceColors` | Title and summary color configuration   | `RadioButtonPreferenceDefaults.radioButtonPreferenceColors()` | `RadioButtonPreferenceDefaults.radioButtonPreferenceColors()` | No       |
| radioButtonColors   | `RadioButtonColors`           | RadioButton control color configuration | `RadioButtonDefaults.radioButtonColors()`                     | `RadioButtonDefaults.radioButtonColors()`                     | No       |
| startAction         | `ReactNode`                   | Custom start content                    | `undefined`                                                   | `null`                                                        | No       |
| endActions          | `ReactNode`                   | Custom end content                      | `undefined`                                                   | `null`                                                        | No       |
| radioButtonLocation | `RadioButtonLocation`         | Radio button position (Start or End)    | `RadioButtonLocation.Start` (`"Start"`)                       | `RadioButtonLocation.Start`                                   | No       |
| bottomAction        | `ReactNode`                   | Custom bottom content                   | `undefined`                                                   | `null`                                                        | No       |
| insideMargin        | `CSSProperties["padding"]`    | Internal content padding                | `BasicComponentDefaults.InsideMargin`                         | `BasicComponentDefaults.InsideMargin`                         | No       |
| holdDownState       | `boolean`                     | Whether the component is held down      | `false`                                                       | `false`                                                       | No       |
| enabled             | `boolean`                     | Whether component is interactive        | `true`                                                        | `true`                                                        | No       |
| className           | `string`                      | CSS classes applied to component        | `undefined`                                                   | `Modifier`                                                    | No       |
| style               | `CSSProperties`               | Inline styles applied to component      | `undefined`                                                   | `Modifier`                                                    | No       |

### RadioButtonPreferenceDefaults Object

The RadioButtonPreferenceDefaults object provides default color configurations for the RadioButtonPreference component.

#### Methods

| Method Name                     | Type                          | Description                                         |
| ------------------------------- | ----------------------------- | --------------------------------------------------- |
| `radioButtonPreferenceColors()` | `RadioButtonPreferenceColors` | Creates default color config for title and summary |

### RadioButtonPreferenceColors Class

| Property Name        | Type                   | Description                    |
| -------------------- | ---------------------- | ------------------------------ |
| titleColor           | `BasicComponentColors` | Title text color               |
| selectedTitleColor   | `BasicComponentColors` | Title text color when selected |
| summaryColor         | `BasicComponentColors` | Summary text color             |
| selectedSummaryColor | `BasicComponentColors` | Summary text color when selected |

## Advanced Usage

### Custom Colors

```tsx
const [selected, setSelected] = useState(false);

<RadioButtonPreference
  title="Custom Colors"
  summary="RadioButton with custom colors"
  colors={RadioButtonPreferenceDefaults.radioButtonPreferenceColors({
    titleColor: BasicComponentDefaults.titleColor({
      color: "var(--miuix-primary)",
    }),
    summaryColor: BasicComponentDefaults.summaryColor({
      color: "var(--miuix-secondary)",
    }),
  })}
  selected={selected}
  onClick={() => setSelected(!selected)}
  radioButtonColors={RadioButtonDefaults.radioButtonColors({
    selectedColor: "red",
  })}
/>
```

### Using with Dialog

```tsx
const [showDialog, setShowDialog] = useState(false);
const [selectedTheme, setSelectedTheme] = useState(0);
const themes = ["Light", "Dark", "System"];

<Scaffold>
  <ArrowPreference
    title="Theme Settings"
    onClick={() => setShowDialog(true)}
    holdDownState={showDialog}
  />

  <OverlayDialog
    title="Theme Settings"
    show={showDialog}
    onDismissRequest={() => setShowDialog(false)}
  >
    <Card>
      {themes.map((theme, index) => (
        <RadioButtonPreference
          key={theme}
          title={theme}
          selected={selectedTheme === index}
          onClick={() => setSelectedTheme(index)}
        />
      ))}
    </Card>

    <div className="flex justify-between gap-4 pt-3">
      <TextButton
        text="Cancel"
        onClick={() => setShowDialog(false)}
        className="flex-1"
      />
      <TextButton
        text="Confirm"
        onClick={() => setShowDialog(false)}
        className="flex-1"
        colors={ButtonDefaults.textButtonColorsPrimary()}
      />
    </div>
  </OverlayDialog>
</Scaffold>
```
