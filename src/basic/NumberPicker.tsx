import { haptic } from "../utils/haptics";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { defaultTextStyles } from "../theme/TextStyles";
import { cn } from "../utils/cn";

export interface NumberPickerColors {
  selectedTextColor: string;
  unselectedTextColor: string;
  disabledSelectedTextColor: string;
  disabledUnselectedTextColor: string;
}

export const NumberPickerDefaults = {
  ItemHeight: 42,
  colors: (options?: Partial<NumberPickerColors>): NumberPickerColors => ({
    selectedTextColor: options?.selectedTextColor ?? "var(--miuix-on-surface)",
    unselectedTextColor:
      options?.unselectedTextColor ?? "var(--miuix-on-surface-secondary)",
    disabledSelectedTextColor:
      options?.disabledSelectedTextColor ?? "var(--miuix-disabled-on-secondary-variant)",
    disabledUnselectedTextColor:
      options?.disabledUnselectedTextColor ?? "var(--miuix-disabled-on-secondary-variant)",
  }),
} as const;

export interface NumberPickerProps {
  value: number;
  onValueChange: (value: number) => void;
  range?: [number, number];
  min?: number;
  max?: number;
  minValue?: number;
  maxValue?: number;
  step?: number;
  label?: (value: number) => string;
  formatter?: (value: number) => string;
  visibleItemCount?: number;
  wrapAround?: boolean;
  enabled?: boolean;
  colors?: NumberPickerColors;
  textStyle?: React.CSSProperties;
  itemHeight?: number;
  unit?: string;
  className?: string;
  style?: React.CSSProperties;
}

