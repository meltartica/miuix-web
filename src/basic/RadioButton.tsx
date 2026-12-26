import { haptic } from "../utils/haptics";
import React from "react";
import { useFolmeSpring } from "../anim/folmeSpring";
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
  tabIndex?: number;
  className?: string;
  style?: React.CSSProperties;
  "aria-label"?: string;
}

const EASING = "cubic-bezier(0.4, 0, 0.2, 1)";

export function RadioButton({
  selected,
  onClick,
  colors = RadioButtonDefaults.radioButtonColors(),
  enabled,
  disabled,
  tabIndex,
  className,
  style,
  "aria-label": ariaLabel,
}: RadioButtonProps) {
  const isDisabled = disabled ?? (enabled === false);
  const [pressed, setPressed] = React.useState(false);
  const scale = useFolmeSpring(pressed && !isDisabled ? 0.85 : 1, { damping: 0.99, stiffness: 986.96 });
  const strokeColor = isDisabled ? colors.disabledSelectedColor : colors.selectedColor;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={ariaLabel}
      disabled={isDisabled}
      tabIndex={tabIndex}
      onClick={() => {
        if (!isDisabled && onClick) {
          haptic(selected ? "toggleOff" : "toggleOn");
          onClick();
        }
      }}
      onPointerDown={e => { if (e.button === 0 && e.isPrimary) setPressed(true); }}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onKeyDown={e => { if (e.key === " " || e.key === "Enter") setPressed(true); }}
      onKeyUp={() => setPressed(false)}
      onBlur={() => setPressed(false)}
      style={style}
      className={cn(
        "inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full",
        isDisabled ? "cursor-not-allowed" : "cursor-pointer",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        width="26"
        height="26"
        viewBox="0 0 56 56"
        fill="none"
        stroke={strokeColor}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          opacity: selected ? 1 : 0,
          transform: `scale(${scale})`,
          transition: `opacity ${selected ? 10 : 150}ms ${EASING}`,
        }}
      >
        <path
          d="M 10.9 29 L 23.1 40.8 L 44 16"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={selected ? 0 : 1}
          style={{
            transition: `stroke-dashoffset 300ms ${EASING}`,
          }}
        />
      </svg>
    </button>
  );
}
