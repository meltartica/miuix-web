import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { VerticalScrollBar } from "./ScrollBar";
import { Surface } from "./Surface";
import { cn } from "../utils/cn";

function obtainDampingDistance(normalizedInput: number, range: number): number {
  const x = Math.max(0, Math.min(normalizedInput, 1));
  return (x - x * x + (x * x * x) / 3) * range;
}

function obtainTouchDistance(currentPixelOffset: number, range: number): number {
  let absPixelOffset = Math.abs(currentPixelOffset);
  const absMaxOffset = Math.abs(obtainDampingDistance(1, range));
  if (absPixelOffset <= 0) return 0;
  if (absPixelOffset >= absMaxOffset) absPixelOffset = absMaxOffset;
  const base = range - 3 * absPixelOffset;
  const part2 = Math.pow(range, 2 / 3) * Math.sign(base) * Math.pow(Math.abs(base), 1 / 3);
  return range - part2;
}

export const FabPosition = {
  Start: "start",
  Center: "center",
  End: "end",
  EndOverlay: "endOverlay",
} as const;

export type FabPosition = (typeof FabPosition)[keyof typeof FabPosition];

export const ToolbarPosition = {
  TopStart: "topStart",
  CenterStart: "centerStart",
  BottomStart: "bottomStart",
  TopEnd: "topEnd",
  CenterEnd: "centerEnd",
  BottomEnd: "bottomEnd",
  TopCenter: "topCenter",
  BottomCenter: "bottomCenter",
} as const;

export type ToolbarPosition = (typeof ToolbarPosition)[keyof typeof ToolbarPosition];

export interface WindowInsets {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
}

export interface ScaffoldProps {
  topBar?: React.ReactNode;
  bottomBar?: React.ReactNode;
  floatingActionButton?: React.ReactNode;
  floatingActionButtonPosition?: FabPosition;
  floatingToolbar?: React.ReactNode;
  floatingToolbarPosition?: ToolbarPosition;
  snackbarHost?: React.ReactNode;
  popupHost?: React.ReactNode;
  containerColor?: string;
  showScrollBar?: boolean;
  enableOverScroll?: boolean;
  /** Drag container content with the primary mouse button and coast on release. */
  enableMouseDrag?: boolean;
  enableScrollEndHaptic?: boolean;
  scrollMode?: "window" | "container";
  contentWindowInsets?: WindowInsets;
  className?: string;
  style?: React.CSSProperties;
  content?: React.ReactNode | ((padding: Required<WindowInsets>) => React.ReactNode);
  children?: React.ReactNode;
}

const FAB_SPACING = 12;
const FLOATING_TOOLBAR_SPACING = 4;

const FAB_POS_CLASS: Record<FabPosition, string> = {
  start: "left-3",
  center: "left-1/2 -translate-x-1/2",
  end: "right-3",
  endOverlay: "right-3",
};

const TOOLBAR_POS_CLASS: Record<ToolbarPosition, string> = {
  topStart: "left-0",
  centerStart: "left-0 -translate-y-1/2",
  bottomStart: "left-0",
  topEnd: "right-0",
  centerEnd: "right-0 -translate-y-1/2",
  bottomEnd: "right-0",
  topCenter: "left-1/2 -translate-x-1/2",
  bottomCenter: "left-1/2 -translate-x-1/2",
};

