import React, { useState } from "react";
import { SquircleBorder, useSquircleClip } from "../squircle/SquircleSurface";
import { cn } from "../utils/cn";

export interface TextFieldColors {
  backgroundColor: string;
  labelColor: string;
  borderColor: string;
}

export const TextFieldDefaults = {
  CornerRadius: 16,
  InsideMargin: "16px",
  BorderWidth: 2,
  LabelFontSizeFloating: 10,
  LabelFontSizeNormal: 17,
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
  singleLine?: boolean;
  minLines?: number;
  maxLines?: number;
  cornerRadius?: number;
}

type LabelAnimState = "hidden" | "placeholder" | "normal" | "floating";

const LABEL_FLOATING_SCALE =
  TextFieldDefaults.LabelFontSizeFloating / TextFieldDefaults.LabelFontSizeNormal;

function resolvePadding(insideMargin: string | number): { x: string; y: string; yPx: number } {
  if (typeof insideMargin === "number") {
    return { x: `${insideMargin}px`, y: `${insideMargin}px`, yPx: insideMargin };
  }
  const parts = insideMargin.trim().split(/\s+/);
  if (parts.length >= 2) {
    const parsedY = Number.parseFloat(parts[0]);
    return { x: parts[1], y: parts[0], yPx: Number.isFinite(parsedY) ? parsedY : 16 };
  }
  const parsed = Number.parseFloat(parts[0]);
  return { x: parts[0] || "16px", y: parts[0] || "16px", yPx: Number.isFinite(parsed) ? parsed : 16 };
}

export function TextField({
  value,
  onValueChange,
  label = "",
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
  singleLine = false,
  minLines = 1,
  maxLines,
  cornerRadius = TextFieldDefaults.CornerRadius,
  className,
  style,
  onFocus,
  onBlur,
  ...rest
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  const isDisabled = disabled ?? (enabled === false);
  const squircle = useSquircleClip<HTMLDivElement>({ cornerRadius });

  const labelState: LabelAnimState = !label
    ? "hidden"
    : useLabelAsPlaceholder && value.length > 0
      ? "placeholder"
      : value.length > 0
        ? "floating"
        : "normal";

  const pad = resolvePadding(insideMargin);
  const halfPadY = pad.yPx / 2;
  const hasLeading = leadingIcon != null;
  const hasTrailing = trailingIcon != null;
  const resolvedPlaceholder = !label ? placeholder : undefined;

  return (
    <div className={cn("w-full", className)} style={style}>
      <div
        ref={squircle.ref}
        style={{
          ...squircle.style,
          backgroundColor: colors.backgroundColor,
          transition: "background-color 150ms ease",
        }}
        className={cn("relative flex w-full items-center")}
      >
        {focused ? (
          <SquircleBorder
            width={TextFieldDefaults.BorderWidth}
            color={colors.borderColor}
            cornerRadius={cornerRadius}
          />
        ) : null}
        {leadingIcon ? (
          <span className="shrink-0 text-[var(--miuix-on-surface-variant-summary)]">
            {leadingIcon}
          </span>
        ) : null}
        <div
          style={{
            paddingTop: pad.y,
            paddingBottom: pad.y,
            paddingLeft: hasLeading ? 0 : pad.x,
            paddingRight: hasTrailing || (clearable && value.length > 0 && !isDisabled) ? 0 : pad.x,
          }}
          className="relative flex min-w-0 flex-1 items-center"
        >
          {labelState === "normal" || labelState === "floating" ? (
            <span
              aria-hidden="true"
              style={{
                color: colors.labelColor,
                fontSize: TextFieldDefaults.LabelFontSizeNormal,
                lineHeight: 1.25,
                fontWeight: 500,
                left: hasLeading ? 0 : pad.x,
                top: pad.y,
                transformOrigin: "left top",
                transform:
                  labelState === "floating"
                    ? `translate3d(0, ${-halfPadY}px, 0) scale(${LABEL_FLOATING_SCALE.toFixed(4)})`
                    : "translate3d(0, 0, 0) scale(1)",
                transition: "transform 150ms ease, color 150ms ease",
              }}
              className="pointer-events-none absolute select-none truncate right-4"
            >
              {label}
            </span>
          ) : null}
          {singleLine || (rest.type && rest.type !== "text") ? (
            <input
              value={value}
              onChange={(e) => onValueChange(e.target.value)}
              onFocus={(e) => {
                setFocused(true);
                onFocus?.(e);
              }}
              onBlur={(e) => {
                setFocused(false);
                onBlur?.(e);
              }}
              placeholder={resolvedPlaceholder}
              disabled={isDisabled}
              style={{
                caretColor: colors.borderColor,
                transform:
                  labelState === "floating" ? `translate3d(0, ${halfPadY}px, 0)` : undefined,
                transition: "transform 150ms ease",
                ...textStyle,
              }}
              className="w-full min-w-0 bg-transparent text-[17px] leading-[1.25] text-[var(--miuix-on-surface)] focus:outline-none"
              {...rest}
            />
          ) : (
            <textarea
              value={value}
              rows={minLines}
              onChange={(e) => onValueChange(e.target.value)}
              onFocus={(e) => {
                setFocused(true);
                onFocus?.(e as unknown as React.FocusEvent<HTMLInputElement>);
              }}
              onBlur={(e) => {
                setFocused(false);
                onBlur?.(e as unknown as React.FocusEvent<HTMLInputElement>);
              }}
              placeholder={resolvedPlaceholder}
              disabled={isDisabled}
              style={{
                caretColor: colors.borderColor,
                maxHeight: maxLines ? `${maxLines * 1.25 * 17}px` : undefined,
                transform:
                  labelState === "floating" ? `translate3d(0, ${halfPadY}px, 0)` : undefined,
                transition: "transform 150ms ease",
                ...textStyle,
              }}
              className="block [field-sizing:content] w-full min-w-0 resize-none bg-transparent text-[17px] leading-[1.25] text-[var(--miuix-on-surface)] focus:outline-none"
              {...(rest as unknown as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
            />
          )}
        </div>
        {clearable && value.length > 0 && !isDisabled ? (
          <button
            type="button"
            aria-label="Clear"
            onClick={() => onValueChange("")}
            style={{ marginRight: hasTrailing ? 8 : pad.x }}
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
