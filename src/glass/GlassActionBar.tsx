import React, { useEffect, useRef, useState, type CSSProperties } from "react";
import { useFolmeSpring } from "../anim/folmeSpring";
import type { NavigationItem } from "../basic/NavigationBar";
import {
  GlassShadowsCss,
  resolveGlassEdgeStroke,
  resolveGlassMaterialStyle,
  scaleGlassShadow,
  type GlassMaterialVariant,
} from "../material/GlassMaterials";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";
import { GlassMotion } from "./GlassMotion";
import { GlassNavigationBarDefaults } from "./GlassNavigationBar";

export interface GlassActionBarProps {
  /** Actions displayed in order inside the floating capsule. */
  items: NavigationItem[];
  /** Invoked with the index of the activated action. */
  onAction: (index: number) => void;
  /** Whether the contextual action bar is visible. */
  visible?: boolean;
  /** Delay before entering (e.g. `100` when replacing a navigation bar). */
  enterDelayMillis?: number;
  /** Glass body material variant. */
  material?: GlassMaterialVariant;
  /** Capsule edge stroke CSS shadow or `null` to disable. */
  stroke?: string | null;
  /** Outer drop shadow CSS value or `null` to disable. */
  shadow?: string | null;
  /** Opacity multiplier for the glass surface. */
  alpha?: number;
  /** Minimum action height in px. */
  height?: number;
  /** Icon and label tint color. */
  contentColor?: string;
  /** Momentary pressed capsule tint color. */
  indicatorColor?: string;
  className?: string;
  style?: CSSProperties;
}

function useLinearOpacityTween(target: number, durationMs: number): number {
  const [value, setValue] = useState(target);
  const valRef = useRef(target);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const startVal = valRef.current;
    if (Math.abs(startVal - target) < 0.0005) {
      valRef.current = target;
      setValue(target);
      return;
    }
    if (durationMs <= 0) {
      valRef.current = target;
      setValue(target);
      return;
    }
    let startTime: number | null = null;
    let rafId = 0;
    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const t = Math.min(1, (now - startTime) / durationMs);
      const next = startVal + (target - startVal) * t;
      valRef.current = next;
      setValue(next);
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return value;
}

/**
 * Centered floating glass bar for contextual actions (mirrors `GlassActionBar.kt` +
 * `GlassPressGuard.kt`). Shares capsule and item styling with `GlassNavigationBar` and cancels
 * held presses across visibility transitions.
 */
