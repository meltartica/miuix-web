import React, { useState } from "react";
import { MiuixSpringPresets, useFolmeSpring } from "../anim/folmeSpring";
import { cn } from "../utils/cn";

export interface SwitchColors {
  checkedThumbColor: string;
  uncheckedThumbColor: string;
  disabledCheckedThumbColor: string;
  disabledUncheckedThumbColor: string;
  checkedTrackColor: string;
  uncheckedTrackColor: string;
  disabledCheckedTrackColor: string;
  disabledUncheckedTrackColor: string;
}

export const SwitchDefaults = {
  switchColors: (options?: Partial<SwitchColors>): SwitchColors => ({
    checkedThumbColor: options?.checkedThumbColor ?? "var(--miuix-on-primary)",
    uncheckedThumbColor: options?.uncheckedThumbColor ?? "var(--miuix-on-secondary)",
    disabledCheckedThumbColor:
      options?.disabledCheckedThumbColor ?? "var(--miuix-disabled-on-primary)",
    disabledUncheckedThumbColor:
      options?.disabledUncheckedThumbColor ?? "var(--miuix-disabled-on-secondary)",
    checkedTrackColor: options?.checkedTrackColor ?? "var(--miuix-primary)",
    uncheckedTrackColor: options?.uncheckedTrackColor ?? "var(--miuix-secondary)",
    disabledCheckedTrackColor:
      options?.disabledCheckedTrackColor ?? "var(--miuix-disabled-primary)",
    disabledUncheckedTrackColor:
      options?.disabledUncheckedTrackColor ?? "var(--miuix-disabled-secondary)",
  }),
} as const;

export interface SwitchProps {
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
  colors?: SwitchColors;
  enabled?: boolean;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  "aria-label"?: string;
}

export function Switch({
  checked,
  onCheckedChange,
  colors = SwitchDefaults.switchColors(),
  enabled,
  disabled,
  className,
  style,
  "aria-label": ariaLabel,
}: SwitchProps) {
  const isDisabled = disabled ?? (enabled === false);
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);

  const thumbPos = useFolmeSpring(checked ? 1 : 0, MiuixSpringPresets.SwitchThumb);
  const thumbScale = useFolmeSpring(
    !isDisabled && (pressed || hovered) ? 1.127 : 1,
    MiuixSpringPresets.SwitchScale,
  );

  const trackColor = checked
    ? isDisabled
      ? colors.disabledCheckedTrackColor
      : colors.checkedTrackColor
    : isDisabled
      ? colors.disabledUncheckedTrackColor
      : colors.uncheckedTrackColor;

  const thumbColor = checked
    ? isDisabled
      ? colors.disabledCheckedThumbColor
      : colors.checkedThumbColor
    : isDisabled
      ? colors.disabledUncheckedThumbColor
      : colors.uncheckedThumbColor;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={isDisabled}
      onClick={() => !isDisabled && onCheckedChange?.(!checked)}
      onPointerDown={() => !isDisabled && setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onPointerEnter={() => !isDisabled && setHovered(true)}
      onPointerLeave={() => {
        setPressed(false);
        setHovered(false);
      }}
      className={cn(
        "relative inline-flex h-[28px] w-[49px] shrink-0 items-center rounded-full transition-colors duration-200",
        isDisabled ? "cursor-not-allowed" : "cursor-pointer",
        className,
      )}
      style={{
        backgroundColor: trackColor,
        ...style,
      }}
    >
      <span
        aria-hidden="true"
        className="inline-block h-[20px] w-[20px] rounded-full shadow-sm"
        style={{
          transform: `translate3d(${4 + thumbPos * 21}px, 0, 0) scale(${thumbScale})`,
          backgroundColor: thumbColor,
        }}
      />
    </button>
  );
}
