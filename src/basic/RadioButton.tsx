import React from "react";
import { cn } from "../utils/cn";

export interface RadioButtonColors {
  selectedColor: string;
  disabledSelectedColor: string;
}

export const RadioButtonDefaults = {
  radioButtonColors: (options?: Partial<RadioButtonColors>): RadioButtonColors => ({
    selectedColor: options?.selectedColor ?? "var(--miuix-primary)",
    disabledSelectedColor:
      options?.disabledSelectedColor ?? "var(--miuix-disabled-primary)",
  }),
} as const;

export interface RadioButtonProps {
  selected: boolean;
  onClick?: () => void;
  colors?: RadioButtonColors;
  enabled?: boolean;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  "aria-label"?: string;
}

export function RadioButton({
  selected,
  onClick,
  colors = RadioButtonDefaults.radioButtonColors(),
  enabled,
  disabled,
  className,
  style,
  "aria-label": ariaLabel,
}: RadioButtonProps) {
  const isDisabled = disabled ?? (enabled === false);
  const strokeColor = isDisabled ? colors.disabledSelectedColor : colors.selectedColor;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={ariaLabel}
      disabled={isDisabled}
      onClick={() => !isDisabled && onClick?.()}
      style={style}
      className={cn(
        "miuix-sink inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full transition-opacity duration-200",
        isDisabled ? "cursor-not-allowed" : "cursor-pointer",
        className,
      )}
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 56 56"
        fill="none"
        stroke={strokeColor}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn(
          "transition-all duration-200",
          selected ? "opacity-100 scale-100" : "opacity-0 scale-75",
        )}
      >
        <path d="M 10.9 29 L 23.1 40.8 L 44 16" />
      </svg>
    </button>
  );
}
