import React, { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { TopAppBar, type TopAppBarProps } from "../basic/TopAppBar";
import { cn } from "../utils/cn";

export interface GlassTopAppBarButtonContextValue {
  isScrolled: boolean;
  progress: number;
  alpha: number;
  size: number;
  shape?: number;
  fill?: string;
  stroke?: string | null;
  shadow?: string | null;
}

const GlassTopAppBarButtonContext = createContext<GlassTopAppBarButtonContextValue | null>(null);

export function useGlassTopAppBarButtonState(): GlassTopAppBarButtonContextValue | null {
  return useContext(GlassTopAppBarButtonContext);
}

export const GlassTopAppBarDefaults = {
  HorizontalPadding: 12,
  RampStart: 0,
  RampDistance: 32,
  TitleBlurRadius: 8,
  ButtonSize: 44,
  ProgressiveBlurRadius: 32,
  ProgressiveBlurRampDistance: 48,
  PressedContentAlpha: 0.6,
  BandOverhang: 10,
  buttonFill: () => "var(--miuix-surface-container-high)",
  buttonStroke: () =>
    "inset 0 0 0 0.75px rgba(255, 255, 255, 0.08), inset 0.5px 0.5px 0.5px rgba(255, 255, 255, 0.06)",
  buttonShadow: () => "0 2px 32px rgba(0, 0, 0, 0.05)",
  buttonPressedOverlay: () => "rgba(0, 0, 0, 0.1)",
};

export interface GlassTopAppBarProps extends TopAppBarProps {
  isContentScrolled?: boolean;
  expandable?: boolean;
  bandOverhang?: number;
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
  isContentScrolled,
  expandable = true,
  bandOverhang: _bandOverhang,
  alpha = 1,
  buttonSize = GlassTopAppBarDefaults.ButtonSize,
  buttonShape,
  fill,
  stroke,
  buttonShadow,
  titleAlpha: _titleAlpha,
  bottomContent,
  ...props
}: GlassTopAppBarProps) {
  const [scrollY, setScrollY] = useState(0);
  const wrapRef = React.useRef<HTMLDivElement>(null);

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
  const progress = !expandable
    ? 1
    : Math.min(
        1,
        Math.max(0, (scrollY - GlassTopAppBarDefaults.RampStart) / GlassTopAppBarDefaults.RampDistance),
      );
  const effectiveScrolled = isContentScrolled ?? (!expandable || scrolled);

  const bar = (
    <div ref={wrapRef} className="contents">
      <GlassTopAppBarButtonContext.Provider
        value={{
          isScrolled: effectiveScrolled,
          progress: effectiveScrolled ? Math.max(progress, 1) : 0,
          alpha,
          size: buttonSize,
          shape: buttonShape,
          fill,
          stroke,
          shadow: buttonShadow,
        }}
      >
        <TopAppBar
          color="transparent"
          expandable={expandable}
          horizontalPadding={horizontalPadding}
          titleBlurRadius={titleBlurRadius}
          className={cn(className)}
          {...props}
        />
      </GlassTopAppBarButtonContext.Provider>
    </div>
  );

  return bottomContent ? (
    <div>
      {bar}
      {bottomContent}
    </div>
  ) : (
    bar
  );
}
