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

export function VerticalScrollBar({
  scrollRef,
  topInset = 0,
  bottomInset = 0,
  thumbWidth = ScrollBarDefaults.ThumbWidth,
  thumbMinLength = ScrollBarDefaults.ThumbMinLength,
  endPadding = ScrollBarDefaults.EndPadding,
  isFadeEnabled = true,
  interactive = true,
  className,
}: VerticalScrollBarProps) {
  const [metrics, setMetrics] = useState({
    scrollTop: 0,
    scrollHeight: 0,
    viewportHeight: 0,
  });
  const [visible, setVisible] = useState(!isFadeEnabled);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fadeTimerRef = useRef<number | null>(null);
  const dragStartYRef = useRef(0);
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
      if (container) {
        setMetrics({
          scrollTop: container.scrollTop,
          scrollHeight: container.scrollHeight,
          viewportHeight: container.clientHeight,
        });
      } else {
        setMetrics({
          scrollTop: window.scrollY,
          scrollHeight: document.documentElement.scrollHeight,
          viewportHeight: window.innerHeight,
        });
      }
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
      ro.observe(container ?? document.documentElement);
    }

    return () => {
      target.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", readMetrics);
      ro?.disconnect();
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
      }
    };
  }, [scrollRef, isFadeEnabled]);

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

  const maxScroll = Math.max(0, metrics.scrollHeight - metrics.viewportHeight);
  if (maxScroll <= 1 || metrics.viewportHeight <= 0) return null;

  const trackHeight = Math.max(0, metrics.viewportHeight - topInset - bottomInset);
  if (trackHeight <= thumbMinLength) return null;

  const ratio = metrics.viewportHeight / metrics.scrollHeight;
  const thumbLength = Math.max(thumbMinLength, Math.min(trackHeight, trackHeight * ratio));
  const maxThumbOffset = Math.max(1, trackHeight - thumbLength);
  const thumbOffset = (metrics.scrollTop / maxScroll) * maxThumbOffset;

  const scrollToOffset = (nextScrollTop: number) => {
    const clamped = Math.max(0, Math.min(maxScroll, nextScrollTop));
    const container = scrollRef?.current ?? null;
    if (container) {
      container.scrollTop = clamped;
    } else {
      window.scrollTo({ top: clamped });
    }
  };

  const active = dragging || hovered;
  const currentWidth = active ? ScrollBarDefaults.DragThumbWidth : thumbWidth;
  const currentAlpha = active ? ScrollBarDefaults.DragThumbAlpha : ScrollBarDefaults.ThumbAlpha;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDragging(true);
    dragStartYRef.current = e.clientY;
    dragStartScrollRef.current = metrics.scrollTop;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const dy = e.clientY - dragStartYRef.current;
    const scrollDelta = (dy / maxThumbOffset) * maxScroll;
    scrollToOffset(dragStartScrollRef.current + scrollDelta);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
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
      style={{
        top: topInset,
        bottom: bottomInset,
        width: ScrollBarDefaults.TouchTargetWidth,
        opacity: visible || !isFadeEnabled ? 1 : 0,
        transition: `opacity ${ScrollBarDefaults.FadeDurationMillis}ms ease`,
      }}
      className={cn(
        scrollRef ? "absolute right-0 z-30" : "fixed right-0 z-30",
        interactive ? "pointer-events-auto touch-none" : "pointer-events-none",
        className,
      )}
    >
      <div
        style={{
          top: thumbOffset,
          right: endPadding,
          width: currentWidth,
          height: thumbLength,
          backgroundColor: "var(--miuix-on-surface)",
          opacity: currentAlpha,
          transition: `width ${ScrollBarDefaults.DragAnimationDurationMillis}ms ease, opacity ${ScrollBarDefaults.DragAnimationDurationMillis}ms ease`,
        }}
        className="absolute rounded-full"
      />
    </div>
  );
}
