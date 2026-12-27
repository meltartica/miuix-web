import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { SymbolIcon } from "../icons/SymbolIcon";
import { Search as SearchSymbol } from "../icons/symbols/Search";
import { cn } from "../utils/cn";
import { SearchClearButton } from "./SearchClearButton";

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
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!expanded && document.activeElement === inputRef.current) {
      inputRef.current?.blur();
    }
  }, [expanded]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (enabled) onSearch?.(query);
      }}
      onClick={() => {
        if (enabled) inputRef.current?.focus();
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
            size={20}
            color="var(--miuix-on-surface-container-high)"
          />
        </span>
      )}
      <input
        ref={inputRef}
        type="text"
        enterKeyHint="search"
        value={query}
        disabled={!enabled}
        onFocus={() => {
          if (enabled && !expanded) onExpandedChange?.(true);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape" && expanded) {
            onExpandedChange?.(false);
            e.currentTarget.blur();
          }
        }}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder={expanded || query.length > 0 ? "" : label}
        className="w-full bg-transparent font-medium text-[var(--miuix-on-surface)] placeholder:text-[var(--miuix-on-surface-container-high)] focus:outline-none"
        style={{
          fontSize: SearchBarDefaults.InputFieldFontSize,
          caretColor: "var(--miuix-primary)",
          ...textStyle,
        }}
      />
      {trailingIcon !== undefined ? (
        trailingIcon
      ) : query.length > 0 ? (
        <span
          style={{
            marginInlineStart: SearchBarDefaults.TrailingIconStartPadding,
            marginInlineEnd: SearchBarDefaults.TrailingIconEndPadding,
          }}
        >
          <SearchClearButton onClick={() => onQueryChange("")} />
        </span>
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
            className="min-w-0 flex-1"
            style={{
              padding: `${insideMargin.height}px ${insideMargin.width}px`,
            }}
          >
            {inputField}
          </div>
          {outsideEndAction ? (
            <div
              aria-hidden={!expanded}
              className={cn(
                "grid shrink-0 transition-[grid-template-columns,opacity,transform] duration-250 ease-out",
                expanded
                  ? "grid-cols-[1fr] translate-x-0 opacity-100"
                  : "pointer-events-none grid-cols-[0fr] translate-x-3 opacity-0",
              )}
            >
              <div className="overflow-hidden whitespace-nowrap">{outsideEndAction}</div>
            </div>
          ) : null}
        </div>
        {children ? (
          <div
            aria-hidden={!expanded}
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-250 ease-out",
              expanded
                ? "grid-rows-[1fr] opacity-100"
                : "pointer-events-none grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="overflow-hidden">{children}</div>
          </div>
        ) : null}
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
