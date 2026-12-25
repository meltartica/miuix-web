# Snackbar

`Snackbar` is a lightweight feedback component in Miuix used to display brief messages at the bottom of the screen. It can optionally provide actions such as “Undo” and supports different display durations.

> **Sample Preview:** [Upstream `Snackbar` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/snackbar) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import {
  Snackbar,
  SnackbarHost,
  SnackbarDefaults,
  useSnackbarHostState,
  type SnackbarData,
  type SnackbarDuration,
  type SnackbarResult,
} from "miuix-web";
```

## Basic Usage

The `Snackbar` is usually used together with `Scaffold`. Create a `SnackbarHostState` via `useSnackbarHostState()`, pass it to `SnackbarHost`, and call `showSnackbar` to display messages:

```tsx
const snackbarHostState = useSnackbarHostState();

<Scaffold snackbarHost={<SnackbarHost state={snackbarHostState} />}>
  <div className="p-4">
    <TextButton
      text="Show message"
      onClick={() => snackbarHostState.showSnackbar("This is a short message")}
    />
  </div>
</Scaffold>
```

## SnackbarHostState and showSnackbar

`SnackbarHostState` manages the visible Snackbar message.

### showSnackbar

```ts
showSnackbar(
  options:
    | string
    | {
        message: string;
        actionLabel?: string;
        withDismissAction?: boolean;
        duration?: SnackbarDuration;
      }
): Promise<SnackbarResult>
```

| Parameter Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `message` | `string` | Text shown in the Snackbar | `-` | `-` | Yes |
| `actionLabel` | `string` | Optional label for the action button | `undefined` | `null` | No |
| `withDismissAction` | `boolean` | Whether to show a dismiss icon | `false` | `false` | No |
| `duration` | `SnackbarDuration` | Duration that the Snackbar stays visible | `"short"` | `SnackbarDuration.Short` | No |

The returned `Promise<SnackbarResult>` resolves to `"dismissed"` or `"actionPerformed"`, indicating whether the Snackbar was dismissed or the action was performed.

### Getting the oldest or newest Snackbar

```tsx
snackbarHostState.newestSnackbarData
snackbarHostState.oldestSnackbarData
```

These helpers allow you to manually dismiss the newest or oldest visible Snackbar via `dismiss()` or `performAction()`.

## SnackbarHost

`SnackbarHost` is responsible for rendering Snackbars based on `SnackbarHostState`.

| Parameter Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `state` | `SnackbarHostState` | State that holds the current Snackbar | `undefined` (`open` alias supported) | `-` | Yes |
| `modifier` (`className`) | `string` | Modifier applied to the host container | `undefined` | `Modifier` | No |
| `canSwipeToDismiss` | — | Whether Snackbars can be dismissed by swipe | Omitted | `true` | No |
| `content` (`children`) | `React.ReactNode \| ((data: SnackbarData) => React.ReactNode)` | Custom content for each Snackbar item | `<Snackbar data={data} />` | `{ Snackbar(it) }` | No |

In most cases you can keep the default `content` which uses the built-in `Snackbar` component.

## Snackbar

`Snackbar` defines the default visual style for messages.

| Parameter Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `data` (`message` alias) | `SnackbarData` / `string` | Data describing message and actions | `-` | `-` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the Snackbar container | `undefined` | `Modifier` | No |
| `cornerRadius` | `number` | Corner radius of the Snackbar | `SnackbarDefaults.CornerRadius` (`16`) | `SnackbarDefaults.CornerRadius` | No |
| `colors` | `SnackbarColors` | Color configuration for the Snackbar | `SnackbarDefaults.snackbarColors()` | `SnackbarDefaults.snackbarColors()` | No |
| `insideMargin` | `string \| number` | Inner padding of the Snackbar content | `SnackbarDefaults.InsideMargin` (`"12px"`) | `SnackbarDefaults.InsideMargin` | No |

### SnackbarColors and SnackbarDefaults

| Property Name | Type | Default Value (Web) | Upstream Value |
| :--- | :--- | :--- | :--- |
| `containerColor` | `string` | `"var(--miuix-on-secondary-variant)"` | `MiuixTheme.colorScheme.onSecondaryVariant` |
| `contentColor` | `string` | `"var(--miuix-secondary-variant)"` | `MiuixTheme.colorScheme.secondaryVariant` |
| `actionContentColor` | `string` | `"var(--miuix-on-primary)"` | `MiuixTheme.colorScheme.onPrimary` |
| `dismissActionContentColor` | `string` | `"var(--miuix-on-surface-container-variant)"` | `MiuixTheme.colorScheme.onSurfaceContainerVariant` |
| `actionContainerColor` | `string` | `"var(--miuix-primary)"` | `MiuixTheme.colorScheme.primary` |

By default the Snackbar uses an inverse surface tone (a dark bar in light theme, a light bar in dark theme) so it stands out over the content behind it.

The action label is rendered as a filled pill; `actionContainerColor` is its background and `actionContentColor` its text color, so override them together to keep enough contrast.

#### Constants

`SnackbarDefaults` also exposes the default dimensions and paddings used by `Snackbar`:

| Constant Name | Type | Description | Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `CornerRadius` | `number` | Default corner radius of the Snackbar | `16` | `16.dp` |
| `InsideMargin` | `string` | Default inner padding of the Snackbar content | `"12px"` | `PaddingValues(all = 12.dp)` |
| `OuterPadding` | `string` | Default outer padding around the Snackbar | `"8px 12px 0"` | `PaddingValues(start = 12.dp, end = 12.dp, top = 8.dp)` |
| `ActionCornerRadius` | `number` | Default corner radius of the action pill | `50` | `50.dp` |
| `ActionInsideMargin` | `string` | Default inner padding of the action pill | `"0px 12px"` | `PaddingValues(horizontal = 12.dp, vertical = 0.dp)` |

## SnackbarDuration and SnackbarResult

### SnackbarDuration

`SnackbarDuration` controls how long the Snackbar stays visible:

| Option | Web Value | Description | Duration |
| :--- | :--- | :--- | :--- |
| `Short` | `"short"` | Short message | About 4 seconds |
| `Long` | `"long"` | Longer message | About 10 seconds |
| `Indefinite` | `"indefinite"` | Stays until dismissed or action fired | Until dismissed |
| `Custom` | `number` | Custom duration in milliseconds | User-specified |

### SnackbarResult

`SnackbarResult` describes how the Snackbar was completed:

| Value | Web Value | Description |
| :--- | :--- | :--- |
| `Dismissed` | `"dismissed"` | Dismissed by timeout or user |
| `ActionPerformed` | `"actionPerformed"` | Action button was clicked |

## Advanced Usage

### Snackbar with action

```tsx
<TextButton
  text="Show action"
  onClick={async () => {
    const result = await snackbarHostState.showSnackbar({
      message: "This message has an action",
      actionLabel: "Undo",
      duration: "short",
    });
    if (result === "actionPerformed") {
      /* handle undo */
    } else {
      /* handle timeout */
    }
  }}
/>
```

### Dismissible and indefinite Snackbar

```tsx
<TextButton
  text="Show indefinite"
  onClick={() =>
    snackbarHostState.showSnackbar({
      message: "Indefinite message, dismiss manually",
      withDismissAction: true,
      duration: "indefinite",
    })
  }
/>

<TextButton
  text="Dismiss current"
  onClick={() => snackbarHostState.currentSnackbarData?.dismiss()}
/>
```
