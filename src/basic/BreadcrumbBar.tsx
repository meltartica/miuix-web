import React, { useEffect, useRef, useState } from "react";
import { SymbolIcon } from "../icons/SymbolIcon";
import { Next } from "../icons/symbols/Next";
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

export interface BreadcrumbItem {
  /** Upstream path segment */
  path?: string;
  /** Upstream optional display text */
  text?: string;
  /** Web convenience alias */
  label?: string;
  onClick?: () => void;
}

export function joinToPath(items: BreadcrumbItem[], separator = "/"): string {
  return items.map((item) => item.path ?? item.text ?? item.label ?? "").join(separator);
}

export interface BreadcrumbBarColors {
  color: string;
  highlightColor: string;
  disabledColor: string;
  separatorColor: string;
  backgroundColor: string;
  highlightBackgroundColor: string;
  disabledBackgroundColor: string;
}

export const BreadcrumbBarDefaults = {
  InsideMargin: "8px 12px",
  ItemHeight: 32,
  ItemHorizontalPadding: 10,
  ItemMaxWidth: 160,
  breadcrumbBarColors: (options?: Partial<BreadcrumbBarColors>): BreadcrumbBarColors => ({
    color: options?.color ?? "color-mix(in srgb, var(--miuix-on-background) 55%, transparent)",
    highlightColor: options?.highlightColor ?? "var(--miuix-primary)",
    disabledColor:
      options?.disabledColor ?? "var(--miuix-disabled-on-secondary-variant)",
    separatorColor:
      options?.separatorColor ?? "var(--miuix-on-surface-variant-actions)",
    backgroundColor:
      options?.backgroundColor ?? "color-mix(in srgb, var(--miuix-on-background) 10%, transparent)",
    highlightBackgroundColor:
      options?.highlightBackgroundColor ??
      "color-mix(in srgb, var(--miuix-primary) 20%, transparent)",
    disabledBackgroundColor:
      options?.disabledBackgroundColor ?? "var(--miuix-disabled-secondary-variant)",
  }),
} as const;

