import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { MiuixSpringPresets, useFolmeSpring } from "../anim/folmeSpring";
import { InfiniteProgressIndicator } from "./ProgressIndicator";
import { cn } from "../utils/cn";

export type RefreshState =
  | "Idle"
  | "Pulling"
  | "ThresholdReached"
  | "Refreshing"
  | "RefreshComplete";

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
  const [refreshState, setRefreshState] = useState<RefreshState>("Idle");
  const [pullProgress, setPullProgress] = useState(0);
  const [fullDragProgress, setFullDragProgress] = useState(0);
  const [visualProgress, setVisualProgress] = useState(0);

  return useMemo(
    () => ({
      refreshThreshold,
      refreshState,
      pullProgress,
      fullDragProgress,
      visualProgress,
      _setMetrics: (s, p, f, v) => {
        setRefreshState(s);
        setPullProgress(p);
        setFullDragProgress(f);
        setVisualProgress(v);
      },
    }),
    [refreshThreshold, refreshState, pullProgress, fullDragProgress, visualProgress],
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
  threshold?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

const MAX_DRAG_PX = 160;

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
  className,
  style,
  children,
}: PullToRefreshProps) {
  const internalState = rememberPullToRefreshState();
  const state = pullToRefreshState ?? internalState;
  const startYRef = useRef<number | null>(null);
  const pullYRef = useRef(0);
  const wheelTimerRef = useRef<number | null>(null);
  const onPullProgressRef = useRef(onPullProgress);
  onPullProgressRef.current = onPullProgress;
  const [pullY, setPullY] = useState(0);
  pullYRef.current = pullY;

  const effectiveThresholdPx =
    threshold ?? Math.max(1, state.refreshThreshold * MAX_DRAG_PX);
  const targetOffset = isRefreshing ? 56 : pullY;
  const animatedOffset = useFolmeSpring(targetOffset, MiuixSpringPresets.Default);
  const pullProgress = Math.min(1, animatedOffset / effectiveThresholdPx);
  const fullDragProgress = Math.min(1, animatedOffset / MAX_DRAG_PX);
  const visualProgress = Math.min(1, animatedOffset / 48);

  const currentRefreshState: RefreshState = isRefreshing
    ? "Refreshing"
    : pullY >= effectiveThresholdPx
      ? "ThresholdReached"
      : pullY > 0
        ? "Pulling"
        : "Idle";

  useEffect(() => {
    onPullProgressRef.current?.(fullDragProgress);
  }, [fullDragProgress]);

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

  const releasePull = () => {
    if (pullYRef.current >= effectiveThresholdPx && !isRefreshing) {
      onRefresh();
    }
    setPullY(0);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onWinMove = (e: PointerEvent) => {
      if (startYRef.current === null || isRefreshing) return;
      const delta = e.clientY - startYRef.current;
      if (delta > 6 && window.scrollY <= 1) {
        setPullY(Math.min(MAX_DRAG_PX, (delta - 6) * 0.48));
      } else if (delta <= 0) {
        setPullY(0);
      }
    };
    const onWinUp = () => {
      if (startYRef.current === null) return;
      startYRef.current = null;
      releasePull();
    };
    window.addEventListener("pointermove", onWinMove);
    window.addEventListener("pointerup", onWinUp);
    window.addEventListener("pointercancel", onWinUp);
    return () => {
      window.removeEventListener("pointermove", onWinMove);
      window.removeEventListener("pointerup", onWinUp);
      window.removeEventListener("pointercancel", onWinUp);
    };
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isRefreshing || window.scrollY > 1 || e.button !== 0) return;
    if (e.target instanceof Element && e.target.closest('[role="slider"], input, textarea, select')) {
      return;
    }
    startYRef.current = e.clientY;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (isRefreshing || window.scrollY > 1) return;
    if (e.deltaY < 0 || pullYRef.current > 0) {
      setPullY((prev) => Math.max(0, Math.min(MAX_DRAG_PX, prev - e.deltaY * 0.48)));
      if (wheelTimerRef.current !== null) window.clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = window.setTimeout(releasePull, 140);
    }
  };

  const label = isRefreshing
    ? resolvedTexts.refreshing
    : pullY >= effectiveThresholdPx
      ? resolvedTexts.release
      : resolvedTexts.pulling;

  return (
    <div
      data-miuix-pull-to-refresh="true"
      onPointerDown={handlePointerDown}
      onWheel={handleWheel}
      className={cn("relative touch-pan-y", className)}
      style={{ padding: contentPadding, ...style }}
    >
      <div
        style={{
          height: animatedOffset,
          opacity: Math.min(1, animatedOffset / 24),
        }}
        className="flex flex-col items-center justify-center gap-2 overflow-hidden"
      >
        {isRefreshing ? (
          <InfiniteProgressIndicator size={circleSize} color={color} />
        ) : (
          <div
            style={{
              width: circleSize,
              height: Math.max(circleSize, Math.min(110, animatedOffset - 26)),
              borderRadius: circleSize / 2,
              border: `2px solid ${color}`,
            }}
            className="shrink-0"
          />
        )}
        {label ? <span style={refreshTextStyle}>{label}</span> : null}
      </div>
      {children}
    </div>
  );
}