export function GlassActionBar({
  items,
  onAction,
  visible = true,
  enterDelayMillis = 0,
  material,
  stroke,
  shadow,
  alpha = 1,
  height = GlassNavigationBarDefaults.Height,
  contentColor = "var(--miuix-on-background)",
  indicatorColor,
  className,
  style,
}: GlassActionBarProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const [presented, setPresented] = useState(visible && enterDelayMillis === 0);
  const [pressedIdx, setPressedIdx] = useState<number | null>(null);

  // Mirrors rememberVisibilityPressGuard(visible): invalidates presses across visibility changes.
  const visibleSessionRef = useRef<number | null>(visible ? 1 : null);
  const sessionCounterRef = useRef(1);
  const pressSessionRef = useRef<number | null>(null);

  useEffect(() => {
    if (visible) {
      sessionCounterRef.current += 1;
      visibleSessionRef.current = sessionCounterRef.current;
    } else {
      visibleSessionRef.current = null;
      pressSessionRef.current = null;
      setPressedIdx(null);
    }
  }, [visible]);

  useEffect(() => {
    if (!visible) {
      setPresented(false);
      return;
    }
    if (presented) return;
    if (enterDelayMillis <= 0) {
      setPresented(true);
      return;
    }
    const timer = window.setTimeout(() => setPresented(true), enterDelayMillis);
    return () => window.clearTimeout(timer);
  }, [visible, enterDelayMillis, presented]);

  const opacity = useLinearOpacityTween(presented ? 1 : 0, GlassMotion.actionBarFadeMs);
  const offsetY = useFolmeSpring(
    presented ? 0 : GlassMotion.ACTION_BAR_OFFSET_DP,
    GlassMotion.actionBarSlide(),
  );

  if (items.length === 0) return null;
  if (!visible && !presented && opacity <= 0.001) return null;

  const mat = resolveGlassMaterialStyle(material, {
    resolvedDark,
    isDynamicColor,
    alpha,
    defaultPreset: "puredThin",
  });
  const resolvedStroke =
    stroke === null
      ? undefined
      : (stroke ?? GlassNavigationBarDefaults.stroke(resolvedDark, alpha));
  const resolvedShadow =
    shadow === null ? undefined : scaleGlassShadow(shadow ?? GlassShadowsCss.Float, alpha);
  const combinedShadow = [
    resolvedStroke && resolvedStroke !== "none" ? resolvedStroke : undefined,
    resolvedShadow,
  ]
    .filter(Boolean)
    .join(", ");

  const resolvedIndicatorColor =
    indicatorColor ?? GlassNavigationBarDefaults.indicatorPressedColor(resolvedDark, isDynamicColor);
  const hideBlurPx = (1 - Math.max(0, Math.min(1, opacity))) * GlassMotion.NAV_HIDE_BLUR_DP;
  const maxWidth = items.length * 100 + 24;

  return (
    <div
      aria-hidden={!visible || undefined}
      style={{
        paddingBottom: GlassNavigationBarDefaults.BottomPadding,
        ...style,
      }}
      className={cn(
        "pointer-events-none flex w-full justify-center px-3",
        className,
      )}
    >
      <div
        data-miuix-glass-blur="true"
        data-miuix-glass-action-bar="true"
        style={{
          maxWidth,
          opacity,
          transform: `translate3d(0, ${offsetY.toFixed(2)}px, 0)`,
          filter: hideBlurPx > 0.5 ? `blur(${hideBlurPx.toFixed(1)}px)` : undefined,
          backgroundColor: mat.backgroundColor,
          backdropFilter: mat.backdropFilter,
          WebkitBackdropFilter: mat.backdropFilter,
          boxShadow: combinedShadow || "none",
          paddingLeft: GlassNavigationBarDefaults.ContentPaddingHorizontal,
          paddingRight: GlassNavigationBarDefaults.ContentPaddingHorizontal,
        }}
        className={cn(
          "relative flex w-full items-center rounded-full",
          visible ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        {items.map((item, index) => {
          const isPressed = pressedIdx === index;
          return (
            <button
              key={item.id}
              type="button"
              disabled={!visible}
              aria-label={item.label}
              onPointerDown={() => {
                pressSessionRef.current = visibleSessionRef.current;
                if (visible && visibleSessionRef.current !== null) {
                  setPressedIdx(index);
                }
              }}
              onPointerUp={() => setPressedIdx(null)}
              onPointerLeave={() => setPressedIdx(null)}
              onPointerCancel={() => setPressedIdx(null)}
              onClick={() => {
                if (
                  !visible ||
                  visibleSessionRef.current === null ||
                  pressSessionRef.current !== visibleSessionRef.current
                ) {
                  return;
                }
                onAction(index);
              }}
              style={{
                minHeight: height,
                color: contentColor,
              }}
              className="relative flex flex-1 cursor-pointer flex-col items-center justify-center focus:outline-none"
            >
              <span
                aria-hidden="true"
                style={{
                  top: GlassNavigationBarDefaults.IndicatorPaddingVertical,
                  bottom: GlassNavigationBarDefaults.IndicatorPaddingVertical,
                  left: -GlassNavigationBarDefaults.IndicatorOverhang,
                  right: -GlassNavigationBarDefaults.IndicatorOverhang,
                  backgroundColor: isPressed ? resolvedIndicatorColor : "transparent",
                  transition: `background-color ${GlassMotion.navContentMs}ms ${GlassMotion.navContentEasing}`,
                }}
                className="pointer-events-none absolute rounded-full"
              />
              <span
                style={{
                  opacity: isPressed ? GlassNavigationBarDefaults.PressedAlpha : 1,
                  transition: `opacity ${GlassMotion.navContentMs}ms ${GlassMotion.navContentEasing}`,
                  paddingTop: GlassNavigationBarDefaults.ContentPaddingVertical,
                  paddingBottom: GlassNavigationBarDefaults.ContentPaddingVertical,
                  paddingLeft: GlassNavigationBarDefaults.IndicatorOverhang,
                  paddingRight: GlassNavigationBarDefaults.IndicatorOverhang,
                }}
                className="relative z-10 flex flex-col items-center justify-center gap-0.5"
              >
                <span className="flex items-center justify-center">{item.icon}</span>
                {item.label ? (
                  <span
                    style={{ fontSize: GlassNavigationBarDefaults.LabelSize }}
                    className="leading-tight font-medium"
                  >
                    {item.label}
                  </span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
