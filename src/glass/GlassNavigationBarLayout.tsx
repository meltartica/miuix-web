import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useFolmeSpring } from "../anim/folmeSpring";
import { cn } from "../utils/cn";
import { GlassMotion } from "./GlassMotion";

export interface GlassNavigationBarLayoutProps {
  /** Space in px between the navigation capsule and trailing action. */
  spacing?: number;
  /** Optional independent trailing action (e.g. an icon button). */
  trailingAction?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * Lays out a glass navigation capsule and an independent trailing action with
 * animated width, spacing, scale, and opacity (mirrors `GlassNavigationBarLayout.kt`).
 */
export function GlassNavigationBarLayout({
  spacing = 12,
  trailingAction,
  className,
  style,
  children,
}: GlassNavigationBarLayoutProps) {
  const retainedActionRef = useRef<React.ReactNode>(trailingAction);
  if (trailingAction != null) {
    retainedActionRef.current = trailingAction;
  }

  const progress = useFolmeSpring(
    trailingAction != null ? 1 : 0,
    GlassMotion.navShowHide(),
  );
  const fraction = Math.max(0, Math.min(1, progress));
  const showRetained = trailingAction != null || fraction > 0.005;

  useEffect(() => {
    if (trailingAction == null && fraction <= 0.005) {
      retainedActionRef.current = null;
    }
  }, [trailingAction, fraction]);

  const presentedAction = trailingAction ?? (showRetained ? retainedActionRef.current : null);
  const actionSlotRef = useRef<HTMLDivElement>(null);
  const [measuredWidth, setMeasuredWidth] = useState<number>(54);

  useLayoutEffect(() => {
    const el = actionSlotRef.current;
    if (!el) return;
    const measure = () => {
      if (el.offsetWidth > 0) setMeasuredWidth(el.offsetWidth);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [presentedAction]);

  return (
    <div
      className={cn("flex w-full items-center justify-center", className)}
      style={style}
    >
      <div className="min-w-0 flex-1">{children}</div>
      {presentedAction != null ? (
        <div
          aria-hidden={trailingAction == null ? true : undefined}
          style={{
            width: measuredWidth * fraction,
            marginInlineStart: spacing * fraction,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "visible",
            pointerEvents: trailingAction != null ? "auto" : "none",
          }}
          className="shrink-0"
        >
          <div
            ref={actionSlotRef}
            style={{
              transform: `scale(${fraction})`,
              opacity: fraction,
              transformOrigin: "center center",
            }}
          >
            {presentedAction}
          </div>
        </div>
      ) : null}
    </div>
  );
}
