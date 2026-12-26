import React, { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { MiuixSpringPresets, useFolmeSpring } from "../anim/folmeSpring";
import { useSquircleClip } from "../squircle/useSquircle";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";
import { DismissStateContext } from "../utils/dismissState";

const DISMISS_DISTANCE_PX = 150;
const DISMISS_VELOCITY_PX_PER_SEC = 800;

export const BottomSheetDefaults = {
  cornerRadius: 28,
  maxWidth: 640,
  outsideMargin: { width: 0, height: 0 } as const,
  insideMargin: { width: 24, height: 0 } as const,
  backgroundColor: () => "var(--miuix-surface)",
  dragHandleColor: () =>
    "color-mix(in srgb, var(--miuix-on-surface-variant-summary) 20%, transparent)",
};

export type SheetMotion = "Default" | "Glass";

export interface BottomSheetProps {
  show: boolean;
  onDismissRequest?: () => void;
  onDismissFinished?: () => void;
  title?: string;
  startAction?: ReactNode;
  endAction?: ReactNode;
  backgroundColor?: string;
  enableWindowDim?: boolean;
  cornerRadius?: number;
  sheetMaxWidth?: number;
  outsideMargin?: { width: number; height: number };
  insideMargin?: { width: number; height: number };
  defaultWindowInsetsPadding?: boolean;
  dragHandleColor?: string;
  allowDismiss?: boolean;
  enableNestedScroll?: boolean;
  renderInRootScaffold?: boolean;
  dimColor?: string;
  motion?: SheetMotion;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

function findScrollableAncestor(target: EventTarget | null, boundary: HTMLElement): HTMLElement | null {
  if (!(target instanceof Element)) return null;
  let el: Element | null = target;
  while (el && el !== boundary) {
    if (el instanceof HTMLElement) {
      const oy = window.getComputedStyle(el).overflowY;
      if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight + 1) {
        return el;
      }
    }
    el = el.parentElement;
  }
  return null;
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

export function BottomSheet({
  show,
  onDismissRequest,
  onDismissFinished,
  title,
  startAction,
  endAction,
  backgroundColor,
  enableWindowDim = true,
  cornerRadius = BottomSheetDefaults.cornerRadius,
  sheetMaxWidth = BottomSheetDefaults.maxWidth,
  outsideMargin = BottomSheetDefaults.outsideMargin,
  insideMargin = BottomSheetDefaults.insideMargin,
  dragHandleColor,
  allowDismiss = true,
  enableNestedScroll = true,
  dimColor = "var(--miuix-window-dimming)",
  motion = "Default",
  children,
  className,
  style,
}: BottomSheetProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const [mounted, setMounted] = useState(show);
  const [slideTarget, setSlideTarget] = useState(show ? 1 : 0);
  const [dragTarget, setDragTarget] = useState(0);
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [dragDismissing, setDragDismissing] = useState(false);
  const [handlePressed, setHandlePressed] = useState(false);
  const [sheetHeight, setSheetHeight] = useState(320);

  const sheetRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const sheetSquircle = useSquircleClip<HTMLDivElement>({
    topStart: cornerRadius,
    topEnd: cornerRadius,
    bottomEnd: 0,
    bottomStart: 0,
    externalRef: sheetRef,
  });

  const dragYRef = useRef(0);
  const dragVelocityRef = useRef(0);
  const dragLastYRef = useRef(0);
  const dragLastTimeRef = useRef(0);
  const handleDragActiveRef = useRef(false);
  const sheetHeightRef = useRef(320);
  const allowDismissRef = useRef(allowDismiss);
  const enableNestedScrollRef = useRef(enableNestedScroll);
  const dragDismissingRef = useRef(false);
  const onDismissRequestRef = useRef(onDismissRequest);
  const onDismissFinishedRef = useRef(onDismissFinished);

  dragYRef.current = dragY;
  sheetHeightRef.current = sheetHeight;
  allowDismissRef.current = allowDismiss;
  enableNestedScrollRef.current = enableNestedScroll;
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
      const id = requestAnimationFrame(() => setSlideTarget(1));
      return () => cancelAnimationFrame(id);
    } else if (mounted && !dragDismissingRef.current) {
      setSlideTarget(0);
    }
  }, [show, mounted]);

  const settleConfig =
    motion === "Glass"
      ? MiuixSpringPresets.GlassSheetSettle
      : { damping: 0.85, response: 0.4 };
  const dragDismissConfig =
    motion === "Glass"
      ? MiuixSpringPresets.SheetSlide
      : { damping: 0.85, response: 0.4 };

  const slideProgress = useFolmeSpring(slideTarget, MiuixSpringPresets.SheetSlide);
  const settledDragY = useFolmeSpring(
    dragging ? dragY : dragTarget,
    dragDismissing ? dragDismissConfig : settleConfig,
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
      onDismissRequestRef.current?.();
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

  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && allowDismiss) onDismissRequestRef.current?.();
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
      setDragTarget(Math.max(sheetHeightRef.current, 320));
    } else {
      setDragTarget(0);
      setDragY(0);
      dragYRef.current = 0;
    }
  };

  const settleDragRef = useRef(settleDrag);
  settleDragRef.current = settleDrag;

  useEffect(() => {
    if (!mounted || !enableNestedScroll) return;
    const body = bodyRef.current;
    if (!body) return;

    let active = false;
    let lockedAxis: "x" | "y" | null = null;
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
      intercepting = dragYRef.current > 0;
      startX = t.clientX;
      startY = t.clientY;
      lastY = t.clientY;
      lastTime = performance.now();
      velocity = 0;
      scroller = findScrollableAncestor(e.target, body);
      if (intercepting) setDragging(true);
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
      if (!intercepting) {
        if (deltaY > 0 && atTop && allowDismissRef.current) {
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

  if (!mounted) return null;

  const hasHeader = title != null || startAction != null || endAction != null;
  const resolvedBg =
    backgroundColor ??
    (resolvedDark
      ? isDynamicColor
        ? "var(--miuix-surface-variant)"
        : "var(--miuix-background)"
      : "var(--miuix-surface)");
  const resolvedHandleColor =
    dragHandleColor ??
    `color-mix(in srgb, var(--miuix-on-surface-variant-summary) ${handlePressed || dragging ? "35%" : "20%"}, transparent)`;

  const dragDimFactor = allowDismiss
    ? Math.max(0, 1 - Math.max(0, currentDrag) / Math.max(1, sheetHeight))
    : 1;
  const scrimOpacity = show && !dragDismissing ? dragDimFactor : 0;

  const sheetNode = (
    <DismissStateContext.Provider value={onDismissRequest}>
      <div role="dialog" aria-modal="true" className="fixed inset-0 z-[110]">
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
            if (allowDismiss) onDismissRequest?.();
          }}
          style={{
            paddingLeft: outsideMargin.width,
            paddingRight: outsideMargin.width,
          }}
          className="absolute inset-0 flex items-end justify-center"
        >
          <div
            ref={sheetSquircle.ref}
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: resolvedBg,
              maxWidth: sheetMaxWidth,
              maxHeight: "calc(100dvh - env(safe-area-inset-top, 0px))",
              ...sheetSquircle.style,
              paddingLeft: insideMargin.width,
              paddingRight: insideMargin.width,
              paddingBottom: insideMargin.height + extraBottom,
              transform: `translate3d(0, ${offsetY.toFixed(2)}px, 0)`,
              ...style,
            }}
            className={cn("flex w-full flex-col overflow-hidden", className)}
          >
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
              className="flex h-6 w-full shrink-0 cursor-grab touch-none items-center justify-center active:cursor-grabbing"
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
            <div ref={bodyRef} className="min-h-0 flex-1 overflow-y-auto">
              {children}
            </div>
          </div>
        </div>
      </div>
    </DismissStateContext.Provider>
  );

  return typeof document !== "undefined" ? createPortal(sheetNode, document.body) : sheetNode;
}

export const OverlayBottomSheet = BottomSheet;
export const WindowBottomSheet = BottomSheet;