function wrapIndex(index: number, count: number): number {
  return ((index % count) + count) % count;
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

/**
 * Vertical wheel number picker matching upstream Miuix `NumberPicker`.
 * Displays `visibleItemCount` items with the selected value centered;
 * items fade out, blend toward `unselectedTextColor`, and scale down away from center.
 */
export function NumberPicker({
  value,
  onValueChange,
  range,
  min,
  max,
  minValue,
  maxValue,
  step = 1,
  label,
  formatter,
  visibleItemCount = 5,
  wrapAround = false,
  enabled = true,
  colors,
  textStyle,
  itemHeight = NumberPickerDefaults.ItemHeight,
  unit,
  className,
  style,
}: NumberPickerProps) {
  const minVal = range ? range[0] : (min ?? minValue ?? 0);
  const maxVal = range ? range[1] : (max ?? maxValue ?? 10);
  const safeStep = step > 0 ? step : 1;
  const itemCount = Math.max(1, Math.floor((maxVal - minVal) / safeStep) + 1);

  const safeVisibleCount =
    visibleItemCount >= 3 && visibleItemCount % 2 === 1
      ? visibleItemCount
      : Math.max(3, visibleItemCount % 2 === 1 ? visibleItemCount : visibleItemCount + 1);
  const halfVisibleCount = Math.floor(safeVisibleCount / 2);
  const halfSpan = halfVisibleCount + 0.5;
  const totalHeight = itemHeight * (safeVisibleCount - 1) + NumberPickerDefaults.ItemHeight;

  const coercedValue = clamp(value, minVal, minVal + (itemCount - 1) * safeStep);
  const currentIndex = Math.round((coercedValue - minVal) / safeStep);

  const resolvedColors = colors ?? NumberPickerDefaults.colors();
  const selectedColor = enabled
    ? resolvedColors.selectedTextColor
    : resolvedColors.disabledSelectedTextColor;
  const unselectedColor = enabled
    ? resolvedColors.unselectedTextColor
    : resolvedColors.disabledUnselectedTextColor;

  const formatLabel = useCallback(
    (v: number) => {
      if (label) return label(v);
      if (formatter) return formatter(v);
      return unit ? `${v}${unit}` : String(v);
    },
    [label, formatter, unit],
  );

  const resolvedTextStyle = useMemo<React.CSSProperties>(() => {
    const base = textStyle ?? defaultTextStyles().title1;
    return {
      ...base,
      fontWeight: textStyle?.fontWeight ?? 600,
    };
  }, [textStyle]);

  const [totalOffset, setTotalOffset] = useState(0);
  const offsetRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const onValueChangeRef = useRef(onValueChange);
  onValueChangeRef.current = onValueChange;
  const propsRef = useRef({
    currentIndex,
    itemCount,
    minVal,
    safeStep,
    coercedValue,
    wrapAround,
    itemHeight,
    enabled,
  });
  propsRef.current = {
    currentIndex,
    itemCount,
    minVal,
    safeStep,
    coercedValue,
    wrapAround,
    itemHeight,
    enabled,
  };

  const dragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startY: number;
    lastY: number;
    moved: boolean;
    samples: Array<{ y: number; t: number }>;
  }>({
    active: false,
    pointerId: null,
    startY: 0,
    lastY: 0,
    moved: false,
    samples: [],
  });

  const stopAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const setOffset = useCallback((next: number) => {
    if (Math.round(next) !== Math.round(offsetRef.current)) haptic("tick");
    offsetRef.current = next;
    setTotalOffset(next);
  }, []);

  const commitOffset = useCallback((finalOffsetInt: number) => {
    const {
      currentIndex: curIdx,
      itemCount: count,
      minVal: first,
      safeStep: st,
      coercedValue: curVal,
      wrapAround: wrap,
    } = propsRef.current;
    const newIndex = wrap
      ? wrapIndex(curIdx + finalOffsetInt, count)
      : clamp(curIdx + finalOffsetInt, 0, count - 1);
    const newValue = first + newIndex * st;
    offsetRef.current = 0;
    setTotalOffset(0);
    if (newValue !== curVal) {
      onValueChangeRef.current(newValue);
    }
  }, []);

  // Critically damped spring snap (dampingRatio = 1, stiffness = 400) matching upstream
  const animateSpringTo = useCallback(
    (target: number, initialVelocity = 0) => {
      stopAnimation();
      let x = offsetRef.current;
      let v = initialVelocity;
      const stiffness = 400;
      const damping = 2 * Math.sqrt(stiffness); // critical damping (dampingRatio = 1)
      let lastTime = performance.now();

      const stepFrame = (now: number) => {
        const dt = Math.min((now - lastTime) / 1000, 0.032);
        lastTime = now;

        const force = -stiffness * (x - target) - damping * v;
        v += force * dt;
        x += v * dt;

        setOffset(x);

        if (Math.abs(x - target) < 0.002 && Math.abs(v) < 0.02) {
          rafRef.current = null;
          commitOffset(Math.round(target));
          return;
        }
        rafRef.current = requestAnimationFrame(stepFrame);
      };

      rafRef.current = requestAnimationFrame(stepFrame);
    },
    [commitOffset, setOffset, stopAnimation],
  );

  // Exponential decay fling followed by spring snap
  const animateFlingAndSnap = useCallback(
    (initialVelocityItems: number) => {
      stopAnimation();
      let x = offsetRef.current;
      let v = initialVelocityItems;
      // Compose exponentialDecay(frictionMultiplier = 2f) uses friction = -4.2 * 2 = -8.4 / s
      const decayRate = 8.4;
      let lastTime = performance.now();

      const stepFrame = (now: number) => {
        const dt = Math.min((now - lastTime) / 1000, 0.032);
        lastTime = now;

        const { currentIndex: curIdx, itemCount: count, wrapAround: wrap } = propsRef.current;
        const decayFactor = Math.exp(-decayRate * dt);
        const dx = v * ((1 - decayFactor) / decayRate);
        v *= decayFactor;
        x += dx;

        if (!wrap) {
          const minOff = -curIdx;
          const maxOff = count - 1 - curIdx;
          if (x <= minOff) {
            x = minOff;
            v = 0;
          } else if (x >= maxOff) {
            x = maxOff;
            v = 0;
          }
        }

        setOffset(x);

        if (Math.abs(v) < 0.35) {
          const snappedTarget = Math.round(x);
          animateSpringTo(snappedTarget, v);
          return;
        }
        rafRef.current = requestAnimationFrame(stepFrame);
      };

      rafRef.current = requestAnimationFrame(stepFrame);
    },
    [animateSpringTo, setOffset, stopAnimation],
  );

  // Sync offset when external value changes while not dragging
  useEffect(() => {
    if (!dragRef.current.active && rafRef.current === null && offsetRef.current !== 0) {
      setOffset(0);
    }
  }, [coercedValue, setOffset]);

  useEffect(() => () => stopAnimation(), [stopAnimation]);

  // Wheel support with non-passive listener to prevent page scroll while spinning
  const wheelTimerRef = useRef<number | null>(null);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      const {
        enabled: isEnabled,
        itemHeight: ih,
        currentIndex: curIdx,
        itemCount: count,
        wrapAround: wrap,
      } = propsRef.current;
      if (!isEnabled || ih <= 0) return;

      e.preventDefault();
      e.stopPropagation();
      stopAnimation();

      const deltaItems = e.deltaY / ih;
      let next = offsetRef.current + deltaItems;
      if (!wrap) {
        next = clamp(next, -curIdx, count - 1 - curIdx);
      }
      setOffset(next);

      if (wheelTimerRef.current !== null) {
        window.clearTimeout(wheelTimerRef.current);
      }
      wheelTimerRef.current = window.setTimeout(() => {
        wheelTimerRef.current = null;
        animateSpringTo(Math.round(offsetRef.current));
      }, 90);
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", handleWheel);
      if (wheelTimerRef.current !== null) {
        window.clearTimeout(wheelTimerRef.current);
      }
    };
  }, [animateSpringTo, setOffset, stopAnimation]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.stopPropagation();

    stopAnimation();
    const now = performance.now();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startY: e.clientY,
      lastY: e.clientY,
      moved: false,
      samples: [{ y: e.clientY, t: now }],
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if pointer capture is unsupported
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || dragRef.current.pointerId !== e.pointerId) return;
    if (!enabled || itemHeight <= 0) return;
    e.stopPropagation();

    const deltaY = e.clientY - dragRef.current.lastY;
    dragRef.current.lastY = e.clientY;
    if (Math.abs(e.clientY - dragRef.current.startY) > 4) {
      dragRef.current.moved = true;
    }

    const now = performance.now();
    dragRef.current.samples.push({ y: e.clientY, t: now });
    // Keep last ~100ms of samples for velocity calculation
    dragRef.current.samples = dragRef.current.samples.filter((s) => now - s.t <= 100);

    let next = offsetRef.current - deltaY / itemHeight;
    if (!wrapAround) {
      next = clamp(next, -currentIndex, itemCount - 1 - currentIndex);
    }
    setOffset(next);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || dragRef.current.pointerId !== e.pointerId) return;
    const wasMoved = dragRef.current.moved;
    const samples = dragRef.current.samples;
    dragRef.current.active = false;
    dragRef.current.pointerId = null;

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }

    if (!enabled || itemHeight <= 0) return;

    if (!wasMoved && containerRef.current) {
      // Tap on an off-center item: animate smoothly to that item
      const rect = containerRef.current.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const tappedSteps = Math.round((e.clientY - centerY) / itemHeight);
      if (tappedSteps !== 0) {
        let target = Math.round(offsetRef.current) + tappedSteps;
        if (!wrapAround) {
          target = clamp(target, -currentIndex, itemCount - 1 - currentIndex);
        }
        animateSpringTo(target);
        return;
      }
      animateSpringTo(Math.round(offsetRef.current));
      return;
    }

    let velocityY = 0;
    if (samples.length >= 2) {
      const first = samples[0];
      const last = samples[samples.length - 1];
      const dt = (last.t - first.t) / 1000;
      if (dt > 0.004) {
        velocityY = (last.y - first.y) / dt;
      }
    }

    const velocityInItems = -velocityY / itemHeight;
    if (Math.abs(velocityInItems) > 0.5) {
      animateFlingAndSnap(velocityInItems);
    } else {
      animateSpringTo(Math.round(offsetRef.current));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!enabled) return;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      if (currentIndex > 0) {
        haptic("tick");
        onValueChange(minVal + (currentIndex - 1) * safeStep);
      } else if (wrapAround) {
        haptic("tick");
        onValueChange(minVal + (itemCount - 1) * safeStep);
      }
    } else if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      if (currentIndex < itemCount - 1) {
        haptic("tick");
        onValueChange(minVal + (currentIndex + 1) * safeStep);
      } else if (wrapAround) {
        haptic("tick");
        onValueChange(minVal);
      }
    }
  };

  const roundedOffset = Math.round(totalOffset);
  const displayValue = formatLabel(coercedValue);

  const visibleItems: React.ReactNode[] = [];
  for (let i = -halfVisibleCount - 1; i <= halfVisibleCount + 1; i++) {
    const rawItemIndex = currentIndex + i + roundedOffset;
    const itemIndex = wrapAround ? wrapIndex(rawItemIndex, itemCount) : rawItemIndex;

    if (wrapAround || (itemIndex >= 0 && itemIndex < itemCount)) {
      const distanceFromCenter = i - (totalOffset - roundedOffset);
      const normalizedDistance = clamp(Math.abs(distanceFromCenter) / halfSpan, 0, 1);
      const alpha = (1 - normalizedDistance) * (1 - normalizedDistance * 0.5);
      const scale = 1 - 0.2 * normalizedDistance;
      const translationY = distanceFromCenter * itemHeight;
      const selectedPct = ((1 - normalizedDistance) * 100).toFixed(2);
      const itemColor = `color-mix(in srgb, ${selectedColor} ${selectedPct}%, ${unselectedColor})`;

      visibleItems.push(
        <div
          key={i}
          style={{
            ...resolvedTextStyle,
            position: "absolute",
            left: 0,
            right: 0,
            textAlign: "center",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            color: itemColor,
            opacity: alpha,
            transform: `translate3d(0, ${translationY}px, 0) scale(${scale})`,
            transformOrigin: "center center",
            userSelect: "none",
            pointerEvents: "none",
            lineHeight: 1.2,
          }}
        >
          {formatLabel(minVal + itemIndex * safeStep)}
        </div>,
      );
    }
  }

  return (
    <div
      ref={containerRef}
      role="spinbutton"
      tabIndex={enabled ? 0 : -1}
      aria-label={`${displayValue}, ${minVal} - ${maxVal}`}
      aria-valuenow={coercedValue}
      aria-valuemin={minVal}
      aria-valuemax={maxVal}
      aria-valuetext={displayValue}
      aria-disabled={!enabled}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onKeyDown={handleKeyDown}
      style={{
        height: totalHeight,
        touchAction: enabled ? "none" : "auto",
        ...style,
      }}
      className={cn(
        "relative flex w-full items-center justify-center overflow-hidden select-none outline-none",
        enabled ? "cursor-grab active:cursor-grabbing" : "cursor-default",
        className,
      )}
    >
      {visibleItems}
    </div>
  );
}