export function Scaffold({
  topBar,
  bottomBar,
  floatingActionButton,
  floatingActionButtonPosition = FabPosition.End,
  floatingToolbar,
  floatingToolbarPosition = ToolbarPosition.BottomCenter,
  snackbarHost,
  popupHost,
  containerColor = "var(--miuix-surface)",
  showScrollBar = true,
  enableOverScroll = true,
  enableMouseDrag = false,
  enableScrollEndHaptic = true,
  scrollMode = "window",
  contentWindowInsets,
  className,
  style,
  content,
  children,
}: ScaffoldProps) {
  const mainRef = useRef<HTMLElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const bottomBarWrapRef = useRef<HTMLDivElement>(null);
  const [topBarHeight, setTopBarHeight] = useState(topBar ? 64 : 0);
  const [bottomBarHeight, setBottomBarHeight] = useState(bottomBar ? 56 : 0);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    const measureBars = () => {
      if (topBar) {
        const headerEl = rootRef.current?.querySelector("header");
        if (headerEl) {
          setTopBarHeight(headerEl.offsetHeight);
        }
      } else {
        setTopBarHeight(0);
      }

      if (bottomBar) {
        const barEl = bottomBarWrapRef.current?.firstElementChild as HTMLElement | null;
        if (barEl) {
          const rect = barEl.getBoundingClientRect();
          const zoom = rect.height / barEl.offsetHeight || 1;
          setBottomBarHeight(Math.max(barEl.offsetHeight, Math.round((window.innerHeight - rect.top) / zoom)));
        } else {
          setBottomBarHeight(56);
        }
      } else {
        setBottomBarHeight(0);
      }
    };

    measureBars();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measureBars);
    const headerEl = rootRef.current?.querySelector("header");
    const barEl = bottomBarWrapRef.current?.firstElementChild;
    if (headerEl) ro.observe(headerEl);
    if (barEl) ro.observe(barEl);
    window.addEventListener("resize", measureBars, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureBars);
    };
  }, [topBar, bottomBar]);

  useEffect(() => {
    if ((!enableOverScroll && !(enableMouseDrag && scrollMode === "container")) || typeof window === "undefined") return;
    const scrollEl = scrollMode === "container" ? scrollContainerRef.current : null;
    if (scrollMode === "container" && !scrollEl) return;

    let offset = 0;
    let rawTouch = 0;
    let velocity = 0;
    let rafId: number | null = null;
    let lastFrameTime: number | null = null;
    let wheelTimer: number | null = null;
    let lastTouchY: number | null = null;

    const angularFrequency = (2 * Math.PI) / 0.4;
    const stiffnessOverMass = angularFrequency * angularFrequency;
    const dampingCoefficient = 2.0 * 1.0 * angularFrequency;

    const applyTransform = (val: number) => {
      const el = mainRef.current;
      if (!el) return;
      const rounded = Math.round(val);
      if (rounded === 0) {
        if (el.style.transform) el.style.transform = "";
      } else {
        el.style.transform = `translate3d(0, ${rounded}px, 0)`;
      }
    };

    const stopSpring = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastFrameTime = null;
    };

    const startSpring = () => {
      stopSpring();
      if (Math.abs(offset) < 1) {
        offset = 0;
        rawTouch = 0;
        velocity = 0;
        applyTransform(0);
        return;
      }
      const initialPos = offset;
      const tick = (now: number) => {
        if (lastFrameTime === null) {
          lastFrameTime = now;
          rafId = requestAnimationFrame(tick);
          return;
        }
        const rawDt = (now - lastFrameTime) / 1000;
        lastFrameTime = now;
        const dt = Math.max(0.001, Math.min(0.016, rawDt));
        velocity = velocity * (1 - dampingCoefficient * dt) + stiffnessOverMass * (0 - offset) * dt;
        offset += dt * velocity;

        if ((initialPos > 0 && offset <= 0) || (initialPos < 0 && offset >= 0) || Math.abs(offset) < 0.75) {
          offset = 0;
          rawTouch = 0;
          velocity = 0;
          rafId = null;
          lastFrameTime = null;
          applyTransform(0);
          return;
        }
        applyTransform(offset);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    const applyDrag = (delta: number) => {
      const range = scrollEl?.clientHeight || window.innerHeight || 800;
      if (delta === 0 || range === 0) return;
      rawTouch = Math.max(-range, Math.min(range, rawTouch + delta));
      const normalized = Math.min(Math.abs(rawTouch) / range, 1);
      offset = Math.sign(rawTouch) * obtainDampingDistance(normalized, range);
      applyTransform(offset);
    };

    const syncRawFromOffset = () => {
      const range = scrollEl?.clientHeight || window.innerHeight || 800;
      rawTouch = Math.sign(offset) * obtainTouchDistance(offset, range);
    };

    const getScrollEdges = () => {
      const scrollTop = scrollEl
        ? scrollEl.scrollTop
        : Math.max(window.scrollY, document.documentElement.scrollTop);
      const viewportH = scrollEl
        ? scrollEl.clientHeight
        : window.innerHeight || document.documentElement.clientHeight;
      const maxScroll = scrollEl
        ? Math.max(0, scrollEl.scrollHeight - viewportH)
        : Math.max(0, document.documentElement.scrollHeight - viewportH);
      return {
        maxScroll,
        atTop: scrollTop <= 2,
        atBottom: scrollTop >= maxScroll - 4,
      };
    };

    const isInsidePullToRefresh = (target: EventTarget | null) =>
      target instanceof Element && Boolean(target.closest('[data-miuix-pull-to-refresh="true"]'));

    const isInteractiveDragTarget = (target: EventTarget | null) =>
      target instanceof Element &&
      Boolean(
        target.closest(
          '[role="slider"], [role="spinbutton"], [role="tablist"], [data-miuix-pager-dragging="true"], input, textarea, select',
        ),
      );

    const onWheel = (e: WheelEvent) => {
      stopFling();
      if (!enableOverScroll || e.defaultPrevented || isInteractiveDragTarget(e.target)) return;
      if (e.ctrlKey || Math.abs(e.deltaY) < 0.5) return;
      const { atTop, atBottom } = getScrollEdges();
      const pullingTop =
        atTop && (e.deltaY < 0 || offset > 0) && !isInsidePullToRefresh(e.target);
      const pullingBottom = atBottom && (e.deltaY > 0 || offset < 0);

      if (pullingTop || pullingBottom) {
        if (rafId !== null) {
          syncRawFromOffset();
          stopSpring();
        }
        if (e.cancelable) e.preventDefault();
        const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? (scrollEl?.clientHeight || window.innerHeight) : 1;
        applyDrag(-e.deltaY * unit);
        if (!atBottom && offset < 0) {
          offset = 0;
          rawTouch = 0;
          applyTransform(0);
        } else if (!atTop && offset > 0) {
          offset = 0;
          rawTouch = 0;
          applyTransform(0);
        }
        if (wheelTimer !== null) window.clearTimeout(wheelTimer);
        wheelTimer = window.setTimeout(startSpring, 90);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      stopFling();
      if (!enableOverScroll) return;
      if (isInteractiveDragTarget(e.target)) return;
      lastTouchY = e.touches[0]?.clientY ?? null;
      if (rafId !== null) {
        syncRawFromOffset();
        stopSpring();
      }
    };

    let prevAtTop = true;
    let prevAtBottom = false;
    const maybeHapticOnEdge = (maxScroll: number, atTop: boolean, atBottom: boolean) => {
      if (!enableScrollEndHaptic || maxScroll <= 8) return;
      if ((!prevAtTop && atTop) || (!prevAtBottom && atBottom)) {
        navigator.vibrate?.(10);
      }
      prevAtTop = atTop;
      prevAtBottom = atBottom;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (lastTouchY === null || e.defaultPrevented || e.touches.length !== 1) return;
      if (isInteractiveDragTarget(e.target)) {
        lastTouchY = null;
        if (Math.abs(offset) > 0.75) startSpring();
        return;
      }
      const y = e.touches[0]?.clientY ?? lastTouchY;
      const dy = y - lastTouchY;
      lastTouchY = y;

      const { maxScroll, atTop, atBottom } = getScrollEdges();
      maybeHapticOnEdge(maxScroll, atTop, atBottom);

      if (
        (atTop && (dy > 0 || offset > 0) && !isInsidePullToRefresh(e.target)) ||
        (atBottom && (dy < 0 || offset < 0))
      ) {
        if (e.cancelable) e.preventDefault();
        applyDrag(dy);
        if (!atBottom && offset < 0) {
          offset = 0;
          rawTouch = 0;
          applyTransform(0);
        } else if (!atTop && offset > 0) {
          offset = 0;
          rawTouch = 0;
          applyTransform(0);
        }
      }
    };

    const onTouchEnd = () => {
      lastTouchY = null;
      if (Math.abs(offset) > 0.75) {
        startSpring();
      }
    };

    const dragHost = enableMouseDrag ? scrollEl : null;
    let mouse: { id: number; x: number; y: number; time: number; speed: number; active: boolean; refresh: boolean } | null = null;
    let fling: number | undefined;
    let remainder = 0;
    function stopFling() {
      if (fling !== undefined) cancelAnimationFrame(fling);
      fling = undefined;
    }

    // Consume movement in the scroll range first. Only the remainder stretches the page.
    const moveContent = (dy: number) => {
      if (rawTouch && rawTouch * dy < 0) {
        const unwind = Math.sign(dy) * Math.min(Math.abs(rawTouch), Math.abs(dy));
        applyDrag(unwind);
        dy -= unwind;
      }
      if (dragHost && !rawTouch) {
        // Keep subpixel motion when the browser rounds scrollTop to device pixels.
        dy += remainder;
        const before = dragHost.scrollTop;
        const next = Math.max(0, Math.min(before - dy, dragHost.scrollHeight - dragHost.clientHeight));
        dragHost.scrollTop = next;
        remainder = dragHost.scrollTop - next;
        dy -= before - next;
      }
      const { maxScroll, atTop, atBottom } = getScrollEdges();
      maybeHapticOnEdge(maxScroll, atTop, atBottom);
      if (enableOverScroll && ((atTop && dy > 0) || (atBottom && dy < 0))) applyDrag(dy);
      return Math.abs(dy) > 0.01;
    };

    const onPointerDown = (e: PointerEvent) => {
      stopFling();
      if (e.pointerType !== "mouse" || e.button !== 0 || !e.isPrimary || !(e.target instanceof Element)) return;
      if (isInteractiveDragTarget(e.target) || e.target.closest('[contenteditable="true"], button[role="switch"], [data-miuix-tab-scroll]')) return;
      if (scrollEl && e.target.closest('[data-miuix-scroll-container="true"]') !== scrollEl) return;
      remainder = 0;
      mouse = { id: e.pointerId, x: e.clientX, y: e.clientY, time: e.timeStamp, speed: 0, active: false, refresh: isInsidePullToRefresh(e.target) };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!mouse || mouse.id !== e.pointerId) return;
      if (!(e.buttons & 1) || (!mouse.active && e.target instanceof Element && e.target.hasPointerCapture(e.pointerId))) {
        mouse = null;
        if (offset) startSpring();
        return;
      }
      const dy = e.clientY - mouse.y;
      if (!mouse.active) {
        const dx = e.clientX - mouse.x;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 10) return;
        if (Math.abs(dx) > Math.abs(dy) || (mouse.refresh && dy > 0 && getScrollEdges().atTop)) {
          mouse = null;
          return;
        }
        if (wheelTimer !== null) window.clearTimeout(wheelTimer);
        syncRawFromOffset();
        if (Math.abs(rawTouch) < 0.01) rawTouch = 0;
        stopSpring();
        mouse.active = true;
        dragHost?.setPointerCapture(e.pointerId);
      }
      const dt = Math.max(1, e.timeStamp - mouse.time);
      mouse.speed = 0.65 * mouse.speed + 0.35 * Math.max(-4, Math.min(4, dy / dt));
      mouse.time = e.timeStamp;
      mouse.y = e.clientY;
      moveContent(dy);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!mouse || e.pointerId !== mouse.id) return;
      const gesture = mouse;
      mouse = null;
      if (!gesture.active) return;
      if (offset) return startSpring();
      if (!dragHost || e.type !== "pointerup" || e.timeStamp - gesture.time > 80) return;
      let speed = gesture.speed;
      let last = performance.now();
      const coast = (now: number) => {
        const dt = Math.max(0, Math.min(32, now - last));
        last = now;
        speed *= Math.exp(-dt / 220);
        if (Math.abs(speed) < 0.04 || moveContent(speed * dt)) {
          fling = undefined;
          if (offset) startSpring();
          return;
        }
        fling = requestAnimationFrame(coast);
      };
      fling = requestAnimationFrame(coast);
    };
    const cancelNativeDrag = (e: Event) => {
      if (mouse && dragHost) e.preventDefault();
    };

    const scrollTarget: EventTarget = scrollEl ?? window;
    dragHost?.addEventListener("dragstart", cancelNativeDrag);
    dragHost?.addEventListener("selectstart", cancelNativeDrag);
    scrollTarget.addEventListener("wheel", onWheel as EventListener, { passive: false });
    scrollTarget.addEventListener("touchstart", onTouchStart as EventListener, { passive: true });
    scrollTarget.addEventListener("touchmove", onTouchMove as EventListener, { passive: false });
    scrollTarget.addEventListener("touchend", onTouchEnd as EventListener, { passive: true });
    scrollTarget.addEventListener("touchcancel", onTouchEnd as EventListener, { passive: true });
    scrollTarget.addEventListener("pointerdown", onPointerDown as EventListener, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    // Child gestures can stop bubbling after the container observed pointerdown.
    window.addEventListener("pointerup", onPointerUp, { passive: true, capture: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true, capture: true });

    return () => {
      stopSpring();
      if (wheelTimer !== null) window.clearTimeout(wheelTimer);
      stopFling();
      dragHost?.removeEventListener("dragstart", cancelNativeDrag);
      dragHost?.removeEventListener("selectstart", cancelNativeDrag);
      scrollTarget.removeEventListener("wheel", onWheel as EventListener);
      scrollTarget.removeEventListener("touchstart", onTouchStart as EventListener);
      scrollTarget.removeEventListener("touchmove", onTouchMove as EventListener);
      scrollTarget.removeEventListener("touchend", onTouchEnd as EventListener);
      scrollTarget.removeEventListener("touchcancel", onTouchEnd as EventListener);
      scrollTarget.removeEventListener("pointerdown", onPointerDown as EventListener);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp, true);
      window.removeEventListener("pointercancel", onPointerUp, true);
      applyTransform(0);
    };
  }, [enableOverScroll, enableMouseDrag, scrollMode, enableScrollEndHaptic]);

  useEffect(() => {
    if (!enableScrollEndHaptic || typeof window === "undefined") return;
    const scrollEl = scrollMode === "container" ? scrollContainerRef.current : null;
    if (scrollMode === "container" && !scrollEl) return;

    const getMetrics = () => {
      const top = scrollEl
        ? scrollEl.scrollTop
        : Math.max(window.scrollY, document.documentElement.scrollTop);
      const vh = scrollEl
        ? scrollEl.clientHeight
        : window.innerHeight || document.documentElement.clientHeight;
      const sh = scrollEl
        ? scrollEl.scrollHeight
        : document.documentElement.scrollHeight;
      const max = Math.max(0, sh - vh);
      return {
        max,
        atTop: top <= 2,
        atBottom: top >= max - 4,
      };
    };

    let prev = getMetrics();
    const onScroll = () => {
      const curr = getMetrics();
      if (curr.max > 8) {
        if ((!prev.atTop && curr.atTop) || (!prev.atBottom && curr.atBottom)) {
          navigator.vibrate?.(10);
        }
      }
      prev = curr;
    };

    const target: EventTarget = scrollEl ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, [enableScrollEndHaptic, scrollMode]);

  const mainStyle: React.CSSProperties | undefined =
    typeof content === "function"
      ? undefined
      : {
          paddingTop: !topBar ? contentWindowInsets?.top : undefined,
          paddingBottom: bottomBar ? bottomBarHeight : contentWindowInsets?.bottom,
          paddingLeft: contentWindowInsets?.left,
          paddingRight: contentWindowInsets?.right,
        };

  const fabBottom =
    (floatingActionButtonPosition === FabPosition.EndOverlay || !bottomBar
      ? (contentWindowInsets?.bottom ?? 0)
      : bottomBarHeight) + FAB_SPACING;

  const isToolbarTop =
    floatingToolbarPosition === ToolbarPosition.TopStart ||
    floatingToolbarPosition === ToolbarPosition.TopCenter ||
    floatingToolbarPosition === ToolbarPosition.TopEnd;
  const isToolbarBottom =
    floatingToolbarPosition === ToolbarPosition.BottomStart ||
    floatingToolbarPosition === ToolbarPosition.BottomCenter ||
    floatingToolbarPosition === ToolbarPosition.BottomEnd;
  const toolbarTopInset = topBar ? topBarHeight : (contentWindowInsets?.top ?? 0);
  const toolbarBottomInset = bottomBar ? bottomBarHeight : (contentWindowInsets?.bottom ?? 0);
  const toolbarCenterBottomInset = contentWindowInsets?.bottom ?? 0;
  const toolbarStyle: React.CSSProperties = isToolbarTop
    ? { top: toolbarTopInset - FLOATING_TOOLBAR_SPACING }
    : isToolbarBottom
      ? { bottom: toolbarBottomInset + FLOATING_TOOLBAR_SPACING }
      : {
          top: `calc(${toolbarTopInset}px + (100dvh - ${toolbarTopInset + toolbarCenterBottomInset}px) / 2 - ${FLOATING_TOOLBAR_SPACING}px)`,
        };

  const resolvedContentPadding: Required<WindowInsets> = {
    top: topBar ? topBarHeight : (contentWindowInsets?.top ?? 0),
    bottom: bottomBar ? bottomBarHeight : (contentWindowInsets?.bottom ?? 0),
    left: contentWindowInsets?.left ?? 0,
    right: contentWindowInsets?.right ?? 0,
  };

  const renderedBody = typeof content === "function" ? content(resolvedContentPadding) : (content ?? children);

  return (
    <Surface
      color={containerColor}
      style={style}
      className={cn(
        "relative",
        scrollMode === "container" ? "h-dvh overflow-hidden" : "min-h-dvh overflow-x-clip",
        className,
      )}
    >
      <div
        ref={scrollContainerRef}
        data-miuix-scroll-container={scrollMode === "container" ? "true" : undefined}
        className={
          scrollMode === "container"
            ? "h-full w-full overflow-y-auto overflow-x-hidden overscroll-y-contain"
            : "contents"
        }
      >
        <div ref={rootRef} className="contents">
          {topBar}
        </div>
        <main ref={mainRef} style={mainStyle} className="w-full">
          {renderedBody}
        </main>
      </div>
      {showScrollBar && scrollMode === "window" ? (
        <VerticalScrollBar
          topInset={topBarHeight}
          bottomInset={bottomBarHeight}
        />
      ) : null}

      {floatingToolbar ? (
        <div
          style={toolbarStyle}
          className={cn("pointer-events-none fixed z-35", TOOLBAR_POS_CLASS[floatingToolbarPosition])}
        >
          {floatingToolbar}
        </div>
      ) : null}

      {floatingActionButton ? (
        <div
          style={{ bottom: fabBottom }}
          className={cn("fixed z-40", FAB_POS_CLASS[floatingActionButtonPosition])}
        >
          {floatingActionButton}
        </div>
      ) : null}

      {snackbarHost}
      {bottomBar ? (
        <div ref={bottomBarWrapRef} className="contents">
          {bottomBar}
        </div>
      ) : null}
      {popupHost}
    </Surface>
  );
}
