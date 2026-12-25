import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "../utils/cn";

export type NavTransitionPreset =
  | "MiuixDefault"
  | "AOSP"
  | "Expansion"
  | "Modal"
  | "None";

export const NavTransitions = {
  MiuixDefault: "MiuixDefault" as const,
  AOSP: "AOSP" as const,
  Expansion: "Expansion" as const,
  Modal: "Modal" as const,
  None: "None" as const,
};

export interface NavAnchorRect {
  left: number;
  top: number;
  width: number;
  height: number;
  el?: HTMLElement | null;
  html?: string;
}

function captureRecentInteractionAnchor(): NavAnchorRect | null {
  if (typeof document === "undefined") return null;
  const active = document.activeElement;
  if (active instanceof HTMLElement && active !== document.body) {
    const card = active.closest("[data-miuix-nav-source]") ?? active;
    const rect = card.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0 && rect.width < window.innerWidth * 0.98) {
      return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
    }
  }
  return null;
}

let lastPointerAnchor: { rect: NavAnchorRect; time: number } | null = null;
if (typeof window !== "undefined") {
  window.addEventListener(
    "pointerdown",
    (e) => {
      if (!(e.target instanceof Element)) return;
      const source =
        e.target.closest("[data-miuix-nav-source]") ??
        e.target.closest('button, [role="button"], a');
      if (!source) return;
      const rect = source.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const htmlEl = source instanceof HTMLElement ? source : null;
        lastPointerAnchor = {
          rect: {
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
            el: htmlEl,
            html: htmlEl?.outerHTML,
          },
          time: performance.now(),
        };
      }
    },
    { capture: true, passive: true },
  );
}

function resolveAnchorRect(explicit?: HTMLElement | NavAnchorRect | null): NavAnchorRect | null {
  if (explicit) {
    if (explicit instanceof HTMLElement) {
      const r = explicit.getBoundingClientRect();
      return { left: r.left, top: r.top, width: r.width, height: r.height };
    }
    return explicit;
  }
  if (lastPointerAnchor && performance.now() - lastPointerAnchor.time < 600) {
    return lastPointerAnchor.rect;
  }
  return captureRecentInteractionAnchor();
}

export interface NavController<K> {
  backStack: readonly K[];
  anchors: readonly (NavAnchorRect | null)[];
  current: K;
  canPop: boolean;
  lastAction: "push" | "pop" | "replace";
  push: (key: K, anchor?: HTMLElement | NavAnchorRect | null) => void;
  pop: () => void;
  replace: (key: K) => void;
  popToRoot: () => void;
}

