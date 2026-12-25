import { type CSSProperties, type ReactNode } from "react";
import { SymbolIcon } from "../icons/SymbolIcon";
import { Search as SearchSymbol } from "../icons/symbols";
import { cn } from "../utils/cn";

export const SearchBarDefaults = {
  InsideMargin: { width: 12, height: 0 } as const,
  InputFieldMinHeight: 45,
  InputFieldFontSize: 17,
  LeadingIconStartPadding: 16,
  LeadingIconEndPadding: 8,
  TrailingIconStartPadding: 8,
  TrailingIconEndPadding: 16,
};

export interface InputFieldProps {
  query: string;
  onQueryChange: (query: string) => void;
  onSearch?: (query: string) => void;
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  label?: string;
  enabled?: boolean;
  textStyle?: CSSProperties;
  color?: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function InputField({
  query,
  onQueryChange,
  onSearch,
  expanded = false,
  onExpandedChange,
  label = "",
  enabled = true,
  textStyle,
  color = "var(--miuix-surface-container-high)",
  leadingIcon,
  trailingIcon,
  className,
  style,
}: InputFieldProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (enabled) onSearch?.(query);
      }}
      className={cn(
        "flex w-full items-center rounded-full transition-colors",
        !enabled && "opacity-50 pointer-events-none",
        className,
      )}
      style={{
        minHeight: SearchBarDefaults.InputFieldMinHeight,
        backgroundColor: color,
        ...style,
      }}
    >
      {leadingIcon !== undefined ? (
        leadingIcon
      ) : (
        <span
          className="flex shrink-0 items-center"
          style={{
            paddingLeft: SearchBarDefaults.LeadingIconStartPadding,
            paddingRight: SearchBarDefaults.LeadingIconEndPadding,
          }}
        >
          <SymbolIcon
            symbol={SearchSymbol}
            size={18}
            color="var(--miuix-on-surface-variant-actions)"
          />
        </span>
      )}
      <input
        type="search"
        value={query}
        disabled={!enabled}
        onFocus={() => {
          if (enabled && !expanded) onExpandedChange?.(true);
        }}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder={label}
        className="w-full bg-transparent font-normal text-[var(--miuix-on-surface)] placeholder:text-[var(--miuix-on-surface-variant-actions)] focus:outline-none"
        style={{
          fontSize: SearchBarDefaults.InputFieldFontSize,
          ...textStyle,
        }}
      />
      {trailingIcon !== undefined ? (
        trailingIcon
      ) : query.length > 0 ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onQueryChange("")}
          style={{
            marginLeft: SearchBarDefaults.TrailingIconStartPadding,
            marginRight: SearchBarDefaults.TrailingIconEndPadding,
          }}
          className="miuix-sink flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--miuix-on-surface-variant-actions)] text-[var(--miuix-surface-container)] cursor-pointer"
        >
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      ) : (
        <span style={{ width: SearchBarDefaults.TrailingIconEndPadding }} className="shrink-0" />
      )}
    </form>
  );
}

export interface SearchBarProps {
  /** Upstream slot API */
  inputField?: ReactNode;
  insideMargin?: { width: number; height: number };
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  outsideEndAction?: ReactNode;
  children?: ReactNode;
  /** Convenience standalone API */
  query?: string;
  onQueryChange?: (query: string) => void;
  placeholder?: string;
  onSearch?: (query: string) => void;
  className?: string;
  style?: CSSProperties;
}

export function SearchBar({
  inputField,
  insideMargin = SearchBarDefaults.InsideMargin,
  expanded = false,
  onExpandedChange,
  outsideEndAction,
  children,
  query,
  onQueryChange,
  placeholder = "Search",
  onSearch,
  className,
  style,
}: SearchBarProps) {
  if (inputField !== undefined) {
    return (
      <div className={cn("flex flex-col", className)} style={style}>
        <div className="flex w-full items-center">
          <div
            className="flex-1"
            style={{
              padding: `${insideMargin.height}px ${insideMargin.width}px`,
            }}
          >
            {inputField}
          </div>
          {expanded && outsideEndAction ? <div className="shrink-0">{outsideEndAction}</div> : null}
        </div>
        {expanded && children ? <div>{children}</div> : null}
      </div>
    );
  }

  return (
    <div
      className={cn("w-full", className)}
      style={{
        padding: `${insideMargin.height}px ${insideMargin.width}px`,
        ...style,
      }}
    >
      <InputField
        query={query ?? ""}
        onQueryChange={onQueryChange ?? (() => {})}
        onSearch={onSearch}
        expanded={expanded}
        onExpandedChange={onExpandedChange}
        label={placeholder}
      />
    </div>
  );
}
