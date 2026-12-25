# ColorPicker

`ColorPicker` is a color selection component in Miuix that allows users to pick colors by adjusting hue, saturation, brightness, and transparency. The component provides an intuitive slider interface with haptic feedback and real-time color preview.

> **Sample Preview:** [Upstream `ColorPicker` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/colorpicker) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import {
  ColorPicker,
  ColorSpace,
  HsvHueSlider,
  HsvSaturationSlider,
  HsvValueSlider,
  HsvAlphaSlider,
} from "miuix-web";
```

## Basic Usage

The ColorPicker component enables users to select custom colors:

```tsx
const [selectedColor, setSelectedColor] = useState("#FF0000");

<ColorPicker
  color={selectedColor}
  onColorChanged={(newColor) => {
    setSelectedColor(newColor);
  }}
/>
```

## Component Variants

### Without Color Preview

By default, ColorPicker displays a preview of the currently selected color. If you don't want to show the default color preview, set `showPreview` to `false`:

```tsx
<ColorPicker
  color="#0000FF"
  onColorChanged={() => { /* Handle color change */ }}
  showPreview={false}
/>
```

## Haptic Feedback

ColorPicker supports haptic feedback, which can be customized using the `hapticEffect` parameter. See [Slider](./Slider.md#sliderhapticeffect) for details.

```tsx
<ColorPicker
  color="#00FF00"
  onColorChanged={() => { /* Handle color change */ }}
  hapticEffect="Step"
/>
```

## Properties

### ColorPicker Properties

| Property Name  | Type                      | Description                   | Default Value (Web) | Upstream Value                       | Required |
| -------------- | ------------------------- | ----------------------------- | ------------------- | ------------------------------------ | -------- |
| color          | `string`                  | Current color                 | `-`                 | `-`                                  | Yes      |
| onColorChanged | `(color: string) => void` | Callback for color changes    | `-`                 | `-`                                  | Yes      |
| showPreview    | `boolean`                 | Show color preview            | `true`              | `true`                               | No       |
| hapticEffect   | `SliderHapticEffect`      | Slider haptic feedback effect | `undefined`         | `SliderDefaults.DefaultHapticEffect` | No       |
| colorSpace     | `ColorSpace`              | Color space to use            | `"HSV"`             | `ColorSpace.HSV`                     | No       |
| label          | `string`                  | Custom color input row label  | `"Custom color"`    | `-` (web convenience)                | No       |
| className      | `string`                  | CSS classes for the component | `undefined`         | `Modifier`                           | No       |
| style          | `CSSProperties`           | Inline styles for the component | `undefined`       | `Modifier`                           | No       |

## Individual Slider Components

The HSV color space exposes four sliders that can be used independently. Other color spaces have their own slider families — see [Other Color Space Sliders](#other-color-space-sliders).

### HsvHueSlider

```tsx
const [hue, setHue] = useState(0);

<HsvHueSlider
  currentHue={hue}
  onHueChanged={(newHue) => {
    setHue(newHue * 360);
  }}
/>
```

### HsvSaturationSlider

```tsx
const [saturation, setSaturation] = useState(0.5);

<HsvSaturationSlider
  currentHue={180} // Current hue
  currentSaturation={saturation}
  onSaturationChanged={(newSaturation) => {
    setSaturation(newSaturation);
  }}
/>
```

### HsvValueSlider

```tsx
const [value, setValue] = useState(0.5);

<HsvValueSlider
  currentHue={180} // Current hue
  currentSaturation={0.5} // Current saturation
  currentValue={value}
  onValueChanged={(newValue) => {
    setValue(newValue);
  }}
/>
```

### HsvAlphaSlider

```tsx
const [alpha, setAlpha] = useState(1);

<HsvAlphaSlider
  currentHue={180} // Current hue
  currentSaturation={0.5} // Current saturation
  currentValue={0.5} // Current value
  currentAlpha={alpha}
  onAlphaChanged={(newAlpha) => {
    setAlpha(newAlpha);
  }}
/>
```

### Other Color Space Sliders

In addition to the HSV-family sliders above, each color space `ColorPicker` supports has its own set of standalone sliders on upstream:

| Color space | Sliders |
| ----------- | ------- |
| OkHSV       | `OkHsvHueSlider`, `OkHsvSaturationSlider`, `OkHsvValueSlider`, `OkHsvAlphaSlider` |
| OkLCH       | `OkLchLightnessSlider`, `OkLchChromaSlider`, `OkLchHueSlider`, `OkLchAlphaSlider` |
| OkLab       | `OkLabLightnessSlider`, `OkLabAChannelSlider`, `OkLabBChannelSlider`, `OkLabAlphaSlider` |

The parameter shapes mirror their HSV counterparts (current value(s) and an `on*Changed` callback, plus an optional `hapticEffect`); refer to the source KDoc for the exact parameter list of each.

## Advanced Usage

### Color Spaces

ColorPicker supports multiple color spaces via `colorSpace`:

- `ColorSpace.HSV` — classic HSV sliders (Hue, Saturation, Value, Alpha).
- `ColorSpace.OKHSV` — perceptual HSV variant based on OkLCH, more uniform hue steps.
- `ColorSpace.OKLAB` — OkLab sliders (Lightness, a, b, Alpha) for perceptual editing.
- `ColorSpace.OKLCH` — OkLCH sliders (Lightness, Chroma, Hue, Alpha). Chroma is clamped to typical sRGB gamut.

Example: use the OKLCH color space

```tsx
<ColorPicker
  color="#4CAF50"
  onColorChanged={() => { /* Handle color change */ }}
  colorSpace={ColorSpace.OKLCH}
/>
```

### Using in Forms

Combine with other input controls to create a color selection form. The read-only HEX field displays the selected RGB color without its alpha channel.

```tsx
const [currentColor, setCurrentColor] = useState("#FF0000");

<Surface>
  <div className="flex w-full flex-col p-4">
    <Text style={{ fontSize: 20, fontWeight: 600 }}>Select Color</Text>
    <div className="h-4" />
    <ColorPicker
      color={currentColor}
      onColorChanged={(c) => setCurrentColor(c)}
    />
    <div className="h-4" />
    <TextField
      value={currentColor.toUpperCase()}
      onValueChange={() => {}}
      readOnly={true}
      label="Hex Value"
      className="w-full"
    />
  </div>
</Surface>
```

### Using with Dialog

Use ColorPicker in a dialog to create a color selector:

```tsx
const [showColorDialog, setShowColorDialog] = useState(false);
const [selectedColor, setSelectedColor] = useState("#FF0000");

<Scaffold>
  <TextButton
    text="Select Color"
    onClick={() => setShowColorDialog(true)}
  />
  <OverlayDialog
    title="Select Color"
    show={showColorDialog}
    onDismissRequest={() => setShowColorDialog(false)} // Close dialog
  >
    <div className="flex flex-col">
      <ColorPicker
        color={selectedColor}
        onColorChanged={setSelectedColor}
      />
      <div className="h-4" />
      <div className="flex w-full gap-2">
        <TextButton
          className="flex-1"
          text="Cancel"
          onClick={() => setShowColorDialog(false)} // Close dialog
        />
        <TextButton
          className="flex-1"
          text="Confirm"
          colors={ButtonDefaults.textButtonColorsPrimary()} // Use theme color
          onClick={() => {
            setShowColorDialog(false);
            // Handle confirmation logic
          }}
        />
      </div>
    </div>
  </OverlayDialog>
</Scaffold>
```
