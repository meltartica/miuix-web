# FloatingToolbar

`FloatingToolbar` is a floating toolbar component in Miuix that renders its content within a container with a rounded background, arranged either horizontally or vertically. The actual placement on the screen is handled by the parent component, typically `Scaffold`.

This component is usually used in conjunction with `Scaffold`, placed in a specific position on the page to provide quick actions or display information.

> **Sample Preview:** [Upstream `FloatingToolbar` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/floatingtoolbar) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import {
  FloatingToolbar,
  FloatingToolbarDefaults,
  ToolbarPosition,
  IconButton,
  Icon,
  MiuixIcons,
} from "miuix-web";
```

## Basic Usage

```tsx
<Scaffold
  floatingToolbar={
    <FloatingToolbar>
      <div className="flex items-center gap-2 p-2">
        <IconButton onClick={() => { /* Action 1 */ }}>
          <Icon symbol={MiuixIcons.Edit} contentDescription="Edit" />
        </IconButton>
        <IconButton onClick={() => { /* Action 2 */ }}>
          <Icon symbol={MiuixIcons.Delete} contentDescription="Delete" />
        </IconButton>
      </div>
    </FloatingToolbar>
  }
  floatingToolbarPosition={ToolbarPosition.BottomCenter} // Set the position
>
  {(padding) => <Content padding={padding} />}
</Scaffold>
```

## Properties

### FloatingToolbar Properties

| Parameter Name  | Type                          | Description                                           | Default Value (Web)                                | Upstream Value                                   | Required |
| --------------- | ----------------------------- | ----------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------ | -------- |
| children        | `ReactNode`                   | Content area of the toolbar                           | `-`                                                | `-`                                              | Yes      |
| color           | `string`                      | Background color of the toolbar                       | `FloatingToolbarDefaults.defaultColor()` (`var(--miuix-surface-container)`) | `FloatingToolbarDefaults.defaultColor()` | No |
| cornerRadius    | `number`                      | Corner radius of the toolbar                          | `FloatingToolbarDefaults.CornerRadius` (`50`)      | `FloatingToolbarDefaults.CornerRadius` (`50.dp`) | No       |
| outSidePadding  | `string`                      | Padding outside the toolbar                           | `FloatingToolbarDefaults.OutSidePadding` (`"8px 12px"`) | `FloatingToolbarDefaults.OutSidePadding` (`PaddingValues(12.dp, 8.dp)`) | No |
| shadowElevation | `number`                      | The shadow elevation of the toolbar                   | `4`                                                | `4.dp`                                           | No       |
| showDivider     | `boolean`                     | Show divider line around the toolbar                  | `false`                                            | `false`                                          | No       |
| orientation     | `"horizontal" \| "vertical"`  | Layout orientation convenience prop                   | `"horizontal"`                                     | `-` (web convenience)                            | No       |
| className       | `string`                      | Additional CSS classes applied to the toolbar         | `undefined`                                        | `Modifier`                                       | No       |
| style           | `CSSProperties`               | Inline styles applied to the toolbar                  | `undefined`                                        | `Modifier`                                       | No       |

### FloatingToolbarDefaults Object

| Member Name      | Type         | Description                                     | Value (Web)                           | Upstream Value                                                |
| ---------------- | ------------ | ----------------------------------------------- | ------------------------------------- | ------------------------------------------------------------- |
| `CornerRadius`   | `number`     | Default corner radius                           | `50` (`50px`)                         | `50.dp`                                                       |
| `OutSidePadding` | `string`     | Default outside padding                         | `"8px 12px"`                          | `PaddingValues(12.dp, 8.dp)`                                  |
| `defaultColor()` | `() => string` | Default background color                      | `() => "var(--miuix-surface-container)"` | `MiuixTheme.colorScheme.surfaceContainer`                  |

### ToolbarPosition (for Scaffold)

Please refer to the `ToolbarPosition` options in the [Scaffold](./Scaffold.md#toolbarposition-options) documentation.

## Advanced Usage

### Custom Styles

```tsx
<FloatingToolbar
  color="var(--miuix-primary-container)"
  cornerRadius={16}
  outSidePadding="24px"
  showDivider={false}
>
  <div className="flex items-center gap-2 p-2">
    <IconButton onClick={() => { /* Action 1 */ }}>
      <Icon
        symbol={MiuixIcons.Edit}
        contentDescription="Edit"
        tint="var(--miuix-on-primary-container)"
      />
    </IconButton>
    <IconButton onClick={() => { /* Action 2 */ }}>
      <Icon
        symbol={MiuixIcons.Delete}
        contentDescription="Delete"
        tint="var(--miuix-on-primary-container)"
      />
    </IconButton>
  </div>
</FloatingToolbar>
```

### Vertically Arranged Content

```tsx
<FloatingToolbar orientation="vertical">
  <div className="flex flex-col items-center gap-2 py-2">
    <IconButton onClick={() => { /* Action 1 */ }}>
      <Icon symbol={MiuixIcons.Edit} contentDescription="Edit" />
    </IconButton>
    <IconButton onClick={() => { /* Action 2 */ }}>
      <Icon symbol={MiuixIcons.Delete} contentDescription="Delete" />
    </IconButton>
  </div>
</FloatingToolbar>
```

### Changing Position with Scaffold

```tsx
<Scaffold
  floatingToolbar={
    <FloatingToolbar>
      {/* toolbar content */}
    </FloatingToolbar>
  }
  floatingToolbarPosition={ToolbarPosition.CenterEnd} // Place centered on the right edge
>
  {(padding) => <Content padding={padding} />}
</Scaffold>
```
