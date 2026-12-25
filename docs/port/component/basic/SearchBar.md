# SearchBar

`SearchBar` is a component in Miuix used for user search input. It provides an intuitive and easy-to-use search interface with support for expanded/collapsed state switching and search suggestions display.

> **Sample Preview:** [Upstream `SearchBar` Live Demo](https://compose-miuix-ui.github.io/miuix/components/basic/searchbar) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Import

```tsx
import { SearchBar, InputField, SearchBarDefaults } from "miuix-web";
```

## Basic Usage

```tsx
const [searchText, setSearchText] = useState("");
const [expanded, setExpanded] = useState(false);

<SearchBar
  inputField={
    <InputField
      query={searchText}
      onQueryChange={setSearchText}
      onSearch={() => { /* Handle search action */ }}
      expanded={expanded}
      onExpandedChange={setExpanded}
    />
  }
  expanded={expanded}
  onExpandedChange={setExpanded}
>
  {/* Search results content */}
  <div className="flex flex-col">
    {/* Add search suggestions or results here */}
  </div>
</SearchBar>
```

## Properties

### SearchBar Properties

| Property Name    | Type                       | Description                                     | Default Value (Web)              | Upstream Value                  | Required |
| ---------------- | -------------------------- | ----------------------------------------------- | -------------------------------- | ------------------------------- | -------- |
| inputField       | `ReactNode`                | Search input field component                    | `-`                              | `-`                             | Yes (or convenience `query`) |
| onExpandedChange | `(expanded: boolean) => void` | Callback when expanded state changes         | `undefined`                      | `-` (Required)                  | No       |
| insideMargin     | `{ width: number; height: number }` | Internal padding                        | `SearchBarDefaults.InsideMargin` (`{ width: 12, height: 0 }`) | `SearchBarDefaults.InsideMargin` | No |
| expanded         | `boolean`                  | Whether to show search results                  | `false`                          | `false`                         | No       |
| outsideEndAction | `ReactNode`                | Action component shown on the end when expanded | `undefined`                      | `null`                          | No       |
| className        | `string`                   | CSS classes applied to the search bar           | `undefined`                      | `Modifier`                      | No       |
| style            | `CSSProperties`            | Inline styles applied to the search bar         | `undefined`                      | `Modifier`                      | No       |
| children         | `ReactNode`                | Content shown when expanded                     | `undefined`                      | `-` (Required)                  | No       |

### InputField Properties

| Property Name     | Type                         | Description                                                                 | Default Value (Web)                  | Upstream Value         | Required |
| ----------------- | ---------------------------- | --------------------------------------------------------------------------- | ------------------------------------ | ---------------------- | -------- |
| query             | `string`                     | Text content in search field                                                | `-`                                  | `-`                    | Yes      |
| onQueryChange     | `(query: string) => void`    | Callback when text content changes                                          | `-`                                  | `-`                    | Yes      |
| onSearch          | `(query: string) => void`    | Callback when search is executed                                            | `undefined`                          | `-` (Required)         | No       |
| expanded          | `boolean`                    | Whether in expanded state                                                   | `false`                              | `-` (Required)         | No       |
| onExpandedChange  | `(expanded: boolean) => void` | Callback when expanded state changes                                       | `undefined`                          | `-` (Required)         | No       |
| label             | `string`                     | Placeholder text when empty                                                 | `""`                                 | `""`                   | No       |
| enabled           | `boolean`                    | Whether search field is enabled                                             | `true`                               | `true`                 | No       |
| textStyle         | `CSSProperties`              | Style of text in search box                                                 | `undefined`                          | `null`                 | No       |
| color             | `string`                     | Background color of the capsule; pass `"transparent"` when drawing your own background (e.g. a backdrop blur) | `"var(--miuix-surface-container-high)"` | `surfaceContainerHigh` | No |
| leadingIcon       | `ReactNode`                  | Leading icon                                                                | default search icon                  | default search icon    | No       |
| trailingIcon      | `ReactNode`                  | Trailing icon                                                               | default clear button                 | default clear button   | No       |
| interactionSource | -                            | Handled via native DOM focus/hover on Web                                   | `-`                                  | `null`                 | No       |
| className         | `string`                     | CSS classes applied to the input field                                      | `undefined`                          | `Modifier`             | No       |
| style             | `CSSProperties`              | Inline styles applied to the input field                                    | `undefined`                          | `Modifier`             | No       |

### SearchBarDefaults Object

The SearchBarDefaults object provides default values for SearchBar and InputField components.

#### Constants

| Constant Name              | Type     | Description                              | Value (Web)               | Upstream Value        |
| -------------------------- | -------- | ---------------------------------------- | ------------------------- | --------------------- |
| `InsideMargin`             | `object` | Internal padding of the SearchBar        | `{ width: 12, height: 0 }` | `DpSize(12.dp, 0.dp)` |
| `InputFieldMinHeight`      | `number` | Minimum height of the InputField         | `45` (`45px`)             | `45.dp`               |
| `InputFieldFontSize`       | `number` | Font size for the InputField label       | `17` (`17px`)             | `17.sp`               |
| `LeadingIconStartPadding`  | `number` | Start padding for default leading icon   | `16` (`16px`)             | `16.dp`               |
| `LeadingIconEndPadding`    | `number` | End padding for default leading icon     | `8` (`8px`)               | `8.dp`                |
| `TrailingIconStartPadding` | `number` | Start padding for default trailing icon  | `8` (`8px`)               | `8.dp`                |
| `TrailingIconEndPadding`   | `number` | End padding for default trailing icon    | `16` (`16px`)             | `16.dp`               |

## Advanced Usage

### SearchBar with Icons

```tsx
const [searchText, setSearchText] = useState("");
const [expanded, setExpanded] = useState(false);

<SearchBar
  inputField={
    <InputField
      query={searchText}
      onQueryChange={setSearchText}
      onSearch={() => { /* Handle search action */ }}
      expanded={expanded}
      onExpandedChange={setExpanded}
      leadingIcon={
        <Icon
          className="pl-3 pr-2"
          symbol={MiuixIcons.Search}
          contentDescription="Search"
        />
      }
    />
  }
  expanded={expanded}
  onExpandedChange={setExpanded}
>
  {/* Search results content */}
</SearchBar>
```

### SearchBar with Suggestions

```tsx
const [searchText, setSearchText] = useState("");
const [expanded, setExpanded] = useState(false);
const suggestions = ["Suggestion 1", "Suggestion 2", "Suggestion 3"];

<SearchBar
  inputField={
    <InputField
      query={searchText}
      onQueryChange={setSearchText}
      onSearch={() => { /* Handle search action */ }}
      expanded={expanded}
      onExpandedChange={setExpanded}
    />
  }
  expanded={expanded}
  onExpandedChange={setExpanded}
>
  <div className="flex flex-col">
    {suggestions.map((suggestion) => (
      <BasicComponent
        key={suggestion}
        title={suggestion}
        onClick={() => {
          setSearchText(suggestion);
          setExpanded(false);
        }}
      />
    ))}
  </div>
</SearchBar>
```

### SearchBar with Cancel Button

```tsx
const [searchText, setSearchText] = useState("");
const [expanded, setExpanded] = useState(false);

<SearchBar
  className="px-3"
  inputField={
    <InputField
      query={searchText}
      onQueryChange={setSearchText}
      onSearch={() => setExpanded(false)}
      expanded={expanded}
      onExpandedChange={setExpanded}
      label="Search"
    />
  }
  expanded={expanded}
  onExpandedChange={setExpanded}
  outsideEndAction={
    <span
      onClick={() => {
        setExpanded(false);
        setSearchText("");
      }}
      className="pl-3 cursor-pointer text-[var(--miuix-primary)]"
    >
      Cancel
    </span>
  }
>
  {/* Search results content */}
</SearchBar>
```
