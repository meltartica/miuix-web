import React, { useEffect, useRef, useState } from "react";
import { cn } from "../utils/cn";

export const ScrollBarDefaults = {
  ThumbWidth: 3.64,
  EndPadding: 3.46,
  ThumbMinLength: 36,
  FadeDelayMillis: 1000,
  FadeDurationMillis: 500,
  TouchTargetWidth: 24,
  DragThumbWidth: 6,
  ThumbAlpha: 0.1,
  DragThumbAlpha: 0.3,
  DragAnimationDurationMillis: 150,
} as const;

export interface VerticalScrollBarProps {
  /** Optional scroll container ref; defaults to window scrolling when omitted. */
  scrollRef?: React.RefObject<HTMLElement | null>;
  /** Top track inset in px (e.g. below TopAppBar). */
  topInset?: number;
  /** Bottom track inset in px (e.g. above NavigationBar). */
  bottomInset?: number;
  thumbWidth?: number;
  thumbMinLength?: number;
  endPadding?: number;
  isFadeEnabled?: boolean;
  interactive?: boolean;
  className?: string;
}

export interface HorizontalScrollBarProps
  extends Omit<VerticalScrollBarProps, "topInset" | "bottomInset"> {
  startInset?: number;
  endInset?: number;
}

export function HorizontalScrollBar({ startInset, endInset, ...props }: HorizontalScrollBarProps) {
  return <ScrollBar {...props} horizontal before={startInset} after={endInset} />;
}

export function VerticalScrollBar({ topInset, bottomInset, ...props }: VerticalScrollBarProps) {
  return <ScrollBar {...props} horizontal={false} before={topInset} after={bottomInset} />;
}