export function useNavController<K>(initialKey: K): NavController<K> {
  const [backStack, setBackStack] = useState<K[]>([initialKey]);
  const [anchors, setAnchors] = useState<(NavAnchorRect | null)[]>([null]);
  const [lastAction, setLastAction] = useState<"push" | "pop" | "replace">("push");

  const push = useCallback((key: K, anchor?: HTMLElement | NavAnchorRect | null) => {
    const rect = resolveAnchorRect(anchor);
    setLastAction("push");
    setBackStack((prev) => [...prev, key]);
    setAnchors((prev) => [...prev, rect]);
  }, []);

  const pop = useCallback(() => {
    setLastAction("pop");
    setBackStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
    setAnchors((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const replace = useCallback((key: K) => {
    setLastAction("replace");
    setBackStack((prev) => [...prev.slice(0, -1), key]);
  }, []);

  const popToRoot = useCallback(() => {
    setLastAction("pop");
    setBackStack((prev) => (prev.length > 0 ? [prev[0]] : prev));
    setAnchors((prev) => (prev.length > 0 ? [prev[0]] : prev));
  }, []);

  return useMemo(
    () => ({
      backStack,
      anchors,
      current: backStack[backStack.length - 1],
      canPop: backStack.length > 1,
      lastAction,
      push,
      pop,
      replace,
      popToRoot,
    }),
    [backStack, anchors, lastAction, push, pop, replace, popToRoot],
  );
}

export const rememberNavBackStack = useNavController;

export interface NavDisplayProps<K> {
  controller: NavController<K>;
  entryProvider: (key: K) => React.ReactNode;
  transition?: NavTransitionPreset;
  enableCornerClip?: boolean;
  dimAmount?: number;
  blockInputDuringTransition?: boolean;
  /** Full-viewport navigation host (fixed layers); leave false when nested inside a page or card. */
  fullScreen?: boolean;
  className?: string;
}

function getTransitionDurationMs(transition: NavTransitionPreset): number {
  if (transition === "None") return 0;
  if (transition === "AOSP") return 450;
  return 500;
}

function getPushClass(transition: NavTransitionPreset): string {
  switch (transition) {
    case "AOSP":
      return "miuix-transition-aosp";
    case "Expansion":
      return "miuix-transition-expansion";
    case "None":
      return "";
    default:
      return "miuix-transition-miuix";
  }
}

function getPopClass(transition: NavTransitionPreset): string {
  switch (transition) {
    case "AOSP":
      return "miuix-transition-aosp-pop";
    case "Expansion":
      return "miuix-transition-expansion-pop";
    case "None":
      return "";
    default:
      return "miuix-transition-miuix-pop";
  }
}

function getCoverClass(transition: NavTransitionPreset): string {
  switch (transition) {
    case "AOSP":
      return "miuix-transition-aosp-cover";
    case "Expansion":
    case "Modal":
    case "None":
      return "";
    default:
      return "miuix-transition-miuix-cover";
  }
}

function getRevealClass(transition: NavTransitionPreset): string {
  switch (transition) {
    case "AOSP":
      return "miuix-transition-aosp-reveal";
    case "Expansion":
    case "Modal":
    case "None":
      return "";
    default:
      return "miuix-transition-miuix-reveal";
  }
}

function navExpandFraction(progress: number, start: number, end: number): number {
  const t = Math.max(0, Math.min(1, (progress - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function navProgrammaticEase(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  // Matches NavSettleEasing(response = 0.8f, damping = 0.95f)
  return 1 - Math.pow(1 - x, 3.6);
}

interface ExpandFrame {
  top: number;
  right: number;
  bottom: number;
  left: number;
  width: number;
  scale: number;
  cornerRadius: number;
  contentAlpha: number;
  containerAlpha: number;
  sourceAlpha: number;
}

function computeNavExpandFrame(
  anchor: NavAnchorRect | null,
  vw: number,
  vh: number,
  progress: number,
): ExpandFrame {
  const initialScale = 0.85;
  const start = anchor
    ? {
        left: Math.max(0, anchor.left),
        top: Math.max(0, anchor.top),
        right: Math.min(vw, anchor.left + anchor.width),
        bottom: Math.min(vh, anchor.top + anchor.height),
      }
    : {
        left: (vw * (1 - initialScale)) / 2,
        top: (vh * (1 - initialScale)) / 2,
        right: (vw * (1 + initialScale)) / 2,
        bottom: (vh * (1 + initialScale)) / 2,
      };
  const p = Math.max(0, Math.min(1, progress));
  const remaining = 1 - p;
  const horizontalRemaining = remaining * (1 - p * remaining * remaining);
  const horizontalProgress = 1 - horizontalRemaining;
  const horizontalAsymmetry = Math.pow(
    horizontalRemaining,
    1 + 2 * navExpandFraction(horizontalProgress, 0, 1),
  );
  const asymmetry = Math.pow(remaining, 1 + 2 * navExpandFraction(p, 0, 1));
  const horizontalInset = Math.min(start.left, vw - start.right);
  const verticalInset = Math.min(start.top, vh - start.bottom);

  const left =
    horizontalInset * horizontalRemaining +
    (start.left - horizontalInset) * horizontalAsymmetry;
  const top =
    verticalInset * remaining + (start.top - verticalInset) * asymmetry;
  const rightEdge =
    vw -
    horizontalInset * horizontalRemaining -
    (vw - start.right - horizontalInset) * horizontalAsymmetry;
  const bottomEdge =
    vh -
    verticalInset * remaining -
    (vh - start.bottom - verticalInset) * asymmetry;

  const width = Math.max(1, rightEdge - left);
  const height = Math.max(1, bottomEdge - top);
  const scale = Math.max(width / vw, height / vh);
  const startRadius = anchor ? 20 : 28;
  const movingRadius = 28;
  const r1 =
    startRadius +
    (movingRadius - startRadius) * navExpandFraction(p, 0, 0.5);
  const cornerRadius = r1 * (1 - navExpandFraction(p, 0.5, 1));
  const contentAlpha = navExpandFraction(p, 0, 0.92);
  const containerAlpha = anchor ? 1 : navExpandFraction(p, 0, 0.25);
  const sourceAlpha = anchor ? 1 - navExpandFraction(p, 0, 0.35) : 0;

  return {
    top,
    right: Math.max(0, vw - rightEdge),
    bottom: Math.max(0, vh - bottomEdge),
    left,
    width,
    scale,
    cornerRadius,
    contentAlpha,
    containerAlpha,
    sourceAlpha,
  };
}

export function NavDisplay<K>({
  controller,
  entryProvider,
  transition = NavTransitions.MiuixDefault,
  enableCornerClip = true,
  dimAmount = 0.5,
  blockInputDuringTransition = false,
  fullScreen = false,
  className,
}: NavDisplayProps<K>) {
  const { backStack, anchors, lastAction } = controller;
  const prevStackRef = useRef<readonly K[]>(backStack);
  const prevAnchorsRef = useRef<readonly (NavAnchorRect | null)[]>(anchors);
  const [leavingKey, setLeavingKey] = useState<K | null>(null);
  const [leavingAnchor, setLeavingAnchor] = useState<NavAnchorRect | null>(null);
  const [isEntering, setIsEntering] = useState(false);
  const [expandProgress, setExpandProgress] = useState<number | null>(null);

  const durationMs = getTransitionDurationMs(transition);

  useEffect(() => {
    const prev = prevStackRef.current;
    const prevAnchors = prevAnchorsRef.current;
    prevStackRef.current = backStack;
    prevAnchorsRef.current = anchors;
    if (durationMs === 0) {
      setLeavingKey(null);
      setLeavingAnchor(null);
      setIsEntering(false);
      setExpandProgress(null);
      return;
    }
    if (backStack.length > prev.length) {
      setLeavingKey(null);
      setLeavingAnchor(null);
      setIsEntering(true);
      if (transition === "Expansion") {
        let rafId: number;
        const start = performance.now();
        setExpandProgress(0);
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / durationMs);
          setExpandProgress(navProgrammaticEase(t));
          if (t < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setExpandProgress(null);
            setIsEntering(false);
          }
        };
        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
      }
      const id = window.setTimeout(() => setIsEntering(false), durationMs);
      return () => window.clearTimeout(id);
    }
    if (backStack.length < prev.length && lastAction === "pop") {
      const popped = prev[prev.length - 1];
      const poppedAnchor = prevAnchors[prevAnchors.length - 1] ?? null;
      setIsEntering(false);
      setLeavingKey(popped);
      setLeavingAnchor(poppedAnchor);
      if (transition === "Expansion") {
        let rafId: number;
        const start = performance.now();
        setExpandProgress(1);
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / durationMs);
          setExpandProgress(1 - navProgrammaticEase(t));
          if (t < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setExpandProgress(null);
            setLeavingKey(null);
            setLeavingAnchor(null);
          }
        };
        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
      }
      const id = window.setTimeout(() => {
        setLeavingKey(null);
        setLeavingAnchor(null);
      }, durationMs);
      return () => window.clearTimeout(id);
    }
  }, [backStack, anchors, lastAction, durationMs, transition]);

  const isJsExpansionActive =
    fullScreen && transition === "Expansion" && expandProgress !== null;
  const activeExpansionAnchor = isPoppingAnchor(
    leavingKey !== null,
    leavingAnchor,
    anchors[backStack.length - 1] ?? null,
  );
  const expandFrame =
    isJsExpansionActive && typeof window !== "undefined"
      ? computeNavExpandFrame(
          activeExpansionAnchor,
          window.innerWidth || 1,
          window.innerHeight || 1,
          expandProgress ?? 1,
        )
      : null;

  function isPoppingAnchor(
    popping: boolean,
    popAnchor: NavAnchorRect | null,
    pushAnchor: NavAnchorRect | null,
  ): NavAnchorRect | null {
    return popping ? popAnchor : pushAnchor;
  }

  useEffect(() => {
    const el = activeExpansionAnchor?.el;
    if (!isJsExpansionActive || !el || !el.isConnected) return;
    el.style.visibility = "hidden";
    return () => {
      el.style.visibility = "";
    };
  }, [isJsExpansionActive, activeExpansionAnchor]);

  const rootKey = backStack[0];
  const hasOverlay = backStack.length > 1;
  const isPopping = leavingKey !== null;
  const isTransitionActive = isEntering || isPopping;
  const activeKey = hasOverlay ? backStack[backStack.length - 1] : null;
  const showScrim =
    dimAmount > 0 && transition !== "AOSP" && transition !== "None" && (hasOverlay || isPopping);

  const rootCoverClass = !isTransitionActive
    ? ""
    : isPopping
      ? getRevealClass(transition)
      : hasOverlay
        ? getCoverClass(transition)
        : "";

  const topAnimClass =
    !isTransitionActive || isJsExpansionActive
      ? ""
      : isPopping
        ? getPopClass(transition)
        : getPushClass(transition);

  const clipClass =
    isTransitionActive && enableCornerClip && transition !== "Expansion"
      ? "!overflow-hidden rounded-l-[24px]"
      : "";

  if (!fullScreen) {
    const currentKey = backStack[backStack.length - 1];
    return (
      <div className={cn("relative w-full", className)}>
        <div
          key={`${String(currentKey)}-${isPopping ? "pop" : "push"}`}
          className={cn("w-full", topAnimClass, clipClass)}
        >
          {entryProvider(currentKey)}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative h-dvh w-full overflow-hidden", className)}>
      <div
        className={cn(
          "fixed inset-0 z-0 overflow-hidden",
          (hasOverlay || (isTransitionActive && blockInputDuringTransition)) &&
            "pointer-events-none",
          rootCoverClass,
        )}
      >
        {entryProvider(rootKey)}
      </div>

      {showScrim ? (
        <div
          aria-hidden="true"
          style={{ "--miuix-nav-dim": dimAmount } as React.CSSProperties}
          className={cn(
            "pointer-events-none fixed inset-0 z-20 bg-black",
            isPopping ? "miuix-transition-scrim-out" : "miuix-transition-scrim",
          )}
        />
      ) : null}

      {activeKey !== null ? (
        <div
          key={`push-${String(activeKey)}`}
          data-miuix-nav-scroll="true"
          data-miuix-scroll-container="true"
          style={
            expandFrame && !isPopping
              ? {
                  clipPath: `inset(${expandFrame.top.toFixed(1)}px ${expandFrame.right.toFixed(1)}px ${expandFrame.bottom.toFixed(1)}px ${expandFrame.left.toFixed(1)}px round ${expandFrame.cornerRadius.toFixed(1)}px)`,
                  backgroundColor:
                    expandProgress !== null
                      ? `color-mix(in srgb, var(--miuix-surface) ${Math.round(navExpandFraction(expandProgress, 0.35, 0.8) * 100)}%, var(--miuix-surface-container))`
                      : "var(--miuix-surface)",
                  opacity: expandFrame.containerAlpha,
                }
              : undefined
          }
          className={cn(
            "fixed inset-0 z-40 overflow-y-auto overflow-x-hidden bg-[var(--miuix-surface)]",
            topAnimClass,
            isTransitionActive && blockInputDuringTransition && "pointer-events-none",
            clipClass,
          )}
        >
          {expandFrame && !isPopping && expandFrame.sourceAlpha > 0 && activeExpansionAnchor?.html ? (
            <div
              aria-hidden="true"
              style={{
                position: "fixed",
                left: expandFrame.left,
                top: expandFrame.top,
                width: activeExpansionAnchor.width,
                height: activeExpansionAnchor.height,
                transformOrigin: "top left",
                transform: `scale(${(expandFrame.width / Math.max(1, activeExpansionAnchor.width)).toFixed(4)})`,
                opacity: expandFrame.sourceAlpha,
                pointerEvents: "none",
              }}
              dangerouslySetInnerHTML={{ __html: activeExpansionAnchor.html }}
            />
          ) : null}
          <div
            style={
              expandFrame && !isPopping
                ? {
                    transformOrigin: "top center",
                    transform: `translate3d(0, ${expandFrame.top.toFixed(1)}px, 0) scale(${expandFrame.scale.toFixed(4)})`,
                    opacity: expandFrame.contentAlpha,
                  }
                : undefined
            }
            className="min-h-full w-full"
          >
            {entryProvider(activeKey)}
          </div>
        </div>
      ) : null}

      {isPopping && leavingKey !== null ? (
        <div
          key={`pop-${String(leavingKey)}`}
          style={
            expandFrame
              ? {
                  clipPath: `inset(${expandFrame.top.toFixed(1)}px ${expandFrame.right.toFixed(1)}px ${expandFrame.bottom.toFixed(1)}px ${expandFrame.left.toFixed(1)}px round ${expandFrame.cornerRadius.toFixed(1)}px)`,
                  backgroundColor:
                    expandProgress !== null
                      ? `color-mix(in srgb, var(--miuix-surface) ${Math.round(navExpandFraction(expandProgress, 0.35, 0.8) * 100)}%, var(--miuix-surface-container))`
                      : "var(--miuix-surface)",
                  opacity: expandFrame.containerAlpha,
                }
              : undefined
          }
          className={cn(
            "pointer-events-none fixed inset-0 z-40 overflow-y-auto overflow-x-hidden bg-[var(--miuix-surface)]",
            topAnimClass,
            clipClass,
          )}
        >
          {expandFrame && expandFrame.sourceAlpha > 0 && activeExpansionAnchor?.html ? (
            <div
              aria-hidden="true"
              style={{
                position: "fixed",
                left: expandFrame.left,
                top: expandFrame.top,
                width: activeExpansionAnchor.width,
                height: activeExpansionAnchor.height,
                transformOrigin: "top left",
                transform: `scale(${(expandFrame.width / Math.max(1, activeExpansionAnchor.width)).toFixed(4)})`,
                opacity: expandFrame.sourceAlpha,
                pointerEvents: "none",
              }}
              dangerouslySetInnerHTML={{ __html: activeExpansionAnchor.html }}
            />
          ) : null}
          <div
            style={
              expandFrame
                ? {
                    transformOrigin: "top center",
                    transform: `translate3d(0, ${expandFrame.top.toFixed(1)}px, 0) scale(${expandFrame.scale.toFixed(4)})`,
                    opacity: expandFrame.contentAlpha,
                  }
                : undefined
            }
            className="min-h-full w-full"
          >
            {entryProvider(leavingKey)}
          </div>
        </div>
      ) : null}
    </div>
  );
}
