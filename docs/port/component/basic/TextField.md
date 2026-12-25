# TextField

`TextField` is a basic input component in Miuix for receiving text input from users. The component provides rich customization options, supporting label animations, leading and trailing icons, and other features.

> **Sample Preview:** [Upstream `TextField` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/textfield) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { TextField, TextFieldDefaults } from "miuix-web";
```

## Basic Usage

The `TextField` component can be used to get user input:

```tsx
const [value, setValue] = useState("");

<TextField
  value={value}
  onValueChange={setValue}
  label="Username"
/>
```

> **Note (Upstream vs. Web):** Upstream Compose uses `TextFieldState` (`rememberTextFieldState()`) which owns the text and selection, with `InputTransformation` and `OutputTransformation` (see the [Compose migration guide](https://developer.android.com/develop/ui/compose/text/migrate-state-based)). On Web, `TextField` uses controlled `value` and `onValueChange` props.

## Input Types

### TextField with Label

With the default settings, the label floats above the text when the field is not empty. Focusing an empty field changes the border but does not move the label:

```tsx
const [email, setEmail] = useState("");

<TextField
  value={email}
  onValueChange={setEmail}
  label="Email Address"
/>
```

### Using Label as Placeholder

```tsx
const [content, setContent] = useState("");

<TextField
  value={content}
  onValueChange={setContent}
  label="Please enter content"
  useLabelAsPlaceholder
/>
```

## Component States

### Disabled State

```tsx
const [value, setValue] = useState("");

<TextField
  value={value}
  onValueChange={setValue}
  label="Disabled Input Field"
  enabled={false}
/>
```

### Read-Only State

```tsx
const [value, setValue] = useState("This is read-only content");

<TextField
  value={value}
  onValueChange={setValue}
  label="Read-Only Input Field"
  readOnly
/>
```

## Properties

### TextField Properties

| Property Name | Type | Description | Default Value (Web) | Upstream Value | Required |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `value` / `onValueChange` | `string` / `(value: string) => void` | Controlled text value & change callback | `-` | `TextFieldState` | Yes |
| `modifier` (`className` / `style`) | `string` / `React.CSSProperties` | Modifier applied to the input field | `undefined` | `Modifier` | No |
| `insideMargin` | `string \| number` | Internal padding of input field | `TextFieldDefaults.InsideMargin` (`"16px"`) | `TextFieldDefaults.InsideMargin` | No |
| `colors` | `TextFieldColors` | Colors used by the field | `TextFieldDefaults.textFieldColors()` | `TextFieldDefaults.textFieldColors()` | No |
| `cornerRadius` | `number` | Corner radius | `TextFieldDefaults.CornerRadius` (`16`) | `TextFieldDefaults.CornerRadius` | No |
| `label` | `string` | Label text | `undefined` | `""` | No |
| `useLabelAsPlaceholder` | `boolean` | Use label as placeholder | `false` | `false` | No |
| `enabled` (`disabled` alias) | `boolean` | Whether input field is enabled | `true` | `true` | No |
| `readOnly` | `boolean` | Whether input field is read-only | `false` | `false` | No |
| `textStyle` | `React.CSSProperties` | Text style | `undefined` (`17px`) | `MiuixTheme.textStyles.main` | No |
| `leadingIcon` | `React.ReactNode` | Leading icon | `undefined` | `null` | No |
| `trailingIcon` | `React.ReactNode` | Trailing icon | `undefined` | `null` | No |
| `clearable` | `boolean` | Show clear button when non-empty | `false` | Web convenience | No |

### TextFieldDefaults Object

The `TextFieldDefaults` object provides default values for `TextField` components.

#### Constants

| Constant Name | Type | Description | Value (Web) | Upstream Value |
| :--- | :--- | :--- | :---: | :---: |
| `CornerRadius` | `number` | Corner radius of the field | `16` | `16.dp` |
| `InsideMargin` | `string` | Internal padding of the field | `"16px"` | `DpSize(16.dp, 16.dp)` |

#### `textFieldColors()` factory

Builds a `TextFieldColors` instance. Override any subset; unspecified params fall back to the Miuix theme defaults.

| Parameter | Type | Default Value (Web) | Upstream Value |
| :--- | :--- | :--- | :--- |
| `backgroundColor` | `string` | `"var(--miuix-secondary-container)"` | `MiuixTheme.colorScheme.secondaryContainer` |
| `labelColor` | `string` | `"var(--miuix-on-secondary-container)"` | `MiuixTheme.colorScheme.onSecondaryContainer` |
| `borderColor` | `string` | `"var(--miuix-primary)"` | `MiuixTheme.colorScheme.primary` |

## Advanced Usage

### TextField with Icons

```tsx
const [query, setQuery] = useState("");

<TextField
  value={query}
  onValueChange={setQuery}
  label="Search"
  leadingIcon={
    <SymbolIcon symbol={MiuixIcons.Search} className="mx-3" />
  }
/>
```

### Password Input Field

For passwords in upstream Compose, use Compose Foundation's `BasicSecureTextField`, not a regular `TextField` with visual masking, and keep the password in memory rather than saving it for state restoration. On Web, use a native `<input type="password" />` (or toggle `type` between `"password"` and `"text"`):

```tsx
const [password, setPassword] = useState("");
const [passwordVisible, setPasswordVisible] = useState(false);

<div>
  <Text text="Password" />
  <div className="flex items-center">
    <input
      type={passwordVisible ? "text" : "password"}
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      placeholder="Password"
      className="flex-1 bg-transparent outline-none"
    />
    <IconButton onClick={() => setPasswordVisible(!passwordVisible)}>
      <SymbolIcon
        symbol={passwordVisible ? MiuixIcons.Hide : MiuixIcons.Show}
      />
    </IconButton>
  </div>
</div>
```

### Input Field with Validation

```tsx
const [email, setEmail] = useState("");
const errorColor = "var(--miuix-error)";
const emailPattern = /^[a-zA-Z0-9._-]+@[a-z]+\.[a-z]+$/;
const isError = email.length > 0 && !emailPattern.test(email);

<div>
  <TextField
    value={email}
    onValueChange={setEmail}
    label="Email"
    colors={TextFieldDefaults.textFieldColors({
      labelColor: isError ? errorColor : "var(--miuix-on-secondary-container)",
    })}
  />
  {isError && (
    <Text
      text="Please enter a valid email address"
      color={errorColor}
      style={MiuixTextStyles.body2}
      className="pl-4 pt-1"
    />
  )}
</div>
```

### Custom Styles

```tsx
const [value, setValue] = useState("");

<TextField
  value={value}
  onValueChange={setValue}
  label="Custom Input Field"
  cornerRadius={8}
  colors={TextFieldDefaults.textFieldColors({
    backgroundColor: "color-mix(in srgb, var(--miuix-primary) 10%, transparent)",
  })}
  textStyle={{
    fontWeight: 500,
    fontSize: "16px",
    color: "var(--miuix-primary)",
  }}
/>
```

### Editing Text and Selection

Use a DOM ref (upstream uses `TextFieldState.edit`) to change text or selection in response to an action:

```tsx
const [value, setValue] = useState("Editable text");
const inputRef = useRef<HTMLInputElement>(null);

<div>
  <TextField
    value={value}
    onValueChange={setValue}
    label="Advanced Input Control"
  />
  <TextButton
    text="Select All"
    onClick={() => {
      inputRef.current?.focus();
      inputRef.current?.setSelectionRange(0, value.length);
    }}
  />
</div>
```
