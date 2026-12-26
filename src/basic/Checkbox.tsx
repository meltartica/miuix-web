import { haptic } from "../utils/haptics";
import React from "react";
import { useFolmeSpring } from "../anim/folmeSpring";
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
  tabIndex?: number;
  className?: string;
  style?: React.CSSProperties;
  "aria-label"?: string;
}

const CHECK_PATH = "M5 9.4 L10.3 14.9 L17.9 5.1";
const INDETERMINATE_PATH = "M5 11.5 L11.5 11.5 L17.9 11.5";
const EASING = "cubic-bezier(0.4, 0, 0.2, 1)";

export function Checkbox({
  checked,
  indeterminate,
  state,
  onClick,
  onCheckedChange,
  colors = CheckboxDefaults.checkboxColors(),
  enabled,
  disabled,
  tabIndex,
  className,
  style,
  "aria-label": ariaLabel,
}: CheckboxProps) {
  const isDisabled = disabled ?? (enabled === false);
  const resolvedState: ToggleableState =
    state ?? (indeterminate ? "indeterminate" : checked ? "on" : "off");
  const isActive = resolvedState !== "off";
  const [pressed, setPressed] = React.useState(false);
  const scale = useFolmeSpring(pressed && !isDisabled ? 0.85 : 1, { damping: 0.99, stiffness: 986.96 });
  const mixed = resolvedState === "indeterminate";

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
    if (onClick || onCheckedChange) haptic(mixed ? "tick" : isActive ? "toggleOff" : "toggleOn");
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
      tabIndex={tabIndex}
      onClick={handleClick}
      onPointerDown={e => { if (e.button === 0 && e.isPrimary) setPressed(true); }}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onKeyDown={e => { if (e.key === " " || e.key === "Enter") setPressed(true); }}
      onKeyUp={() => setPressed(false)}
      onBlur={() => setPressed(false)}
      className={cn(
        "inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full",
        isDisabled ? "cursor-not-allowed" : "cursor-pointer",
        className,
      )}
      style={{
        backgroundColor,
        transform: scale === 1 ? undefined : `scale(${scale})`,
        transition: `background-color 300ms ${EASING}`,
        ...style,
      }}
    >
      <svg
        aria-hidden="true"
        width="100%"
        height="100%"
        viewBox="0 0 23 23"
        fill="none"
        stroke={foregroundColor}
        strokeWidth={2.07}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          opacity: isActive ? 1 : 0,
          transition: `opacity ${isActive ? 10 : 150}ms ${EASING}, stroke 300ms ${EASING}`,
        }}
      >
        <path
          d={mixed ? INDETERMINATE_PATH : CHECK_PATH}
          pathLength={1}
          strokeDasharray={isActive ? "0.617 1" : "0 1"}
          strokeDashoffset={isActive ? -0.186 : -0.1}
          style={{
            // Kotlin trims [0.186, 0.803], briefly reaching 0.85 at 200 ms.
            transition: [
              `d ${mixed ? 200 : 150}ms ${EASING}`,
              isActive ? `stroke-dashoffset 200ms ${EASING}` : "stroke-dashoffset 300ms linear",
              isActive
                ? "stroke-dasharray 300ms linear(0, 1.0762 66.667%, 1.057 75%, 1.017 83.333%, 1)"
                : "stroke-dasharray 300ms linear",
            ].join(", "),
          }}
        />
      </svg>
    </button>
  );
}
