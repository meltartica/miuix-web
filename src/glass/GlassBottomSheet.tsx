import React, { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { MiuixSpringPresets, useFolmeSpring } from "../anim/folmeSpring";
import { BottomSheetDefaults } from "../basic/BottomSheet";
import {
  resolveGlassEdgeStroke,
  resolveGlassMaterialStyle,
  type GlassMaterialVariant,
} from "../material/GlassMaterials";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";
import { DismissStateContext } from "../utils/dismissState";
import { GlassSheetOpaqueCardsContext } from "./GlassCard";
import { GlassMotion } from "./GlassMotion";
import { GlassTopAppBarButtonContext, GlassTopAppBarDefaults } from "./GlassTopAppBar";

// Ordered bottom-most (widest) to top-most (narrowest) with incremental Gaussian sigmas
// so combined variance matches upstream ProgressiveBlur.Top(curve = 0.25f) at 32dp (14.4px).
const SHEET_HEADER_BLUR_BANDS = [
  { blur: 1.2, solid: 60, end: 100 },
  { blur: 2.1, solid: 40, end: 72 },
  { blur: 3.6, solid: 22, end: 48 },
  { blur: 5.5, solid: 10, end: 28 },
  { blur: 11.5, solid: 0, end: 14 },
] as const;

const DISMISS_DISTANCE_PX = 150;
const DISMISS_VELOCITY_PX_PER_SEC = 800;

export const GlassBottomSheetDefaults = {
  ScrimColor: "rgba(0, 0, 0, 0.2)",
  InsideMargin: { width: 12, height: 0 } as const,
  ProgressiveBlurRadius: 32,
  ProgressiveBlurOverhang: 24,
  ButtonSize: 44,
  containerColor: () => "var(--miuix-surface)",
  material: (isDark = true): GlassMaterialVariant =>
    isDark ? "DialogGlassDark" : "DialogGlassLight",
  stroke: (isDark = true, alpha = 1) => resolveGlassEdgeStroke("middle", isDark, alpha),
  buttonFill: () => "var(--miuix-surface-container-high)",
  buttonMaterial: (isDark = true): GlassMaterialVariant =>
    isDark ? "PuredThinGlassDark" : "PuredThinGlassLight",
  buttonStroke: (isDark = true, alpha = 1) => GlassTopAppBarDefaults.buttonStroke(isDark, alpha),
};

export interface GlassBottomSheetProps {
  show: boolean;
  onDismissRequest: () => void;
  onDismissFinished?: () => void;
  enableWindowDim?: boolean;
  allowDismiss?: boolean;
  enableNestedScroll?: boolean;
  progressiveBlur?: boolean;
  scrollOffset?: number;
  title?: string;
  startAction?: ReactNode;
  endAction?: ReactNode;
  headerBottomContent?: ReactNode;
  cornerRadius?: number;
  sheetMaxWidth?: number;
  outsideMargin?: { width: number; height: number };
  insideMargin?: { width: number; height: number };
  dragHandleColor?: string;
  containerColor?: string;
  dimColor?: string;
  material?: GlassMaterialVariant;
  stroke?: string | null;
  alpha?: number;
  children: ReactNode | ((innerPaddingTop: number) => ReactNode);
  className?: string;
  style?: CSSProperties;
}

function findScrollableAncestor(target: EventTarget | null, boundary: HTMLElement): HTMLElement | null {
  if (!(target instanceof Element)) return null;
  let el: Element | null = target;
  while (el) {
    if (el instanceof HTMLElement) {
      const oy = window.getComputedStyle(el).overflowY;
      if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight + 1) {
        return el;
      }
    }
    if (el === boundary) break;
    el = el.parentElement;
  }
  return null;
}

