# ColorPalette

`ColorPalette` generates seven rows of HSV swatches by default, with 12 hue columns and an optional grayscale column. The grid fills the available width and grows up to 180.dp tall. The white selection ring has a maximum outer radius of 10.dp and scales down for smaller swatches. The component includes an alpha slider and a color preview.

> **Sample Preview:** [Upstream `ColorPalette` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/colorpalette) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { ColorPalette } from "miuix-web";
```

## Basic Usage

```tsx
const [selectedColor, setSelectedColor] = useState("#FF0000");

<ColorPalette
  color={selectedColor}
  onColorChanged={(newColor) => {
    setSelectedColor(newColor);
  }}
/>
```

## Component Variants

### Without Color Preview

Hide the preview panel at the top by setting `showPreview` to `false`:

```tsx
<ColorPalette
  color={selected}
  onColorChanged={(newColor) => {
    setSelected(newColor);
  }}
  showPreview={false}
/>
```

### Customize Grid Density

You can change the number of rows and hue columns, and toggle the gray column at the right:

```tsx
<ColorPalette
  color={selected}
  onColorChanged={(newColor) => {
    setSelected(newColor);
  }}
  rows={9}
  hueColumns={18}
  includeGrayColumn={false}
/>
```

### Customize the Grid Corners

Set `cornerRadius` to change the outer corners of the grid.

```tsx
<ColorPalette
  color={selected}
  onColorChanged={(newColor) => {
    setSelected(newColor);
  }}
  cornerRadius={20}
/>
```

> Note: The alpha slider is built in on upstream and currently cannot be hidden.

## Properties

| Property          | Type                      | Description                                        | Default Value (Web) | Upstream Value | Required |
| ----------------- | ------------------------- | -------------------------------------------------- | ------------------- | -------------- | -------- |
| color             | `string`                  | Current color                                      | `-`                 | `-`            | Yes      |
| onColorChanged    | `(color: string) => void` | Callback when selection changes                    | `-`                 | `-`            | Yes      |
| rows              | `number`                  | Grid rows, from lighter swatches to darker swatches | `7`                | `7`            | No       |
| hueColumns        | `number`                  | Number of hue columns                              | `12`                | `12`           | No       |
| includeGrayColumn | `boolean`                 | Whether to show the gray column at the right       | `true`              | `true`         | No       |
| showPreview       | `boolean`                 | Whether to show the color preview panel            | `true`              | `true`         | No       |
| cornerRadius      | `number`                  | Palette corner radius                              | `16` (`16px`)       | `16.dp`        | No       |
| swatches          | `string[]`                | Optional custom swatch list                        | `undefined`         | `-` (web convenience) | No |
| className         | `string`                  | CSS classes for the component                      | `undefined`         | `Modifier`     | No       |
| style             | `CSSProperties`           | Inline styles for the component                    | `undefined`         | `Modifier`     | No       |

## Advanced Usage

### Using in Forms

Combine with other inputs to build a simple color form. The read-only HEX field displays the selected RGB color without its alpha channel.

```tsx
const [currentColor, setCurrentColor] = useState("#2196F3");

<Surface>
  <div className="flex w-full flex-col p-4">
    <Text style={{ fontSize: 20, fontWeight: 600 }}>Select Color</Text>
    <div className="h-4" />
    <ColorPalette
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

Use `ColorPalette` in a dialog to select a color:

```tsx
const [showColorDialog, setShowColorDialog] = useState(false);
const [selectedColor, setSelectedColor] = useState("#2196F3");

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
      <ColorPalette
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
