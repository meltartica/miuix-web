# SwitchPreference

`SwitchPreference` is a switch component in Miuix that provides a title, summary, and a switch control on the right. It supports click interaction and is commonly used in settings items and preference toggles.

> **Sample Preview:** [Upstream `SwitchPreference` Live Demo](https://compose-miuix-ui.github.io/miuix/components/extended/switchpreference) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { SwitchPreference } from "miuix-web";
```

## Basic Usage

The SwitchPreference component provides basic switch functionality:

```tsx
const [isChecked, setIsChecked] = useState(false);

<SwitchPreference
  title="Switch Option"
  checked={isChecked}
  onCheckedChange={setIsChecked}
/>
```

## Switch with Summary

```tsx
const [wifiEnabled, setWifiEnabled] = useState(false);

<SwitchPreference
  title="WiFi"
  summary="Turn on to connect to wireless networks"
  checked={wifiEnabled}
  onCheckedChange={setWifiEnabled}
/>
```

## Component States

### Disabled State

```tsx
<SwitchPreference
  title="Disabled Switch"
  summary="This switch is currently unavailable"
  checked={true}
  onCheckedChange={() => {}}
  enabled={false}
/>
```

## Properties

### SwitchPreference Properties

| Property Name   | Type                         | Description                             | Default Value (Web)                       | Upstream Value                        | Required |
| --------------- | ---------------------------- | --------------------------------------- | ----------------------------------------- | ------------------------------------- | -------- |
| checked         | `boolean`                    | Switch checked state                    | `-`                                       | `-`                                   | Yes      |
| onCheckedChange | `(checked: boolean) => void` | Switch state change callback            | `-`                                       | `-`                                   | Yes      |
| title           | `string`                     | Switch item title                       | `-`                                       | `-`                                   | Yes      |
| titleColor      | `BasicComponentColors`       | Title text color configuration          | `BasicComponentDefaults.titleColor()`     | `BasicComponentDefaults.titleColor()` | No       |
| summary         | `string`                     | Switch item summary                     | `undefined`                               | `null`                                | No       |
| summaryColor    | `BasicComponentColors`       | Summary text color configuration        | `BasicComponentDefaults.summaryColor()`   | `BasicComponentDefaults.summaryColor()` | No     |
| startAction     | `ReactNode`                  | Custom start side content               | `undefined`                               | `null`                                | No       |
| endActions      | `ReactNode`                  | Custom end side content (before switch) | `undefined`                               | `{}`                                  | No       |
| bottomAction    | `ReactNode`                  | Custom bottom side content              | `undefined`                               | `null`                                | No       |
| switchColors    | `SwitchColors`               | Switch control color configuration      | `SwitchDefaults.switchColors()`           | `SwitchDefaults.switchColors()`       | No       |
| insideMargin    | `CSSProperties["padding"]`   | Component internal content padding      | `BasicComponentDefaults.InsideMargin`     | `BasicComponentDefaults.InsideMargin` | No       |
| holdDownState   | `boolean`                    | Whether the component is held down      | `false`                                   | `false`                               | No       |
| enabled         | `boolean`                    | Component interactive state             | `true`                                    | `true`                                | No       |
| className       | `string`                     | CSS classes applied to component        | `undefined`                               | `Modifier`                            | No       |
| style           | `CSSProperties`              | Inline styles applied to component      | `undefined`                               | `Modifier`                            | No       |

## Advanced Usage

### With Start Icon

```tsx
const [enabled, setEnabled] = useState(false);

<SwitchPreference
  title="Test"
  summary="Enable to allow testing"
  checked={enabled}
  onCheckedChange={setEnabled}
  startAction={
    <Icon
      symbol={MiuixIcons.Sort}
      contentDescription="Command Icon"
      tint="var(--miuix-on-background)"
      className="pr-3"
    />
  }
/>
```

### With End Actions

```tsx
const [locationEnabled, setLocationEnabled] = useState(false);

<SwitchPreference
  title="Location Services"
  summary="Allow apps to access location information"
  checked={locationEnabled}
  onCheckedChange={setLocationEnabled}
  endActions={
    <Text
      color="var(--miuix-on-surface-variant-actions)"
      className="pr-1.5"
    >
      {locationEnabled ? "Enabled" : "Disabled"}
    </Text>
  }
/>
```

### With Animated Content Visibility

```tsx
const [parentEnabled, setParentEnabled] = useState(false);
const [childEnabled, setChildEnabled] = useState(false);

<div className="flex flex-col">
  <SwitchPreference
    title="Main Setting"
    summary="Turn on to show more options"
    checked={parentEnabled}
    onCheckedChange={setParentEnabled}
  />
  {parentEnabled && (
    <SwitchPreference
      title="Sub Setting"
      summary="Only available when main setting is enabled"
      checked={childEnabled}
      onCheckedChange={setChildEnabled}
    />
  )}
</div>
```

### Custom Colors

```tsx
const [customEnabled, setCustomEnabled] = useState(false);

<SwitchPreference
  title="Custom Colors"
  titleColor={BasicComponentDefaults.titleColor({
    color: "var(--miuix-primary)",
  })}
  summary="Switch with custom colors"
  summaryColor={BasicComponentDefaults.summaryColor({
    color: "var(--miuix-secondary)",
  })}
  checked={customEnabled}
  onCheckedChange={setCustomEnabled}
  switchColors={SwitchDefaults.switchColors({
    checkedThumbColor: "var(--miuix-primary)",
    checkedTrackColor: "rgba(52, 130, 255, 0.2)",
  })}
/>
```

### Use with Dialog

```tsx
const [showDialog, setShowDialog] = useState(false);
const [option, setOption] = useState(false);

<Scaffold>
  <ArrowPreference
    title="Advanced Settings"
    onClick={() => setShowDialog(true)}
    holdDownState={showDialog}
  />
  <OverlayDialog
    title="Advanced Settings"
    show={showDialog}
    onDismissRequest={() => setShowDialog(false)}
  >
    <Card>
      <SwitchPreference
        title="Experimental Features"
        summary="Enable features under development"
        checked={option}
        onCheckedChange={setOption}
      />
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