function useLinearTween(target: number, durationMs: number): number {
  const [value, setValue] = useState(target);
  const valRef = useRef(target);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const startVal = valRef.current;
    if (Math.abs(startVal - target) < 0.0001 || durationMs <= 0) {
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

function calculateSheetOffset(current: number, delta: number, allowDismiss: boolean): number {
  const next = current + delta;
  if (next < 0) {
    return Math.min(0, current + delta * 0.1);
  }
  if (!allowDismiss) {
    return Math.max(0, current + (delta > 0 ? delta * 0.1 : delta));
  }
  return next;
}

export function GlassBottomSheet({
  show,
  onDismissRequest,
  onDismissFinished,
  enableWindowDim = true,
  allowDismiss = true,
  enableNestedScroll = true,
  progressiveBlur = false,
  scrollOffset,
  title,
  startAction,
  endAction,
  headerBottomContent,
  cornerRadius = BottomSheetDefaults.cornerRadius,
  sheetMaxWidth = BottomSheetDefaults.maxWidth,
  outsideMargin = BottomSheetDefaults.outsideMargin,
  insideMargin = GlassBottomSheetDefaults.InsideMargin,
  dragHandleColor,
  containerColor,
  dimColor = GlassBottomSheetDefaults.ScrimColor,
  material,
  stroke,
  alpha = 1,
  children,
  className,
  style,
}: GlassBottomSheetProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const [mounted, setMounted] = useState(show);
  const [scrimReady, setScrimReady] = useState(false);
  const [slideTarget, setSlideTarget] = useState(0);
  const [dragTarget, setDragTarget] = useState(0);
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [dragDismissing, setDragDismissing] = useState(false);
  const [handlePressed, setHandlePressed] = useState(false);
  const [sheetHeight, setSheetHeight] = useState(320);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [internalScrollOffset, setInternalScrollOffset] = useState(0);

  const sheetRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const dragYRef = useRef(0);
  const dragVelocityRef = useRef(0);
  const dragLastYRef = useRef(0);
  const dragLastTimeRef = useRef(0);
  const handleDragActiveRef = useRef(false);
  const sheetHeightRef = useRef(320);
  const allowDismissRef = useRef(allowDismiss);
  const enableNestedScrollRef = useRef(enableNestedScroll);
  const showRef = useRef(show);
  const dragDismissingRef = useRef(false);
  const onDismissRequestRef = useRef(onDismissRequest);
  const onDismissFinishedRef = useRef(onDismissFinished);

  dragYRef.current = dragY;
  sheetHeightRef.current = sheetHeight;
  allowDismissRef.current = allowDismiss;
  enableNestedScrollRef.current = enableNestedScroll;
  showRef.current = show;
  dragDismissingRef.current = dragDismissing;
  onDismissRequestRef.current = onDismissRequest;
  onDismissFinishedRef.current = onDismissFinished;

  useEffect(() => {
    if (show) {
      setMounted(true);
      setDragDismissing(false);
      setDragTarget(0);
      setDragY(0);
      dragYRef.current = 0;
      setDragging(false);
      setInternalScrollOffset(0);
      const id = requestAnimationFrame(() => {
        setSlideTarget(1);
        setScrimReady(true);
      });
      return () => cancelAnimationFrame(id);
    } else if (mounted && !dragDismissingRef.current) {
      setSlideTarget(0);
      setScrimReady(false);
    }
  }, [show, mounted]);

  const slideProgress = useFolmeSpring(slideTarget, MiuixSpringPresets.SheetSlide);
  const settledDragY = useFolmeSpring(
    dragging ? dragY : dragTarget,
    dragDismissing ? MiuixSpringPresets.SheetSlide : MiuixSpringPresets.GlassSheetSettle,
  );

  const currentDrag = dragging ? dragY : settledDragY;
  const rawSlideOffset = sheetHeight * (1 - slideProgress);
  const rawOffset = rawSlideOffset + currentDrag;
  const offsetY = Math.max(0, rawOffset);
  const extraBottom = Math.max(0, -rawOffset);

  const draggingRef = useRef(false);
  const currentDragRef = useRef(0);
  const rawSlideOffsetRef = useRef(0);
  draggingRef.current = dragging;
  currentDragRef.current = currentDrag;
  rawSlideOffsetRef.current = rawSlideOffset;

  // Capture natural sheet height only when not dragging or overscrolling upward.
  useLayoutEffect(() => {
    if (!mounted || !sheetRef.current) return;
    const el = sheetRef.current;
    const measure = () => {
      if (draggingRef.current || currentDragRef.current < 0 || rawSlideOffsetRef.current < 0) return;
      const h = el.getBoundingClientRect().height;
      if (h > 0) setSheetHeight(h);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mounted]);

  // Measure overlaid header height for progressiveBlur band and body top padding.
  useLayoutEffect(() => {
    if (!mounted || !progressiveBlur || !headerRef.current) {
      if (!progressiveBlur) setHeaderHeight(0);
      return;
    }
    const el = headerRef.current;
    const measure = () => {
      const h = el.getBoundingClientRect().height;
      if (h > 0) setHeaderHeight(h);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mounted, progressiveBlur, title, startAction, endAction, headerBottomContent]);

  // Unmount cleanly once drag-dismiss or programmatic close reaches off-screen.
  useEffect(() => {
    if (!mounted) return;
    const threshold = Math.max(1, sheetHeight - 1);
    if (dragDismissing && currentDrag >= threshold) {
      setDragDismissing(false);
      setMounted(false);
      setSlideTarget(0);
      setDragTarget(0);
      setDragY(0);
      dragYRef.current = 0;
      onDismissRequestRef.current();
      onDismissFinishedRef.current?.();
      return;
    }
    if (!show && !dragDismissing && (offsetY >= threshold || slideProgress <= 0.002)) {
      setMounted(false);
      setDragTarget(0);
      setDragY(0);
      dragYRef.current = 0;
      onDismissFinishedRef.current?.();
    }
  }, [mounted, show, dragDismissing, currentDrag, offsetY, slideProgress, sheetHeight]);

  // Escape key dismissal.
  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && allowDismiss) onDismissRequestRef.current();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [show, allowDismiss]);

  const settleDrag = (velocityPxPerSec: number) => {
    const finalDelta = dragYRef.current;
    const shouldDismiss =
      allowDismissRef.current &&
      (velocityPxPerSec > DISMISS_VELOCITY_PX_PER_SEC ||
        (finalDelta > DISMISS_DISTANCE_PX && velocityPxPerSec > -DISMISS_VELOCITY_PX_PER_SEC));
    setDragging(false);
    if (shouldDismiss) {
      setDragDismissing(true);
      const winH = typeof window !== "undefined" ? window.innerHeight : 0;
      setDragTarget(Math.max(winH, sheetHeightRef.current, 320));
    } else {
      setDragTarget(0);
      setDragY(0);
      dragYRef.current = 0;
    }
  };

  const settleDragRef = useRef(settleDrag);
  settleDragRef.current = settleDrag;

  // Nested scroll touch delegation (preserves horizontal swipes for HorizontalPager).
  useEffect(() => {
    if (!mounted || !enableNestedScroll) return;
    const body = bodyRef.current;
    if (!body) return;

    let active = false;
    let lockedAxis: "x" | "y" | null = null;
    let gestureChecked = false;
    let canDragFromNested = false;
    let intercepting = false;
    let startX = 0;
    let startY = 0;
    let lastY = 0;
    let lastTime = 0;
    let velocity = 0;
    let scroller: HTMLElement | null = null;

    const onTouchStart = (e: TouchEvent) => {
      if (!enableNestedScrollRef.current || e.touches.length !== 1) return;
      const t = e.touches[0];
      active = true;
      lockedAxis = null;
      gestureChecked = false;
      canDragFromNested = false;
      intercepting = dragYRef.current > 0;
      startX = t.clientX;
      startY = t.clientY;
      lastY = t.clientY;
      lastTime = performance.now();
      velocity = 0;
      scroller = findScrollableAncestor(e.target, body);
      if (intercepting) {
        setDragging(true);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!active || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dxTotal = t.clientX - startX;
      const dyTotal = t.clientY - startY;
      if (lockedAxis === null) {
        if (Math.abs(dxTotal) <= 6 && Math.abs(dyTotal) <= 6) return;
        lockedAxis = Math.abs(dxTotal) >= Math.abs(dyTotal) ? "x" : "y";
      }
      if (lockedAxis === "x") return;

      const now = performance.now();
      const deltaY = t.clientY - lastY;
      const dt = Math.max(1, now - lastTime) / 1000;
      lastY = t.clientY;
      lastTime = now;

      const atTop = !scroller || scroller.scrollTop <= 0.5;
      if (!gestureChecked) {
        gestureChecked = true;
        canDragFromNested = atTop && deltaY > 0;
      }
      if (!intercepting) {
        if (canDragFromNested && deltaY > 0 && atTop && allowDismissRef.current) {
          intercepting = true;
          setDragging(true);
        } else {
          return;
        }
      }

      if (dragYRef.current <= 0 && deltaY < 0 && scroller && scroller.scrollHeight > scroller.clientHeight + 1) {
        intercepting = false;
        setDragging(false);
        setDragTarget(0);
        setDragY(0);
        dragYRef.current = 0;
        return;
      }

      if (e.cancelable) e.preventDefault();
      velocity = deltaY / dt;
      const next = calculateSheetOffset(dragYRef.current, deltaY, allowDismissRef.current);
      if (next < 0 && scroller && scroller.scrollHeight > scroller.clientHeight + 1) {
        intercepting = false;
        setDragging(false);
        setDragTarget(0);
        setDragY(0);
        dragYRef.current = 0;
        return;
      }
      dragYRef.current = next;
      setDragY(next);
    };

    const onTouchEnd = () => {
      if (!active) return;
      active = false;
      lockedAxis = null;
      if (intercepting) {
        intercepting = false;
        settleDragRef.current(velocity);
      }
      scroller = null;
    };

    body.addEventListener("touchstart", onTouchStart, { passive: true });
    body.addEventListener("touchmove", onTouchMove, { passive: false });
    body.addEventListener("touchend", onTouchEnd, { passive: true });
    body.addEventListener("touchcancel", onTouchEnd, { passive: true });
    return () => {
      body.removeEventListener("touchstart", onTouchStart);
      body.removeEventListener("touchmove", onTouchMove);
      body.removeEventListener("touchend", onTouchEnd);
      body.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [mounted, enableNestedScroll]);

  const effectiveScrollOffset = scrollOffset ?? internalScrollOffset;
  const isContentScrolled = progressiveBlur && effectiveScrollOffset > 0.5;
  const maskProgress = useLinearTween(isContentScrolled ? 1 : 0, GlassMotion.headerBandFadeMs);
  const materialProgress = useLinearTween(
    isContentScrolled ? 1 : 0,
    GlassMotion.topBarButtonFloatMs,
  );

  if (!mounted) return null;

  const blurActive =
    typeof document !== "undefined" ? !document.querySelector(".miuix-no-blur") : true;
  const useOpaqueCards = !blurActive && (Boolean(isDynamicColor) || !resolvedDark);

  const hasHeader = title != null || startAction != null || endAction != null;
  const mat = resolveGlassMaterialStyle(material, {
    resolvedDark,
    isDynamicColor,
    alpha,
    defaultPreset: "dialog",
    dynamicTintVar: "var(--miuix-surface-container)",
    dynamicTintAlpha: 0.72,
  });
  const resolvedBg = mat.backgroundColor;
  const resolvedStroke =
    stroke !== undefined
      ? (stroke ?? "none")
      : resolveGlassEdgeStroke("middle", resolvedDark, alpha);
  const resolvedBlurFilter = mat.backdropFilter;
  const resolvedHandleColor =
    dragHandleColor ??
    (resolvedDark
      ? `rgba(255, 255, 255, ${handlePressed || dragging ? "0.35" : "0.20"})`
      : `rgba(0, 0, 0, ${handlePressed || dragging ? "0.35" : "0.20"})`);

  const dragDimFactor = allowDismiss
    ? Math.max(0, 1 - Math.max(0, currentDrag) / Math.max(1, sheetHeight))
    : 1;
  const scrimOpacity = show && scrimReady && !dragDismissing ? dragDimFactor : 0;

  const scrimBase = containerColor ?? "var(--miuix-background)";
  const headerBandHeight = headerHeight + GlassBottomSheetDefaults.ProgressiveBlurOverhang;

  const headerContextValue = {
    isScrolled: isContentScrolled,
    progress: materialProgress,
    alpha: 1,
    size: GlassBottomSheetDefaults.ButtonSize,
    shape: GlassBottomSheetDefaults.ButtonSize / 2,
    material: undefined,
    stroke: resolveGlassEdgeStroke("small", resolvedDark, alpha),
    shadow: GlassTopAppBarDefaults.buttonShadow(),
  };

  const dragHandleAndTitle = (
    <>
      <div
        onPointerDown={(e) => {
          handleDragActiveRef.current = true;
          setHandlePressed(true);
          setDragging(true);
          dragLastYRef.current = e.clientY;
          dragLastTimeRef.current = performance.now();
          dragVelocityRef.current = 0;
          e.currentTarget.setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!handleDragActiveRef.current) return;
          const now = performance.now();
          const deltaY = e.clientY - dragLastYRef.current;
          const dt = Math.max(1, now - dragLastTimeRef.current) / 1000;
          dragLastYRef.current = e.clientY;
          dragLastTimeRef.current = now;
          dragVelocityRef.current = deltaY / dt;
          const next = calculateSheetOffset(dragYRef.current, deltaY, allowDismissRef.current);
          dragYRef.current = next;
          setDragY(next);
        }}
        onPointerUp={(e) => {
          if (!handleDragActiveRef.current) return;
          handleDragActiveRef.current = false;
          setHandlePressed(false);
          e.currentTarget.releasePointerCapture?.(e.pointerId);
          settleDrag(dragVelocityRef.current);
        }}
        onPointerCancel={() => {
          if (!handleDragActiveRef.current) return;
          handleDragActiveRef.current = false;
          setHandlePressed(false);
          settleDrag(0);
        }}
        className="flex h-6 w-full cursor-grab touch-none items-center justify-center active:cursor-grabbing"
      >
        <div
          className="h-1 rounded-[2px]"
          style={{
            width: handlePressed || dragging ? 55 : 45,
            transform: handlePressed || dragging ? "scaleY(1.15)" : "scaleY(1)",
            backgroundColor: resolvedHandleColor,
            transition:
              handlePressed || dragging
                ? "width 100ms ease-out, transform 100ms ease-out, background-color 100ms ease-out"
                : "width 150ms ease-out, transform 150ms ease-out, background-color 150ms ease-out",
          }}
        />
      </div>
      {hasHeader && (
        <div className="w-full shrink-0 pt-[6px] pb-3">
          <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center">
            <div className="flex items-center justify-self-start">{startAction}</div>
            <div className="min-w-0 justify-self-center px-2">
              {title != null ? (
                <h2 className="truncate text-center text-[18px] font-medium text-[var(--miuix-on-surface)]">
                  {title}
                </h2>
              ) : null}
            </div>
            <div className="flex items-center justify-self-end">{endAction}</div>
          </div>
        </div>
      )}
      {headerBottomContent}
    </>
  );

  const renderedChildrenRaw =
    typeof children === "function"
      ? children(progressiveBlur ? headerHeight : 0)
      : progressiveBlur
        ? <div style={{ paddingTop: headerHeight }}>{children}</div>
        : children;
  const renderedChildren = (
    <GlassSheetOpaqueCardsContext.Provider value={useOpaqueCards}>
      {renderedChildrenRaw}
    </GlassSheetOpaqueCardsContext.Provider>
  );

  const sheetNode = (
    <DismissStateContext.Provider value={onDismissRequest}>
      <div role="dialog" aria-modal="true" className="fixed inset-0 z-[110]">
        {/* Separate scrim sibling so opacity < 1 never becomes a Backdrop Root over the sheet. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundColor: enableWindowDim ? dimColor : "transparent",
            opacity: enableWindowDim ? scrimOpacity : 0,
            transition: dragging
              ? "none"
              : show && !dragDismissing
                ? "opacity 300ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "opacity 250ms cubic-bezier(0.55, 0, 1, 0.45)",
          }}
        />
        <div
          onClick={() => {
            if (allowDismiss) onDismissRequest();
          }}
          style={{
            paddingLeft: outsideMargin.width,
            paddingRight: outsideMargin.width,
          }}
          className="absolute inset-0 flex items-end justify-center"
        >
          <div
            ref={sheetRef}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: sheetMaxWidth,
              maxHeight: "calc(100dvh - env(safe-area-inset-top, 0px))",
              borderTopLeftRadius: cornerRadius,
              borderTopRightRadius: cornerRadius,
              paddingBottom: extraBottom,
              transform: offsetY > 0.01 ? `translate3d(0, ${offsetY.toFixed(2)}px, 0)` : undefined,
              ...style,
            }}
            className={cn("relative flex w-full flex-col overflow-hidden", className)}
          >
            {/* Dedicated Background sibling matching upstream BottomSheetOverlaySlot.Background
                so sheetRef is not a Backdrop Root hiding this glass panel from child blurs. */}
            <div
              aria-hidden="true"
              data-miuix-glass-blur="true"
              data-miuix-glass-sheet="true"
              style={
                {
                  borderTopLeftRadius: cornerRadius,
                  borderTopRightRadius: cornerRadius,
                  backgroundColor: resolvedBg,
                  backdropFilter: resolvedBlurFilter,
                  WebkitBackdropFilter: resolvedBlurFilter,
                  ...(containerColor ? { "--miuix-glass-sheet-fallback": containerColor } : {}),
                } as CSSProperties
              }
              className="pointer-events-none absolute inset-0 z-0"
            />
            {progressiveBlur ? (
              <>
                <div
                  ref={bodyRef}
                  onScrollCapture={(e) => {
                    if (scrollOffset !== undefined) return;
                    const target = e.target as HTMLElement | null;
                    if (target && typeof target.scrollTop === "number") {
                      setInternalScrollOffset(target.scrollTop);
                    }
                  }}
                  style={{
                    paddingLeft: insideMargin.width,
                    paddingRight: insideMargin.width,
                    paddingBottom: insideMargin.height,
                  }}
                  className="relative z-10 flex min-h-0 flex-1 flex-col"
                >
                  {renderedChildren}
                </div>

                {/* Progressive header blur band (no opacity < 1 on backdrop-filter parent). */}
                <div
                  aria-hidden="true"
                  style={{ height: headerBandHeight }}
                  className="pointer-events-none absolute inset-x-0 top-0 z-20"
                >
                  {maskProgress > 0.001
                    ? SHEET_HEADER_BLUR_BANDS.map((band, idx) => {
                        const mask = `linear-gradient(to bottom, black 0%, black ${band.solid}%, transparent ${band.end}%)`;
                        return (
                          <div
                            key={idx}
                            data-miuix-glass-blur="true"
                            style={{
                              backdropFilter: `blur(${(band.blur * maskProgress).toFixed(1)}px)`,
                              WebkitBackdropFilter: `blur(${(band.blur * maskProgress).toFixed(1)}px)`,
                              maskImage: mask,
                              WebkitMaskImage: mask,
                            }}
                            className="absolute inset-0"
                          />
                        );
                      })
                    : null}
                  <div
                    data-miuix-glass-sheet-scrim="true"
                    style={{
                      opacity: maskProgress,
                      background: `linear-gradient(to bottom, color-mix(in srgb, ${scrimBase} 60%, transparent) 0%, color-mix(in srgb, ${scrimBase} 49%, transparent) 25%, color-mix(in srgb, ${scrimBase} 36%, transparent) 50%, color-mix(in srgb, ${scrimBase} 18%, transparent) 75%, color-mix(in srgb, ${scrimBase} 6%, transparent) 90%, transparent 100%)`,
                    }}
                    className="absolute inset-0"
                  />
                </div>

                <div
                  ref={headerRef}
                  style={{
                    paddingLeft: insideMargin.width,
                    paddingRight: insideMargin.width,
                  }}
                  className="absolute inset-x-0 top-0 z-30"
                >
                  <GlassTopAppBarButtonContext.Provider value={headerContextValue}>
                    {dragHandleAndTitle}
                  </GlassTopAppBarButtonContext.Provider>
                </div>
              </>
            ) : (
              <>
                <div
                  style={{
                    paddingLeft: insideMargin.width,
                    paddingRight: insideMargin.width,
                  }}
                  className="relative z-10 shrink-0"
                >
                  {dragHandleAndTitle}
                </div>
                <div
                  ref={bodyRef}
                  style={{
                    paddingLeft: insideMargin.width,
                    paddingRight: insideMargin.width,
                    paddingBottom: insideMargin.height,
                  }}
                  className="relative z-10 min-h-0 flex-1 overflow-y-auto no-scrollbar"
                >
                  {renderedChildren}
                </div>
              </>
            )}

            {/* Foreground bloom edge stroke clipped at bottom edge, matching glassBottomSheetEdgeStroke. */}
            {resolvedStroke !== "none" ? (
              <div
                aria-hidden="true"
                style={{
                  borderTopLeftRadius: cornerRadius,
                  borderTopRightRadius: cornerRadius,
                  boxShadow: resolvedStroke,
                }}
                className="pointer-events-none absolute inset-x-0 top-0 -bottom-[4px] z-40"
              />
            ) : null}
          </div>
        </div>
      </div>
    </DismissStateContext.Provider>
  );

  return typeof document !== "undefined" ? createPortal(sheetNode, document.body) : sheetNode;
}
