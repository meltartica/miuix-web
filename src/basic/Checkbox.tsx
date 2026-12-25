import React from "react";
import { cn } from "../utils/cn";

export type ToggleableState = "on" | "off" | "indeterminate";

export interface CheckboxColors {
  checkedForegroundColor: string;
  uncheckedForegroundColor: string;
  disabledCheckedForegroundColor: string;
  disabledUncheckedForegroundColor: string;
  checkedBackgroundColor: string;
  uncheckedBackgroundColor: string;
  disabledCheckedBackgroundColor: string;
  disabledUncheckedBackgroundColor: string;
}

export const CheckboxDefaults = {
  checkboxColors: (options?: Partial<CheckboxColors>): CheckboxColors => ({
    checkedForegroundColor: options?.checkedForegroundColor ?? "var(--miuix-on-primary)",
    uncheckedForegroundColor: options?.uncheckedForegroundColor ?? "var(--miuix-secondary)",
    disabledCheckedForegroundColor:
      options?.disabledCheckedForegroundColor ?? "var(--miuix-disabled-on-primary)",
    disabledUncheckedForegroundColor:
      options?.disabledUncheckedForegroundColor ?? "var(--miuix-disabled-on-primary)",
    checkedBackgroundColor: options?.checkedBackgroundColor ?? "var(--miuix-primary)",
    uncheckedBackgroundColor: options?.uncheckedBackgroundColor ?? "var(--miuix-secondary)",
    disabledCheckedBackgroundColor:
      options?.disabledCheckedBackgroundColor ?? "var(--miuix-disabled-primary)",
    disabledUncheckedBackgroundColor:
      options?.disabledUncheckedBackgroundColor ?? "var(--miuix-disabled-secondary)",
  }),
} as const;

export interface CheckboxProps {
  checked?: boolean;
  indeterminate?: boolean;
  state?: ToggleableState;
  onClick?: () => void;
  onCheckedChange?: (checked: boolean) => void;
  colors?: CheckboxColors;
  enabled?: boolean;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  "aria-label"?: string;
}

export function Checkbox({
  checked,
  indeterminate,
  state,
  onClick,
  onCheckedChange,
  colors = CheckboxDefaults.checkboxColors(),
  enabled,
  disabled,
  className,
  style,
  "aria-label": ariaLabel,
}: CheckboxProps) {
  const isDisabled = disabled ?? (enabled === false);
  const resolvedState: ToggleableState =
    state ?? (indeterminate ? "indeterminate" : checked ? "on" : "off");
  const isActive = resolvedState !== "off";

  const backgroundColor = isActive
    ? isDisabled
      ? colors.disabledCheckedBackgroundColor
      : colors.checkedBackgroundColor
    : isDisabled
      ? colors.disabledUncheckedBackgroundColor
      : colors.uncheckedBackgroundColor;

  const foregroundColor = isActive
    ? isDisabled
      ? colors.disabledCheckedForegroundColor
      : colors.checkedForegroundColor
    : isDisabled
      ? colors.disabledUncheckedForegroundColor
      : colors.uncheckedForegroundColor;

  const handleClick = () => {
    if (isDisabled) return;
    onClick?.();
    if (onCheckedChange) {
      onCheckedChange(resolvedState === "off");
    }
  };

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={resolvedState === "indeterminate" ? "mixed" : resolvedState === "on"}
      aria-label={ariaLabel}
      disabled={isDisabled}
      onClick={handleClick}
      className={cn(
        "miuix-sink inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full transition-colors duration-200",
        isDisabled ? "cursor-not-allowed" : "cursor-pointer",
        className,
      )}
      style={{
        backgroundColor,
        ...style,
      }}
    >
      {resolvedState === "on" ? (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke={foregroundColor}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12.5 9.5 17 19 7.5" />
        </svg>
      ) : resolvedState === "indeterminate" ? (
        <span
          className="h-[2.5px] w-[11px] rounded-full"
          style={{ backgroundColor: foregroundColor }}
        />
      ) : null}
    </button>
  );
}
