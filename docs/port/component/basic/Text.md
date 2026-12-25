# Text

`Text` component is a basic text component in Miuix, used to display text content. It supports customizing various text styles, alignment, and decoration effects.

> **Sample Preview:** [Upstream `Text` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/text) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { Text, MiuixTextStyles } from "miuix-web";
```

## Basic Usage

The simplest text display:

```tsx
<Text text="This is a basic text" />
```

## Text Styles

Miuix provides multiple predefined text styles:

```tsx
<Text text="Title Text" style={MiuixTextStyles.headline1} />
<Text text="Subtitle Text" style={MiuixTextStyles.subtitle} />
<Text text="Summary Text" style={MiuixTextStyles.body2} />
<Text text="Main Text" style={MiuixTextStyles.main} />
```

## Text Color

```tsx
<Text text="Default Color Text" color="var(--miuix-on-background)" />
<Text text="Primary Color Text" color="var(--miuix-primary)" />
<Text text="Secondary Text" color="var(--miuix-on-surface-container-variant)" />
```

## Properties

### Text Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `text` / `children` | `string` / `React.ReactNode` | The text content to display | `undefined` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifiers applied to the text | `undefined` | `Modifier` | No |
| `color` | `string` | Text color | `undefined` (inherits) | `Color.Unspecified` | No |
| `autoSize` | — | Auto-sizing behavior for text | Omitted (CSS `clamp()` if needed) | `null` | No |
| `fontSize` | `string \| number` | Text size | `undefined` (from `style`/`variant`) | `TextUnit.Unspecified` | No |
| `fontStyle` | `React.CSSProperties["fontStyle"]` | Text font style (e.g., `"italic"`) | `undefined` | `null` | No |
| `fontWeight` | `React.CSSProperties["fontWeight"]` | Text font weight | `undefined` | `null` | No |
| `fontFamily` | `string` | Text font family | `undefined` | `null` | No |
| `letterSpacing` | `string \| number` | Letter spacing | `undefined` | `TextUnit.Unspecified` | No |
| `textDecoration` | `React.CSSProperties["textDecoration"]` | Text decoration (e.g., `"underline"`) | `undefined` | `null` | No |
| `textAlign` | `React.CSSProperties["textAlign"]` | Text alignment | `undefined` | `null` | No |
| `lineHeight` | `string \| number` | Line height | `undefined` | `TextUnit.Unspecified` | No |
| `overflow` | `"clip" \| "ellipsis"` | Text overflow handling | `"clip"` | `TextOverflow.Clip` | No |
| `softWrap` | `boolean` | Whether to wrap text automatically | `true` | `true` | No |
| `maxLines` | `number` | Maximum number of lines | `undefined` (`Infinity`) | `Int.MAX_VALUE` | No |
| `minLines` | `number` | Minimum number of lines | `1` | `1` | No |
| `onTextLayout` | `(el: HTMLElement \| null) => void` | Callback after layout | `undefined` | `null` | No |
| `style` / `variant` | `TextStyleConfig` / `MiuixTextVariant` | Text style | `MiuixTextStyles.main` | `MiuixTheme.textStyles.main` | No |

## Advanced Usage

### Multi-line Text Truncation

```tsx
<Text
  text="This is a very long text that will be truncated and show ellipsis when there is not enough space. This is useful for displaying long content summaries."
  maxLines={2}
  overflow="ellipsis"
/>
```

### Text Decoration

```tsx
<Text text="Underlined Text" textDecoration="underline" />
<Text text="Strikethrough Text" textDecoration="line-through" />
```

### Rich Text Mixing

```tsx
<Text>
  <span style={{ color: "var(--miuix-primary)" }}>Miuix </span>
  <span style={{ fontWeight: 700 }}>UI Library</span>
  , this is a piece of rich text
</Text>
```

### Auto-sizing Text

Automatically fit text within available space (upstream uses `TextAutoSize`; on Web, use CSS `clamp()` via `fontSize`):

```tsx
<Text text="Adaptive text" fontSize="clamp(12px, 2.5vw, 17px)" />
```

### Frequently Changing Color

In upstream Compose, both `Text(String, ...)` and `Text(AnnotatedString, ...)` have a companion overload that takes a `ColorProducer` instead of a `Color`:

```kotlin
fun Text(text: String, color: ColorProducer, modifier: Modifier = Modifier, ...)
fun Text(text: AnnotatedString, color: ColorProducer, modifier: Modifier = Modifier, ...)
```

All other parameters are identical to the tables above. The producer is read directly during draw, so when the text color changes on every frame (animations, scroll listeners, gesture-driven values), the `Text` itself is not recomposed. On Web, update a CSS custom property or inline `style.color` directly:

```tsx
const [ratio, setRatio] = useState(0);

<Text
  text="Scroll-tinted text"
  color={`color-mix(in srgb, var(--miuix-primary) ${Math.round(ratio * 100)}%, var(--miuix-on-surface))`}
/>
```

### Clickable Links

Use inline anchor elements inside `Text` to create clickable links (upstream uses `AnnotatedString` with `LinkAnnotation`):

```tsx
<Text>
  Visit{" "}
  <a
    href="https://compose-miuix-ui.github.io/miuix/"
    style={{ color: "var(--miuix-primary)", fontWeight: 700 }}
  >
    Miuix Docs
  </a>
</Text>
```