function ScrollBar({
  horizontal,
  scrollRef,
  before = 0,
  after = 0,
  thumbWidth = ScrollBarDefaults.ThumbWidth,
  thumbMinLength = ScrollBarDefaults.ThumbMinLength,
  endPadding = ScrollBarDefaults.EndPadding,
  isFadeEnabled = true,
  interactive = true,
  className,
}: VerticalScrollBarProps & { horizontal: boolean; before?: number; after?: number }) {
  const [metrics, setMetrics] = useState({
    rtl: false,
    offset: 0,
    extent: 0,
    viewport: 0,
  });
  const [visible, setVisible] = useState(!isFadeEnabled);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fadeTimerRef = useRef<number | null>(null);
  const dragStartAxisRef = useRef(0);
  const dragStartScrollRef = useRef(0);

  const scheduleFade = () => {
    if (!isFadeEnabled) return;
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
    }
    fadeTimerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, ScrollBarDefaults.FadeDelayMillis);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const container = scrollRef?.current ?? null;

    const readMetrics = () => {
      const el = container ?? document.documentElement;
      const rtl = getComputedStyle(el).direction === "rtl";
      const pos = horizontal
        ? (container?.scrollLeft ?? window.scrollX)
        : (container?.scrollTop ?? window.scrollY);
      setMetrics({
        rtl,
        offset: horizontal && rtl ? -pos : pos,
        extent: horizontal ? el.scrollWidth : el.scrollHeight,
        viewport: horizontal ? el.clientWidth : el.clientHeight,
      });
    };

    const onScroll = () => {
      readMetrics();
      setVisible(true);
      scheduleFade();
    };

    readMetrics();
    const target: EventTarget = container ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", readMetrics, { passive: true });

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(readMetrics);
      const el = container ?? document.documentElement;
      ro.observe(el);
      for (const child of el.children) ro.observe(child);
    }

    return () => {
      target.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", readMetrics);
      ro?.disconnect();
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
      }
    };
  }, [scrollRef, isFadeEnabled, horizontal]);

  useEffect(() => {
    if (!isFadeEnabled) {
      setVisible(true);
    } else if (hovered || dragging) {
      setVisible(true);
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
      }
    } else if (visible) {
      scheduleFade();
    }
  }, [isFadeEnabled, hovered, dragging]);

  const maxScroll = Math.max(0, metrics.extent - metrics.viewport);
  if (maxScroll <= 1 || metrics.viewport <= 0) return null;

  const trackLength = Math.max(0, metrics.viewport - before - after);
  if (trackLength <= thumbMinLength) return null;

  const ratio = metrics.viewport / metrics.extent;
  const thumbLength = Math.max(thumbMinLength, Math.min(trackLength, trackLength * ratio));
  const maxThumbOffset = Math.max(1, trackLength - thumbLength);
  const thumbOffset = Math.max(0, Math.min(1, metrics.offset / maxScroll)) * maxThumbOffset;

  const scrollToOffset = (nextOffset: number) => {
    const clamped = Math.max(0, Math.min(maxScroll, nextOffset));
    const container = scrollRef?.current ?? null;
    (container ?? window).scrollTo(
      horizontal ? { left: metrics.rtl ? -clamped : clamped } : { top: clamped },
    );
  };

  const active = dragging || hovered;
  const currentWidth = active ? ScrollBarDefaults.DragThumbWidth : thumbWidth;
  const currentAlpha = active ? ScrollBarDefaults.DragThumbAlpha : ScrollBarDefaults.ThumbAlpha;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !e.isPrimary || e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDragging(true);
    const rect = e.currentTarget.getBoundingClientRect();
    const point = horizontal
      ? metrics.rtl
        ? rect.right - e.clientX
        : e.clientX - rect.left
      : e.clientY - rect.top;
    dragStartAxisRef.current = horizontal ? e.clientX : e.clientY;
    dragStartScrollRef.current = metrics.offset;
    if (point < thumbOffset || point > thumbOffset + thumbLength) {
      dragStartScrollRef.current =
        Math.max(0, Math.min(1, (point - thumbLength / 2) / maxThumbOffset)) * maxScroll;
      scrollToOffset(dragStartScrollRef.current);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !e.isPrimary) return;
    const delta =
      ((horizontal ? e.clientX : e.clientY) - dragStartAxisRef.current) *
      (horizontal && metrics.rtl ? -1 : 1);
    const scrollDelta = (delta / maxThumbOffset) * maxScroll;
    scrollToOffset(dragStartScrollRef.current + scrollDelta);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !e.isPrimary) return;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    setDragging(false);
  };

  return (
    <div
      aria-hidden="true"
      onMouseEnter={() => interactive && setHovered(true)}
      onMouseLeave={() => interactive && setHovered(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onLostPointerCapture={() => setDragging(false)}
      style={{
        ...(horizontal
          ? {
              left: metrics.rtl ? after : before,
              right: metrics.rtl ? before : after,
              bottom: 0,
              height: ScrollBarDefaults.TouchTargetWidth,
            }
          : {
              top: before,
              bottom: after,
              [metrics.rtl ? "left" : "right"]: 0,
              width: ScrollBarDefaults.TouchTargetWidth,
            }),
        opacity: active || visible || !isFadeEnabled ? 1 : 0,
        transition: `opacity ${ScrollBarDefaults.FadeDurationMillis}ms ease`,
      }}
      className={cn(
        scrollRef ? "absolute z-30" : "fixed z-30",
        interactive ? "pointer-events-auto touch-none" : "pointer-events-none",
        className,
      )}
    >
      <div
        style={{
          ...(horizontal
            ? {
                [metrics.rtl ? "right" : "left"]: thumbOffset,
                bottom: endPadding,
                height: currentWidth,
                width: thumbLength,
              }
            : {
                top: thumbOffset,
                [metrics.rtl ? "left" : "right"]: endPadding,
                width: currentWidth,
                height: thumbLength,
              }),
          backgroundColor: "var(--miuix-on-surface)",
          opacity: currentAlpha,
          transition: `height ${ScrollBarDefaults.DragAnimationDurationMillis}ms ease, width ${ScrollBarDefaults.DragAnimationDurationMillis}ms ease, opacity ${ScrollBarDefaults.DragAnimationDurationMillis}ms ease`,
        }}
        className="absolute rounded-full"
      />
    </div>
  );
}
