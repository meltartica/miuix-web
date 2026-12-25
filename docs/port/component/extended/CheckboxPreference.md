# CheckboxPreference

`CheckboxPreference` is a checkbox component in Miuix that provides a title, summary, and checkbox control. It supports click interactions and is commonly used in multi-select settings and selection lists.

> **Sample Preview:** [Upstream `CheckboxPreference` Live Demo](https://compose-miuix-ui.github.io/miuix/components/extended/checkboxpreference) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { CheckboxPreference, CheckboxLocation } from "miuix-web";
```

## Basic Usage

CheckboxPreference component provides basic checkbox functionality:

```tsx
const [isChecked, setIsChecked] = useState(false);

<CheckboxPreference
  title="Checkbox Option"
  checked={isChecked}
  onCheckedChange={setIsChecked}
/>
```

## Checkbox with Summary

```tsx
const [notificationsEnabled, setNotificationsEnabled] = useState(false);

<CheckboxPreference
  title="Notifications"
  summary="Receive push notifications from the app"
  checked={notificationsEnabled}
  onCheckedChange={setNotificationsEnabled}
/>
```

## Component States

### Disabled State

```tsx
<CheckboxPreference
  title="Disabled Checkbox"
  summary="This checkbox is currently unavailable"
  checked={true}
  onCheckedChange={() => {}}
  enabled={false}
/>
```

## Checkbox Position

CheckboxPreference supports placing the checkbox on the start or end side:

### Start Checkbox (Default)

```tsx
const [startChecked, setStartChecked] = useState(false);

<CheckboxPreference
  title="Start Checkbox"
  summary="Checkbox is on the start side (default)"
  checked={startChecked}
  onCheckedChange={setStartChecked}
  checkboxLocation={CheckboxLocation.Start} // Default value
/>
```

### End Checkbox

```tsx
const [endChecked, setEndChecked] = useState(false);

<CheckboxPreference
  title="End Checkbox"
  summary="Checkbox is on the end side"
  checked={endChecked}
  onCheckedChange={setEndChecked}
  checkboxLocation={CheckboxLocation.End}
/>
```

## Properties

### CheckboxPreference Properties

| Property Name    | Type                         | Description                          | Default Value (Web)                       | Upstream Value                        | Required |
| ---------------- | ---------------------------- | ------------------------------------ | ----------------------------------------- | ------------------------------------- | -------- |
| title            | `string`                     | Title of the checkbox item           | `-`                                       | `-`                                   | Yes      |
| checked          | `boolean`                    | Checkbox checked state               | `-` (or `state`)                          | `-`                                   | Yes      |
| onCheckedChange  | `(checked: boolean) => void` | Callback when checkbox state changes | `undefined`                               | `-`                                   | No       |
| titleColor       | `BasicComponentColors`       | Title text color configuration       | `BasicComponentDefaults.titleColor()`     | `BasicComponentDefaults.titleColor()` | No       |
| summary          | `string`                     | Summary description                  | `undefined`                               | `null`                                | No       |
| summaryColor     | `BasicComponentColors`       | Summary text color configuration     | `BasicComponentDefaults.summaryColor()`   | `BasicComponentDefaults.summaryColor()` | No     |
| checkboxColors   | `CheckboxColors`             | Checkbox control color configuration | `CheckboxDefaults.checkboxColors()`       | `CheckboxDefaults.checkboxColors()`   | No       |
| startAction      | `ReactNode`                  | Custom content after checkbox        | `undefined`                               | `null`                                | No       |
| endActions       | `ReactNode`                  | Custom content before checkbox       | `undefined`                               | `null`                                | No       |
| checkboxLocation | `CheckboxLocation`           | Checkbox position                    | `CheckboxLocation.Start` (`"Start"`)      | `CheckboxLocation.Start`              | No       |
| bottomAction     | `ReactNode`                  | Custom bottom content                | `undefined`                               | `null`                                | No       |
| insideMargin     | `CSSProperties["padding"]`   | Internal content padding             | `BasicComponentDefaults.InsideMargin`     | `BasicComponentDefaults.InsideMargin` | No       |
| holdDownState    | `boolean`                    | Whether the component is held down   | `false`                                   | `false`                               | No       |
| enabled          | `boolean`                    | Whether component is interactive     | `true`                                    | `true`                                | No       |
| className        | `string`                     | CSS classes applied to component     | `undefined`                               | `Modifier`                            | No       |
| style            | `CSSProperties`              | Inline styles applied to component   | `undefined`                               | `Modifier`                            | No       |

## Advanced Usage

### With Right Actions

```tsx
const [backupEnabled, setBackupEnabled] = useState(false);

<CheckboxPreference
  title="Auto Backup"
  summary="Periodically backup your data"
  checked={backupEnabled}
  onCheckedChange={setBackupEnabled}
  endActions={
    <Text
      color="var(--miuix-on-surface-variant-actions)"
      className="pr-1.5"
    >
      {backupEnabled ? "Enabled" : "Disabled"}
    </Text>
  }
/>
```

### Nested Checkboxes

```tsx
const [allSelected, setAllSelected] = useState(false);
const [option1, setOption1] = useState(false);
const [option2, setOption2] = useState(false);
const [option3, setOption3] = useState(false);

<div className="flex flex-col">
  <CheckboxPreference
    title="Select All"
    checked={allSelected}
    onCheckedChange={(newState) => {
      setAllSelected(newState);
      setOption1(newState);
      setOption2(newState);
      setOption3(newState);
    }}
  />
  <CheckboxPreference
    title="Option 1"
    checked={option1}
    onCheckedChange={(v) => {
      setOption1(v);
      setAllSelected(v && option2 && option3);
    }}
    className="pl-6"
  />
  <CheckboxPreference
    title="Option 2"
    checked={option2}
    onCheckedChange={(v) => {
      setOption2(v);
      setAllSelected(option1 && v && option3);
    }}
    className="pl-6"
  />
  <CheckboxPreference
    title="Option 3"
    checked={option3}
    onCheckedChange={(v) => {
      setOption3(v);
      setAllSelected(option1 && option2 && v);
    }}
    className="pl-6"
  />
</div>
```

### Custom Colors

```tsx
const [customChecked, setCustomChecked] = useState(false);

<CheckboxPreference
  title="Custom Colors"
  titleColor={BasicComponentDefaults.titleColor({
    color: "var(--miuix-primary)",
  })}
  summary="Checkbox with custom colors"
  summaryColor={BasicComponentDefaults.summaryColor({
    color: "var(--miuix-secondary)",
  })}
  checked={customChecked}
  onCheckedChange={setCustomChecked}
  checkboxColors={CheckboxDefaults.checkboxColors({
    checkedForegroundColor: "red",
    checkedBackgroundColor: "var(--miuix-secondary)",
  })}
/>
```

### Using with Dialog

```tsx
const [showDialog, setShowDialog] = useState(false);
const [privacyOption, setPrivacyOption] = useState(false);
const [analyticsOption, setAnalyticsOption] = useState(false);

<Scaffold>
  <ArrowPreference
    title="Privacy Settings"
    onClick={() => setShowDialog(true)}
    holdDownState={showDialog}
  />

  <OverlayDialog
    title="Privacy Settings"
    show={showDialog}
    onDismissRequest={() => setShowDialog(false)} // Close dialog
  >
    <Card>
      <CheckboxPreference
        title="Privacy Policy"
        summary="Agree to the privacy policy terms"
        checked={privacyOption}
        onCheckedChange={setPrivacyOption}
      />

      <CheckboxPreference
        title="Analytics Data"
        summary="Allow collection of anonymous usage data to improve services"
        checked={analyticsOption}
        onCheckedChange={setAnalyticsOption}
      />
    </Card>

    <div className="flex justify-between gap-4 pt-3">
      <TextButton
        text="Cancel"
        onClick={() => setShowDialog(false)} // Close dialog
        className="flex-1"
      />
      <TextButton
        text="Confirm"
        onClick={() => setShowDialog(false)} // Close dialog
        className="flex-1"
        colors={ButtonDefaults.textButtonColorsPrimary()} // Use theme colors
      />
    </div>
  </OverlayDialog>
</Scaffold>
```