export interface BreadcrumbBarProps {
  items: BreadcrumbItem[];
  onItemClick?: (index: number) => void;
  highlightIndex?: number;
  enabled?: boolean;
  colors?: BreadcrumbBarColors;
  insideMargin?: string | number;
  itemMaxWidth?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function BreadcrumbBar({
  items,
  onItemClick,
  highlightIndex = items.length - 1,
  enabled = true,
  colors = BreadcrumbBarDefaults.breadcrumbBarColors(),
  insideMargin = BreadcrumbBarDefaults.InsideMargin,
  itemMaxWidth = BreadcrumbBarDefaults.ItemMaxWidth,
  className,
  style,
}: BreadcrumbBarProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hasHighlight = highlightIndex >= 0 && highlightIndex < items.length;
  const movedRef = useRef(false);

  useEffect(() => {
    const el = scrollRef.current;
    const track = trackRef.current;
    if (!el || !track || typeof window === "undefined") return;

    let offset = 0;
    let rawTouch = 0;
    let velocity = 0;
    let rafId: number | null = null;
    let lastFrameTime: number | null = null;
    let wheelTimer: number | null = null;
    let lastTouchX: number | null = null;
    let mouseDown = false;
    let mouseStartX = 0;
    let lastMouseX = 0;

    const angularFrequency = (2 * Math.PI) / 0.4;
    const stiffnessOverMass = angularFrequency * angularFrequency;
    const dampingCoefficient = 2.0 * 1.0 * angularFrequency;

    const applyTransform = (val: number) => {
      const rounded = Math.round(val);
      if (rounded === 0) {
        if (track.style.transform) track.style.transform = "";
      } else {
        track.style.transform = `translate3d(${rounded}px, 0, 0)`;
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

    const getRange = () => Math.max(200, el.clientWidth || 360);

    const applyDrag = (delta: number) => {
      const range = getRange();
      if (delta === 0) return;
      rawTouch = Math.max(-range, Math.min(range, rawTouch + delta));
      const normalized = Math.min(Math.abs(rawTouch) / range, 1);
      offset = Math.sign(rawTouch) * obtainDampingDistance(normalized, range);
      applyTransform(offset);
    };

    const syncRawFromOffset = () => {
      const range = getRange();
      rawTouch = Math.sign(offset) * obtainTouchDistance(offset, range);
    };

    const getScrollEdges = () => {
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      return {
        maxScroll,
        atStart: maxScroll > 0 && el.scrollLeft <= 1,
        atEnd: maxScroll > 0 && el.scrollLeft >= maxScroll - 2,
      };
    };

    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0;
      if (delta === 0) return;
      const { atStart, atEnd } = getScrollEdges();
      const pullingStart = atStart && (delta < 0 || offset > 0);
      const pullingEnd = atEnd && (delta > 0 || offset < 0);
      if (pullingStart || pullingEnd) {
        if (rafId !== null) {
          syncRawFromOffset();
          stopSpring();
        }
        applyDrag(-delta);
        if (!atEnd && offset < 0) {
          offset = 0;
          rawTouch = 0;
          applyTransform(0);
        } else if (!atStart && offset > 0) {
          offset = 0;
          rawTouch = 0;
          applyTransform(0);
        }
        if (wheelTimer !== null) window.clearTimeout(wheelTimer);
        wheelTimer = window.setTimeout(startSpring, 90);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      lastTouchX = e.touches[0]?.clientX ?? null;
      movedRef.current = false;
      if (rafId !== null) {
        syncRawFromOffset();
        stopSpring();
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (lastTouchX === null) return;
      const x = e.touches[0]?.clientX ?? lastTouchX;
      const dx = x - lastTouchX;
      lastTouchX = x;
      if (Math.abs(dx) > 2) movedRef.current = true;
      const { atStart, atEnd } = getScrollEdges();
      if ((atStart && (dx > 0 || offset > 0)) || (atEnd && (dx < 0 || offset < 0))) {
        applyDrag(dx);
        if (!atEnd && offset < 0) {
          offset = 0;
          rawTouch = 0;
          applyTransform(0);
        } else if (!atStart && offset > 0) {
          offset = 0;
          rawTouch = 0;
          applyTransform(0);
        }
      }
    };

    const onTouchEnd = () => {
      lastTouchX = null;
      if (Math.abs(offset) > 0.75) {
        startSpring();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      mouseDown = true;
      mouseStartX = e.clientX;
      lastMouseX = e.clientX;
      movedRef.current = false;
      if (rafId !== null) {
        syncRawFromOffset();
        stopSpring();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !mouseDown) return;
      const dx = e.clientX - lastMouseX;
      lastMouseX = e.clientX;
      if (Math.abs(e.clientX - mouseStartX) > 4) {
        movedRef.current = true;
      }
      if (!movedRef.current) return;
      const { maxScroll, atStart, atEnd } = getScrollEdges();
      if (maxScroll <= 0) return;
      if ((atStart && (dx > 0 || offset > 0)) || (atEnd && (dx < 0 || offset < 0))) {
        applyDrag(dx);
        if (!atEnd && offset < 0) {
          offset = 0;
          rawTouch = 0;
          applyTransform(0);
        } else if (!atStart && offset > 0) {
          offset = 0;
          rawTouch = 0;
          applyTransform(0);
        }
      } else {
        el.scrollLeft = Math.max(0, Math.min(maxScroll, el.scrollLeft - dx));
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !mouseDown) return;
      mouseDown = false;
      if (Math.abs(offset) > 0.75) {
        startSpring();
      }
    };

    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });
    el.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });

    return () => {
      stopSpring();
      if (wheelTimer !== null) window.clearTimeout(wheelTimer);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      applyTransform(0);
    };
  }, []);

  useEffect(() => {
    if (!hasHighlight) return;
    const container = scrollRef.current;
    const target = itemRefs.current[highlightIndex];
    if (!container || !target) return;
    const targetLeft =
      target.offsetLeft - (container.clientWidth - target.offsetWidth) / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [highlightIndex, items.length, hasHighlight]);

  return (
    <nav
      aria-label="Breadcrumb"
      style={{ padding: insideMargin, ...style }}
      className={cn("w-full", className)}
    >
      <div
        ref={scrollRef}
        style={{ height: BreadcrumbBarDefaults.ItemHeight }}
        className="flex w-full items-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div
          ref={trackRef}
          className="flex items-center will-change-transform"
        >
          {items.map((item, idx) => {
            const highlighted = hasHighlight && idx === highlightIndex;
            const displayLabel = item.text ?? item.label ?? item.path ?? "";
            const bgColor = !enabled
              ? colors.disabledBackgroundColor
              : highlighted
                ? colors.highlightBackgroundColor
                : colors.backgroundColor;
            const textColor = !enabled
              ? colors.disabledColor
              : highlighted
                ? colors.highlightColor
                : colors.color;

            return (
              <div key={`${displayLabel}-${idx}`} className="flex shrink-0 items-center">
                <button
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  disabled={!enabled}
                  onClick={() => {
                    if (!enabled || movedRef.current) return;
                    item.onClick?.();
                    onItemClick?.(idx);
                  }}
                  style={{
                    height: BreadcrumbBarDefaults.ItemHeight,
                    maxWidth: itemMaxWidth,
                    paddingLeft: BreadcrumbBarDefaults.ItemHorizontalPadding,
                    paddingRight: BreadcrumbBarDefaults.ItemHorizontalPadding,
                    backgroundColor: bgColor,
                    color: textColor,
                  }}
                  className={cn(
                    "inline-flex items-center justify-center rounded-full text-[14px] transition-colors",
                    highlighted ? "font-medium" : "font-normal",
                    enabled ? "cursor-pointer" : "cursor-not-allowed",
                  )}
                >
                  <span className="truncate">{displayLabel}</span>
                </button>
                {idx < items.length - 1 ? (
                  <span
                    aria-hidden="true"
                    style={{ color: enabled ? colors.separatorColor : colors.disabledColor }}
                    className="mx-1 inline-flex h-4 w-2.5 shrink-0 items-center justify-center overflow-visible"
                  >
                    <SymbolIcon symbol={Next} size={32} className="shrink-0 rtl:-scale-x-100" />
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
