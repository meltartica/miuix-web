import { haptic } from "../utils/haptics";
import React, { useRef, useState } from "react";
import { MiuixSpringPresets, useFolmeSpring } from "../anim/folmeSpring";
import { holdToggleFeedback } from "../utils/toggleFeedback";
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
  tabIndex?: number;
  className?: string;
  style?: React.CSSProperties;
  "aria-label"?: string;
}

const TRAVEL_PX = 21;

export function Switch({
  checked,
  onCheckedChange,
  colors = SwitchDefaults.switchColors(),
  enabled,
  disabled,
  tabIndex,
  className,
  style,
  "aria-label": ariaLabel,
}: SwitchProps) {
  const isDisabled = disabled ?? (enabled === false);
  const isInteractive = Boolean(onCheckedChange) && !isDisabled;
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [dragFraction, setDragFraction] = useState<number | null>(null);
  const dragStartRef = useRef<{ id: number; x: number; startFrac: number; position: number | null; lastHaptic?: boolean; isRtl: boolean } | null>(null);
  const suppressClickRef = useRef(false);

  const targetFrac = dragFraction ?? Number(checked);
  const thumbPos = useFolmeSpring(targetFrac, MiuixSpringPresets.SwitchThumb, dragFraction !== null);
  const track = useFolmeSpring(Number(checked), { damping: 0.99, stiffness: 438.6 });
  const thumb = useFolmeSpring(Number(checked), { damping: 1, stiffness: 1500 });
  const thumbScale = useFolmeSpring(
    !isDisabled && (pressed || hovered || dragFraction !== null) ? 1.127 : 1,
    MiuixSpringPresets.SwitchScale,
  );

  const mix = (off: string, on: string, fraction: number) =>
    fraction <= 0 ? off : fraction >= 1 ? on : `color-mix(in oklab, ${on} ${fraction * 100}%, ${off})`;
  const trackColor = mix(
    isDisabled ? colors.disabledUncheckedTrackColor : colors.uncheckedTrackColor,
    isDisabled ? colors.disabledCheckedTrackColor : colors.checkedTrackColor,
    track,
  );
  const thumbColor = mix(
    isDisabled ? colors.disabledUncheckedThumbColor : colors.uncheckedThumbColor,
    isDisabled ? colors.disabledCheckedThumbColor : colors.checkedThumbColor,
    thumb,
  );
  const cancelPress = () => {
    dragStartRef.current = null;
    setDragFraction(null);
    setPressed(false);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={isDisabled}
      tabIndex={tabIndex}
      onClick={e => {
        if (suppressClickRef.current) {
          suppressClickRef.current = false;
          return;
        }
        if (isInteractive) {
          holdToggleFeedback(e.currentTarget);
          haptic(checked ? "toggleOff" : "toggleOn");
          onCheckedChange?.(!checked);
        }
      }}
      onPointerDown={(e) => {
        if (!isInteractive || !e.isPrimary || e.button !== 0) return;
        suppressClickRef.current = false;
        setPressed(true);
        if (e.target === e.currentTarget) return;
        dragStartRef.current = {
          id: e.pointerId,
          x: e.clientX,
          startFrac: Math.max(0, Math.min(1, thumbPos)),
          position: null,
          isRtl: getComputedStyle(e.currentTarget).direction === "rtl",
        };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const drag = dragStartRef.current;
        if (!drag || drag.id !== e.pointerId || !isInteractive) return;
        const dx = (e.clientX - drag.x) * (drag.isRtl ? -1 : 1);
        if (drag.position === null && Math.abs(dx) <= 4) return;
        const travel = TRAVEL_PX * e.currentTarget.getBoundingClientRect().width / e.currentTarget.offsetWidth;
        const previous = drag.position ?? drag.startFrac;
        drag.position = Math.max(0, Math.min(1, drag.startFrac + dx / travel));
        if (previous !== drag.position && (drag.position === 0 || drag.position === 1)) {
          drag.lastHaptic = drag.position === 1;
          haptic(drag.lastHaptic ? "toggleOn" : "toggleOff");
        }
        setDragFraction(drag.position);
      }}
      onPointerUp={(e) => {
        if (!e.isPrimary) return;
        const drag = dragStartRef.current;
        cancelPress();
        if (drag && drag.id === e.pointerId && drag.position !== null && isInteractive) {
          suppressClickRef.current = true;
          const next = drag.position >= 0.5;
          if (drag.lastHaptic !== next && Math.abs(drag.position - drag.startFrac) >= 1 / TRAVEL_PX) {
            haptic(next ? "toggleOn" : "toggleOff");
          }
          if (next !== checked) onCheckedChange?.(next);
        }
      }}
      onLostPointerCapture={cancelPress}
      onPointerCancel={cancelPress}
      onPointerEnter={e => setHovered(e.pointerType === "mouse")}
      onPointerLeave={() => {
        if (!dragStartRef.current) setPressed(false);
        setHovered(false);
      }}
      onKeyDown={e => {
        if (e.key === " " || e.key === "Enter") {
          suppressClickRef.current = false;
          setPressed(isInteractive);
        }
      }}
      onKeyUp={() => setPressed(false)}
      onBlur={cancelPress}
      className={cn(
        "relative inline-flex h-[28px] w-[49px] shrink-0 items-center overflow-hidden rounded-full touch-pan-y",
        isInteractive ? "miuix-toggle-feedback cursor-pointer" : isDisabled ? "cursor-not-allowed" : "cursor-default",
        className,
      )}
      style={{
        backgroundColor: trackColor,
        ...style,
      }}
    >
      <span
        aria-hidden="true"
        className="absolute h-[20px] w-[20px] rounded-full"
        style={{
          insetInlineStart: 4 + thumbPos * TRAVEL_PX,
          transform: `scale(${thumbScale})`,
          zIndex: 1,
          backgroundColor: thumbColor,
        }}
      />
    </button>
  );
}
