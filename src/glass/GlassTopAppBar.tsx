import React, { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { TopAppBar, type TopAppBarProps } from "../basic/TopAppBar";
import {
  GlassShadowsCss,
  resolveGlassEdgeStroke,
  type GlassMaterialVariant,
} from "../material/GlassMaterials";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";
import { GlassMotion } from "./GlassMotion";

function useLinearTween(target: number, durationMs: number): number {
  const [value, setValue] = useState(target);
  const valRef = useRef(target);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const startVal = valRef.current;
    if (Math.abs(startVal - target) < 0.0001) {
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

export interface GlassTopAppBarButtonContextValue {
  isScrolled: boolean;
  progress: number;
  alpha: number;
  size: number;
  shape?: number;
  material?: GlassMaterialVariant;
  fill?: string;
  stroke?: string | null;
  shadow?: string | null;
}

export const GlassTopAppBarButtonContext = createContext<GlassTopAppBarButtonContextValue | null>(null);

export function useGlassTopAppBarButtonState(): GlassTopAppBarButtonContextValue | null {
  return useContext(GlassTopAppBarButtonContext);
}

export const GlassTopAppBarDefaults = {
  HorizontalPadding: 12,
  RampStart: 0,
  RampDistance: 32,
  TitleBlurRadius: 8,
  ButtonSize: 44,
  ProgressiveBlurRadius: 20,
  ProgressiveBlurOverhang: 18,
  ProgressiveBlurRampDistance: 48,
  PressedContentAlpha: 0.6,
  BandOverhang: 18,
  buttonFill: () => "var(--miuix-surface-container-high)",
  buttonStroke: (isDark = true, alpha = 1) => resolveGlassEdgeStroke("small", isDark, alpha),
  buttonShadow: () => GlassShadowsCss.Regular,
  buttonPressedOverlay: (isDark = false) =>
    isDark ? "rgba(255, 255, 255, 0.14)" : "rgba(0, 0, 0, 0.10)",
};

export interface GlassTopAppBarProps extends TopAppBarProps {
  isContentScrolled?: boolean;
  expandable?: boolean;
  bandOverhang?: number;
  material?: GlassMaterialVariant;
  alpha?: number;
  buttonSize?: number;
  buttonShape?: number;
  fill?: string;
  stroke?: string | null;
  buttonShadow?: string | null;
  titleAlpha?: () => number;
  bottomContent?: ReactNode;
}

export function GlassTopAppBar({
  className,
  horizontalPadding = GlassTopAppBarDefaults.HorizontalPadding,
  titleBlurRadius = GlassTopAppBarDefaults.TitleBlurRadius,
  progressiveBlur = false,
  isContentScrolled,
  expandable = true,
  bandOverhang = GlassTopAppBarDefaults.BandOverhang,
  material,
  alpha = 1,
  buttonSize = GlassTopAppBarDefaults.ButtonSize,
  buttonShape,
  fill,
  stroke,
  buttonShadow,
  titleAlpha,
  bottomContent,
  ...props
}: GlassTopAppBarProps) {
  const { resolvedDark } = useMiuixTheme();
  const [scrollY, setScrollY] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const scrollEl =
      (wrapRef.current?.closest('[data-miuix-scroll-container="true"]') as HTMLElement | null) ??
      null;
    const onScroll = () => setScrollY(scrollEl ? scrollEl.scrollTop : window.scrollY);
    onScroll();
    const target: EventTarget = scrollEl ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, []);

  const scrolled = isContentScrolled ?? scrollY > 1;
  const materialProgress = useLinearTween(scrolled ? 1 : 0, GlassMotion.topBarButtonFloatMs);

  const resolvedStroke =
    stroke !== undefined ? stroke : resolveGlassEdgeStroke("small", resolvedDark, alpha);
  const resolvedShadow =
    buttonShadow !== undefined ? buttonShadow : GlassShadowsCss.Regular;

  return (
    <div ref={wrapRef} className="contents">
      <GlassTopAppBarButtonContext.Provider
        value={{
          isScrolled: scrolled,
          progress: materialProgress,
          alpha,
          size: buttonSize,
          shape: buttonShape,
          material,
          fill,
          stroke: resolvedStroke,
          shadow: resolvedShadow,
        }}
      >
        <TopAppBar
          color="transparent"
          expandable={expandable}
          progressiveBlur={progressiveBlur}
          isContentScrolled={scrolled}
          bandOverhang={bandOverhang}
          titleAlpha={titleAlpha}
          horizontalPadding={horizontalPadding}
          titleBlurRadius={titleBlurRadius}
          bottomContent={bottomContent}
          className={cn(className)}
          {...props}
        />
      </GlassTopAppBarButtonContext.Provider>
    </div>
  );
}
