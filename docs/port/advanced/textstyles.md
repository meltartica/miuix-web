# Text Styles

This page documents all text styles provided by Miuix, based on the actual implementation.

> **Upstream Documentation:** [Text Styles](https://compose-miuix-ui.github.io/miuix/guide/textstyles) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Using Text Styles

- On Web, pass `variant="<name>"` to `<Text>` (or use `MiuixTextStyles.<name>` / `MiuixTheme.textStyles.<name>`).
- The color of all styles is set from `var(--miuix-on-background)` (`MiuixTheme.colorScheme.onBackground`) at runtime.

## Styles

| Style Name  | Size | Weight | Line Height |
| ----------- | ---- | ------ | ----------- |
| `main`      | 17sp | Normal | -           |
| `paragraph` | 17sp | Normal | 1.2em       |
| `body1`     | 16sp | Normal | -           |
| `body2`     | 14sp | Normal | -           |
| `button`    | 17sp | Normal | -           |
| `footnote1` | 13sp | Normal | -           |
| `footnote2` | 11sp | Normal | -           |
| `headline1` | 17sp | Normal | -           |
| `headline2` | 16sp | Normal | -           |
| `subtitle`  | 14sp | Bold   | -           |
| `title1`    | 32sp | Normal | -           |
| `title2`    | 24sp | Normal | -           |
| `title3`    | 20sp | Normal | -           |
| `title4`    | 18sp | Normal | -           |

## Usage

```tsx
<Text variant="title2">Title</Text>

<Text variant="body1">Body</Text>
```

## Customization

- On Web, pass custom `style` / `className` props to `<Text>`, or override `MiuixTextStyles`.
- On upstream Compose, override styles via `defaultTextStyles(...)` and pass to `MiuixTheme(textStyles = ...)`.
