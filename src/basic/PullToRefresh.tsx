import { haptic } from "../utils/haptics";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "../utils/cn";

export type RefreshState = "Idle" | "Pulling" | "ThresholdReached" | "Refreshing" | "RefreshComplete";

export const PullToRefreshDefaults = {
  color: "gray",
  circleSize: 20,
  refreshTexts: [
    "Pull down to refresh",
    "Release to refresh",
    "Refreshing...",
    "Refreshed successfully",
  ] as string[],
  refreshTextStyle: {
    fontSize: 14,
    fontWeight: 700,
    color: "gray",
  } as CSSProperties,
};

export interface PullToRefreshState {
  refreshThreshold: number;
  refreshState: RefreshState;
  pullProgress: number;
  fullDragProgress: number;
  visualProgress: number;
  /** @internal */
  _setMetrics: (
    state: RefreshState,
    pullProgress: number,
    fullDragProgress: number,
    visualProgress: number,
  ) => void;
}

export function rememberPullToRefreshState(refreshThreshold = 0.25): PullToRefreshState {
  const [metrics, setMetrics] = useState({
    refreshState: "Idle" as RefreshState,
    pullProgress: 0,
    fullDragProgress: 0,
    visualProgress: 0,
  });
  const update = useCallback<PullToRefreshState["_setMetrics"]>(
    (refreshState, pullProgress, fullDragProgress, visualProgress) => {
      setMetrics({ refreshState, pullProgress, fullDragProgress, visualProgress });
    }, [],
  );
  return useMemo(
    () => ({ ...metrics, refreshThreshold: unit(refreshThreshold), _setMetrics: update }),
    [refreshThreshold, metrics, update],
  );
}

export const usePullToRefreshState = rememberPullToRefreshState;

export type RefreshTextsInput =
  | string[]
  | {
      pulling?: string;
      release?: string;
      refreshing?: string;
      complete?: string;
    };

export interface PullToRefreshProps {
  isRefreshing: boolean;
  onRefresh: () => void;
  pullToRefreshState?: PullToRefreshState;
  contentPadding?: string;
  color?: string;
  circleSize?: number;
  refreshTexts?: RefreshTextsInput;
  refreshTextStyle?: CSSProperties;
  onPullProgress?: (progress: number) => void;
  /** Trigger distance as a fraction of the full damped drag. */
  refreshThreshold?: number;
  /** Explicit trigger distance in pixels. */
  threshold?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

const unit = (x: number) => Math.min(1, Math.max(0, x));

function atTop(target: EventTarget | null) {
  for (let node = target instanceof Element ? target : null; node; node = node.parentElement) {
    if (node.scrollHeight > node.clientHeight && /auto|scroll/.test(getComputedStyle(node).overflowY)) {
      return node.scrollTop <= 1;
    }
  }
  return window.scrollY <= 1;
}

export function PullToRefresh({
  isRefreshing,
  onRefresh,
  pullToRefreshState,
  contentPadding,
  color = PullToRefreshDefaults.color,
  circleSize = PullToRefreshDefaults.circleSize,
  refreshTexts = PullToRefreshDefaults.refreshTexts,
  refreshTextStyle = PullToRefreshDefaults.refreshTextStyle,
  onPullProgress,
  threshold,
  refreshThreshold,
  className,
  style,
  children,
}: PullToRefreshProps) {
  const [height, setHeight] = useState(0);
  const [offset, setOffset] = useState(0);
  const [phase, setPhase] = useState<RefreshState>(isRefreshing ? "Refreshing" : "Idle");
  const root = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const touch = useRef(0);
  const wheelTimer = useRef<number | undefined>(undefined);
  const pointer = useRef<{ id: number; y: number } | null>(null);
  const callbacks = useRef({ onRefresh, onPullProgress });
  callbacks.current = { onRefresh, onPullProgress };

  const range = height / 3;
  const hold = height / 24;
  const trigger =
    threshold ?? range * unit(refreshThreshold ?? pullToRefreshState?.refreshThreshold ?? 0.25);
  const scaleEnd = Math.min(hold, trigger);
  const pullProgress = unit(offset / (Math.max(hold, trigger) || 1));
  const fullDragProgress = unit(offset / (range || 1));
  const visualProgress = scaleEnd > 0 ? unit(offset / scaleEnd) : Number(offset > 0);
  // ThresholdReached in phase marks a released gesture settling to the hold position.
  const current = phase === "Pulling" && offset >= trigger ? "ThresholdReached" : phase;

  useEffect(() => {
    const resize = () => setHeight(window.innerHeight);
    resize();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      window.clearTimeout(wheelTimer.current);
    };
  }, []);

