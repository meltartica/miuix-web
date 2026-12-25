# Badge

`Badge` is a small status element in Miuix that overlays dynamic information — such as a count of unread messages or pending requests — onto an anchor like an icon. Following Material 3, `BadgedBox` positions a `Badge` relative to its `children`; the badge can be a small dot (icon only) or contain short text.

> **Sample Preview:** [Upstream `Badge` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/badge) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { Badge, BadgedBox, BadgeDefaults } from "miuix-web";
```

## Basic Usage

Wrap an anchor with `BadgedBox` and supply a `Badge` in its `badge` prop. A `Badge` with no content renders as a small dot:

```tsx
<BadgedBox badge={<Badge />}>
  <Icon symbol={MiuixIcons.Settings} contentDescription="Settings" />
</BadgedBox>
```

Pass content to show short text, such as an unread count:

```tsx
<BadgedBox badge={<Badge><span>99+</span></Badge>}>
  <Icon symbol={MiuixIcons.Settings} contentDescription="Settings" />
</BadgedBox>
```

## Badge

`Badge` draws the badge container. With no `children` it is a small dot; with `children` it grows to fit a short label.

```tsx
function Badge(props: BadgeProps)
```

| Parameter Name | Type          | Description                                                        | Default Value (Web)              | Upstream Value                  | Required |
| -------------- | ------------- | ------------------------------------------------------------------ | -------------------------------- | ------------------------------- | -------- |
| containerColor | `string`      | Background color of the badge                                      | `BadgeDefaults.containerColor` (`var(--miuix-error)`) | `BadgeDefaults.containerColor` (`colorScheme.error`) | No |
| contentColor   | `string`      | Preferred color for content inside the badge                       | `BadgeDefaults.contentColor` (`var(--miuix-on-error)`) | `BadgeDefaults.contentColor` (`colorScheme.onError`) | No |
| className      | `string`      | Additional CSS classes applied to the badge                        | `undefined`                      | `Modifier`                      | No       |
| style          | `CSSProperties` | Inline styles applied to the badge                               | `undefined`                      | `Modifier`                      | No       |
| children       | `ReactNode`   | Optional content rendered inside the badge. Omit for a `6px` dot indicator | `undefined`              | `null`                          | No       |

## BadgedBox

`BadgedBox` is a top-level layout that places a `badge` relative to its `children`. The badge is positioned at the top-end corner of the anchor; its offset adapts depending on whether the badge has content.

```tsx
function BadgedBox(props: BadgedBoxProps)
```

| Parameter Name | Type          | Description                                                        | Default Value (Web) | Upstream Value | Required |
| -------------- | ------------- | ------------------------------------------------------------------ | ------------------- | -------------- | -------- |
| badge          | `ReactNode`   | The badge to display - typically a `Badge`                         | `-`                 | `-`            | Yes      |
| className      | `string`      | Additional CSS classes applied to the outer wrapper                | `undefined`         | `Modifier`     | No       |
| style          | `CSSProperties` | Inline styles applied to the outer wrapper                       | `undefined`         | `Modifier`     | No       |
| children       | `ReactNode`   | The anchor to which the badge will be positioned                   | `-`                 | `-`            | Yes      |

## BadgeDefaults

`BadgeDefaults` provides the default sizes and colors for a badge.

| Constant Name       | Type     | Description                                       | Value (Web)               | Upstream Value      |
| ------------------- | -------- | ------------------------------------------------- | ------------------------- | ------------------- |
| `Size`              | `number` | Size of an icon-only badge (no content)           | `6` (`6px`)               | `6.dp`              |
| `LargeSize`         | `number` | Size of a badge containing content                | `16` (`16px`)             | `16.dp`             |
| `HorizontalPadding` | `number` | Horizontal padding when badge displays text       | `4` (`4px`)               | `4.dp` (`BadgeWithContentHorizontalPadding`) |
| `containerColor`    | `string` | Default background color of a badge               | `"var(--miuix-error)"`    | `MiuixTheme.colorScheme.error` |
| `contentColor`      | `string` | Default content color of a badge                  | `"var(--miuix-on-error)"` | `MiuixTheme.colorScheme.onError` |

## Advanced Usage

### Custom Badge Colors

```tsx
<BadgedBox
  badge={
    <Badge
      containerColor="var(--miuix-primary)"
      contentColor="var(--miuix-on-primary)"
    >
      <span>99+</span>
    </Badge>
  }
>
  <Icon symbol={MiuixIcons.Store} contentDescription="Notifications" />
</BadgedBox>
```

### Standalone Badge

`Badge` can also be rendered directly inline without `BadgedBox`:

```tsx
<div className="flex items-center gap-2">
  <span>Unread messages</span>
  <Badge>
    <span>12</span>
  </Badge>
</div>
```
