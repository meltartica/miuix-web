import React, { useState } from "react";
import { cn } from "../utils/cn";

export interface TextFieldColors {
  backgroundColor: string;
  labelColor: string;
  borderColor: string;
}

export const TextFieldDefaults = {
  CornerRadius: 16,
  InsideMargin: "16px",
  textFieldColors: (options?: Partial<TextFieldColors>): TextFieldColors => ({
    backgroundColor: options?.backgroundColor ?? "var(--miuix-secondary-container)",
    labelColor: options?.labelColor ?? "var(--miuix-on-secondary-container)",
    borderColor: options?.borderColor ?? "var(--miuix-primary)",
  }),
} as const;

export interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value: string;
  onValueChange: (value: string) => void;
  label?: string;
  useLabelAsPlaceholder?: boolean;
  insideMargin?: string | number;
  colors?: TextFieldColors;
  textStyle?: React.CSSProperties;
  enabled?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  clearable?: boolean;
  cornerRadius?: number;
}

export function TextField({
  value,
  onValueChange,
  label,
  useLabelAsPlaceholder = false,
  insideMargin = TextFieldDefaults.InsideMargin,
  colors = TextFieldDefaults.textFieldColors(),
  textStyle,
  enabled,
  disabled,
  placeholder,
  leadingIcon,
  trailingIcon,
  clearable = false,
  cornerRadius = TextFieldDefaults.CornerRadius,
  className,
  style,
  ...rest
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  const isDisabled = disabled ?? (enabled === false);
  const hasFloatingLabel = Boolean(label && !useLabelAsPlaceholder);
  const isLabelFloated = hasFloatingLabel && (focused || value.length > 0);
  const resolvedPlaceholder = useLabelAsPlaceholder && label ? label : placeholder;

  return (
    <div className={cn("w-full", className)} style={style}>
      <div
        style={{
          borderRadius: cornerRadius,
          paddingLeft: typeof insideMargin === "number" ? insideMargin : 16,
          paddingRight: typeof insideMargin === "number" ? insideMargin : 16,
          minHeight: 55,
          backgroundColor: colors.backgroundColor,
          borderColor: focused ? colors.borderColor : "transparent",
        }}
        className={cn(
          "relative flex items-center gap-2.5 border-[1.5px] transition-colors",
          isDisabled && "opacity-50",
        )}
      >
        {leadingIcon ? (
          <span className="shrink-0 text-[var(--miuix-on-surface-variant-summary)]">
            {leadingIcon}
          </span>
        ) : null}
        <div className="relative flex flex-1 flex-col justify-center py-2">
          {hasFloatingLabel ? (
            <span
              style={{
                color: focused ? colors.borderColor : colors.labelColor,
              }}
              className={cn(
                "pointer-events-none origin-left font-medium transition-all duration-150 select-none",
                isLabelFloated
                  ? "text-[11px] leading-[1.2] -translate-y-0.5"
                  : "absolute left-0 top-1/2 -translate-y-1/2 text-[17px] leading-[1.2]",
              )}
            >
              {label}
            </span>
          ) : null}
          <input
            value={value}
            onChange={(e) => onValueChange(e.target.value)}
            onFocus={(e) => {
              setFocused(true);
              rest.onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              rest.onBlur?.(e);
            }}
            placeholder={resolvedPlaceholder}
            disabled={isDisabled}
            style={textStyle}
            className={cn(
              "w-full bg-transparent text-[17px] leading-[1.25] text-[var(--miuix-on-surface)] placeholder:text-[var(--miuix-on-secondary-container)] focus:outline-none",
              hasFloatingLabel && !isLabelFloated && "opacity-0 focus:opacity-100",
            )}
            {...rest}
          />
        </div>
        {clearable && value.length > 0 && !isDisabled ? (
          <button
            type="button"
            aria-label="Clear"
            onClick={() => onValueChange("")}
            className="miuix-sink flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--miuix-on-surface-variant-actions)] text-[var(--miuix-surface-container)] cursor-pointer"
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        ) : null}
        {trailingIcon ? (
          <span className="shrink-0 text-[var(--miuix-on-surface-variant-summary)]">
            {trailingIcon}
          </span>
        ) : null}
      </div>
    </div>
  );
}