  const updateMetrics = pullToRefreshState?._setMetrics;
  useEffect(() => {
    updateMetrics?.(current, pullProgress, fullDragProgress, visualProgress);
  }, [updateMetrics, current, pullProgress, fullDragProgress, visualProgress]);
  useEffect(() => {
    callbacks.current.onPullProgress?.(fullDragProgress);
  }, [fullDragProgress]);
  useEffect(() => {
    if (current === "ThresholdReached") haptic("threshold");
  }, [current]);

  function move(next: number) {
    position.current = next;
    setOffset(next);
  }

  useEffect(() => {
    if (isRefreshing) {
      pointer.current = null;
      touch.current = 0;
      window.clearTimeout(wheelTimer.current);
      setPhase("Refreshing");
    } else if (phase === "Refreshing") setPhase("RefreshComplete");
  }, [isRefreshing, phase]);

  // Spring from the actual release position. Completion uses the upstream
  // cubic-bezier(0, 0, 0, .37), whose horizontal component is t cubed.
  useEffect(() => {
    if (!height || phase === "Pulling" || (phase === "Idle" && !position.current)) return;
    const complete = phase === "RefreshComplete";
    const target = phase === "Refreshing" || phase === "ThresholdReached" ? hold : 0;
    const start = performance.now();
    const initial = position.current;
    let frame: number;
    const tick = (now: number) => {
      const elapsed = Math.max(0, now - start);
      const t = Math.cbrt(unit(elapsed / 200));
      const x = (elapsed * 2 * Math.PI) / 400;
      const next = complete
        ? initial * (1 - t * t * (1.11 - 0.11 * t))
        : target + (initial - target) * (1 + x) * Math.exp(-x);
      if (complete ? elapsed >= 200 : Math.abs(next - target) < 1) {
        move(target);
        if (complete) setPhase("Idle");
        if (phase === "ThresholdReached") {
          setPhase("Refreshing");
          if (!isRefreshing) callbacks.current.onRefresh();
        }
      } else {
        move(next);
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase, height, hold, isRefreshing]);

  const resolvedTexts = Array.isArray(refreshTexts)
    ? {
        pulling: refreshTexts[0] ?? PullToRefreshDefaults.refreshTexts[0],
        release: refreshTexts[1] ?? PullToRefreshDefaults.refreshTexts[1],
        refreshing: refreshTexts[2] ?? PullToRefreshDefaults.refreshTexts[2],
        complete: refreshTexts[3] ?? PullToRefreshDefaults.refreshTexts[3],
      }
    : {
        pulling: refreshTexts.pulling ?? PullToRefreshDefaults.refreshTexts[0],
        release: refreshTexts.release ?? PullToRefreshDefaults.refreshTexts[1],
        refreshing: refreshTexts.refreshing ?? PullToRefreshDefaults.refreshTexts[2],
        complete: refreshTexts.complete ?? PullToRefreshDefaults.refreshTexts[3],
      };

  const busy = isRefreshing || phase === "Refreshing" || phase === "RefreshComplete";
  const drag = (distance: number) => {
    if (!height || busy) return;
    touch.current = Math.min(height, Math.max(0, distance));
    const x = touch.current / height;
    move(x === 1 ? range : height * (x - x * x + (x * x * x) / 3));
    setPhase(x > 0 ? "Pulling" : "Idle");
  };

  const release = (cancelled: boolean) => {
    if (touch.current <= 0 || busy) return;
    touch.current = 0;
    if (!cancelled && position.current >= trigger) {
      setPhase("ThresholdReached");
    } else {
      setPhase("Idle");
    }
  };

  // Use a non-passive listener so normal upward scrolling remains native.
  useEffect(() => {
    const el = root.current!;
    const preventScroll = (e: TouchEvent) => {
      if (
        pointer.current &&
        e.touches.length === 1 &&
        e.cancelable &&
        (touch.current > 0 || e.touches[0].clientY > pointer.current.y)
      )
        e.preventDefault();
    };
    el.addEventListener("touchmove", preventScroll, { passive: false });
    return () => el.removeEventListener("touchmove", preventScroll);
  }, []);

  const complete = current === "RefreshComplete";
  const refreshing = current === "Refreshing";
  const label = complete
    ? resolvedTexts.complete
    : refreshing
      ? resolvedTexts.refreshing
      : current === "ThresholdReached"
        ? resolvedTexts.release
        : resolvedTexts.pulling;
  const extra = Math.max(0, offset - hold);
  const size = (base: number) => (extra > 0 ? base + extra : base * visualProgress);
  const radius = circleSize / 2;
  const stroke = circleSize / 11;
  const remaining = unit(offset / (hold || 1));
  const ringScale = complete ? Math.max(0.9, remaining) : Math.max(2 / 3.5, visualProgress);
  const alpha = complete
    ? remaining
    : current === "ThresholdReached"
      ? 1
      : refreshing || visualProgress > 0.6
        ? unit(visualProgress * 2 - 1)
        : 0;
  return (
    <div
      ref={root}
      data-miuix-pull-to-refresh="true"
      onPointerDown={(e) => {
        if (
          busy ||
          !e.isPrimary ||
          e.button !== 0 ||
          !atTop(e.target) ||
          (e.target as Element).closest('[role="slider"],input,textarea,select')
        )
          return;
        window.clearTimeout(wheelTimer.current);
        const resume =
          position.current > 0 && range > 0
            ? height * (1 - Math.cbrt(1 - unit(position.current / range)))
            : 0;
        pointer.current = { id: e.pointerId, y: e.clientY - resume };
      }}
      onPointerMove={(e) => {
        const start = pointer.current;
        if (!start || start.id !== e.pointerId) return;
        const delta = e.clientY - start.y;
        if (delta <= 0 && !touch.current) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag(delta);
      }}
      onPointerUp={(e) => {
        if (pointer.current?.id !== e.pointerId) return;
        pointer.current = null;
        release(false);
      }}
      onPointerCancel={(e) => {
        if (pointer.current?.id !== e.pointerId) return;
        pointer.current = null;
        release(true);
      }}
      onPointerLeave={(e) => {
        if (!touch.current && pointer.current?.id === e.pointerId) pointer.current = null;
      }}
      onWheel={(e) => {
        if (busy || pointer.current || !atTop(e.target) || (e.deltaY >= 0 && !touch.current)) return;
        drag(touch.current - e.deltaY);
        window.clearTimeout(wheelTimer.current);
        wheelTimer.current = window.setTimeout(() => release(false), 140);
      }}
      className={cn("relative", className)}
      style={{ padding: contentPadding, ...style }}
    >
      <div
        style={{ height: size(circleSize + 36) }}
        className="flex flex-col items-center justify-center overflow-hidden"
      >
        <svg
          aria-hidden
          width={circleSize}
          height={size(circleSize)}
          className="shrink-0 overflow-visible"
          style={{
            opacity: complete
              ? unit(remaining - 0.35)
              : refreshing
                ? unit((visualProgress - 0.2) / 0.8)
                : unit(visualProgress - 0.2),
          }}
        >
          <rect
            x={radius * (1 - ringScale)}
            y={0}
            width={circleSize * ringScale}
            height={circleSize * ringScale + extra}
            rx={radius * ringScale}
            stroke={color}
            strokeWidth={stroke}
            fill="none"
          />
          {refreshing && (
            <circle cx={radius} cy={2 * stroke} r={stroke} fill={color}>
              <animateTransform
                attributeName="transform"
                type="rotate"
                from={`0 ${radius} ${radius}`}
                to={`360 ${radius} ${radius}`}
                dur="800ms"
                repeatCount="indefinite"
              />
            </circle>
          )}
        </svg>
        {label && <span style={{ ...refreshTextStyle, paddingTop: 6, opacity: alpha }}>{label}</span>}
      </div>
      {children}
    </div>
  );
}
