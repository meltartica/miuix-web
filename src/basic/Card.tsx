import React, { useRef, useState } from "react";
import { MiuixSpringPresets, useFolmeSpring } from "../anim/folmeSpring";
import { useSquircleClip } from "../squircle/useSquircle";
import { cn } from "../utils/cn";

export type PressFeedbackType = "none" | "sink" | "tilt";

export interface CardColors {
  color: string;
  contentColor: string;
}

export const CardDefaults = {
  CornerRadius: 16,
  InsideMargin: 0,
  defaultColors: (options?: Partial<CardColors>): CardColors => ({
    color: options?.color ?? "var(--miuix-surface-container)",
    contentColor: options?.contentColor ?? "var(--miuix-on-surface-container)",
  }),
} as const;

export interface CardProps extends React.AriaAttributes {
  role?: React.AriaRole;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  cornerRadius?: number;
  insideMargin?: string | number;
  colors?: CardColors;
  pressFeedbackType?: PressFeedbackType;
  holdDownState?: boolean;
  onClick?: () => void;
  onLongPress?: () => void;
}

export function Card({
  children,
  className,
  style,
  cornerRadius = CardDefaults.CornerRadius,
  insideMargin = CardDefaults.InsideMargin,
  colors = CardDefaults.defaultColors(),
  pressFeedbackType = "none",
  holdDownState = false,
  onClick,
  onLongPress,
  role,
  ...aria
}: CardProps) {
  const isClickable = Boolean(onClick || onLongPress);
  const ref = useRef<HTMLDivElement>(null);
  const squircle = useSquircleClip<HTMLDivElement>({ cornerRadius, externalRef: ref });
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressedRef = useRef(false);
  const [pressed, setPressed] = useState(false);
  const [tiltTarget, setTiltTarget] = useState({ x: 0, y: 0, originX: "50%", originY: "50%" });

  const active = pressed || holdDownState;

  // Match Miuix PressFeedback.kt: larger cards scale less (2 / (1 + max(1, maxSide / 160)))
  let strength = 1;
  if (ref.current) {
    const rect = ref.current.getBoundingClientRect();
    const ratio = Math.max(1, Math.max(rect.width, rect.height) / 160);
    strength = 2 / (1 + ratio);
  }

  const sinkScale = useFolmeSpring(
    pressFeedbackType === "sink" && active ? 1 + (0.94 - 1) * strength : 1,
    MiuixSpringPresets.SinkFeedback,
  );
  const tiltX = useFolmeSpring(
    pressFeedbackType === "tilt" && active ? tiltTarget.x * strength : 0,
    MiuixSpringPresets.TiltFeedback,
  );
  const tiltY = useFolmeSpring(
    pressFeedbackType === "tilt" && active ? tiltTarget.y * strength : 0,
    MiuixSpringPresets.TiltFeedback,
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setPressed(true);
    if (pressFeedbackType === "tilt" && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const ox = e.clientX - rect.left;
      const oy = e.clientY - rect.top;
      setTiltTarget({
        originX: ox < rect.width / 2 ? "100%" : "0%",
        originY: oy < rect.height / 2 ? "100%" : "0%",
        x: oy < rect.height / 2 ? 8 : -8,
        y: ox < rect.width / 2 ? -8 : 8,
      });
    }
    if (onLongPress) {
      longPressedRef.current = false;
      timerRef.current = setTimeout(() => {
        longPressedRef.current = true;
        onLongPress();
      }, 500);
    }
  };

  const clearHold = () => {
    setPressed(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleClick = () => {
    if (longPressedRef.current) {
      longPressedRef.current = false;
      return;
    }
    onClick?.();
  };

  const transformStyle =
    pressFeedbackType === "sink"
      ? `scale3d(${sinkScale}, ${sinkScale}, 1)`
      : pressFeedbackType === "tilt"
        ? `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`
        : undefined;

  return (
    <div
      ref={squircle.ref}
      {...aria}
      role={role ?? (isClickable ? "button" : undefined)}
      tabIndex={isClickable ? 0 : undefined}
      onClick={isClickable ? handleClick : undefined}
      onKeyDown={
        isClickable
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
      onPointerDown={pressFeedbackType !== "none" || isClickable ? handlePointerDown : undefined}
      onPointerUp={clearHold}
      onPointerLeave={clearHold}
      onPointerCancel={clearHold}
      style={{
        ...squircle.style,
        padding: insideMargin || undefined,
        backgroundColor: colors.color,
        color: colors.contentColor,
        transform: transformStyle,
        transformOrigin:
          pressFeedbackType === "tilt"
            ? `${tiltTarget.originX} ${tiltTarget.originY}`
            : "center",
        ...style,
      }}
      className={cn(
        "overflow-hidden",
        isClickable && "cursor-pointer select-none",
        className,
      )}
    >
      {children}
    </div>
  );
}
