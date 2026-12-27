// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// Continuous single-float `animatedTop` navigation engine mirroring `miuix-nav`.

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "../utils/cn";
import {
  aospCloseAlpha,
  aospOpenAlpha,
  fastOutExtraSlowIn,
  navExpandFraction,
  navExpandProgress,
  navSettleEasing,
} from "./NavEasing";
import {
  getNavTransitionSourceRect,
  LocalNavTransitionScope,
  measureNavAnchor,
  NavTransitions,
  registerNavTransitionSource,
  resolveEffectiveZoom,
  useNavTransitionScope,
  useNavTransitionSource,
  type NavAnchorRect,
  type NavChange,
  type NavCornerClipMode,
  type NavEntry,
  type NavRole,
  type NavSwipeDirection,
  type NavTransitionPreset,
  type NavTransitionScopeValue,
} from "./NavTypes";

export {
  aospCloseAlpha,
  aospOpenAlpha,
  fastOutExtraSlowIn,
  getNavTransitionSourceRect,
  LocalNavTransitionScope,
  measureNavAnchor,
  navExpandFraction,
  navExpandProgress,
  navSettleEasing,
  NavTransitions,
  registerNavTransitionSource,
  resolveEffectiveZoom,
  useNavTransitionScope,
  useNavTransitionSource,
  type NavAnchorRect,
  type NavChange,
  type NavCornerClipMode,
  type NavEntry,
  type NavRole,
  type NavSwipeDirection,
  type NavTransitionPreset,
  type NavTransitionScopeValue,
};

// Reference-counted lazy pointer anchor capture (never attaches at import time, no outerHTML).
let pointerListenerRefs = 0;
let lastPointerAnchor: { rect: NavAnchorRect; time: number } | null = null;

function handleGlobalPointerDown(e: PointerEvent) {
  if (!(e.target instanceof Element)) return;
  const source =
    e.target.closest("[data-miuix-nav-source]") ??
    e.target.closest('button, [role="button"], a');
  if (!(source instanceof HTMLElement)) return;
  const rect = measureNavAnchor(source);
  if (rect.width > 0 && rect.height > 0) {
    lastPointerAnchor = { rect, time: performance.now() };
  }
}

function retainPointerAnchorListener(): () => void {
  if (typeof window === "undefined") return () => {};
  if (pointerListenerRefs === 0) {
    window.addEventListener("pointerdown", handleGlobalPointerDown, {
      capture: true,
      passive: true,
    });
  }
  pointerListenerRefs++;
  return () => {
    pointerListenerRefs = Math.max(0, pointerListenerRefs - 1);
    if (pointerListenerRefs === 0) {
      window.removeEventListener("pointerdown", handleGlobalPointerDown, {
        capture: true,
      });
    }
  };
}

function resolveAnchorRect(explicit?: HTMLElement | NavAnchorRect | null): NavAnchorRect | null {
  if (explicit) {
    if (typeof HTMLElement !== "undefined" && explicit instanceof HTMLElement) {
      return measureNavAnchor(explicit);
    }
    return explicit as NavAnchorRect;
  }
  if (lastPointerAnchor && performance.now() - lastPointerAnchor.time < 600) {
    return lastPointerAnchor.rect;
  }
  if (typeof document !== "undefined") {
    const active = document.activeElement;
    if (active instanceof HTMLElement && active !== document.body) {
      const card = active.closest("[data-miuix-nav-source]") ?? active;
      if (card instanceof HTMLElement) {
        const rect = measureNavAnchor(card);
        if (rect.width > 0 && rect.height > 0 && rect.width < window.innerWidth * 0.98) {
          return rect;
        }
      }
    }
  }
  return null;
}

interface InternalEntry<K> {
  key: K;
  id: string;
  anchor: NavAnchorRect | null;
}

export interface NavController<K> {
  backStack: readonly K[];
  anchors: readonly (NavAnchorRect | null)[];
  current: K;
  canPop: boolean;
  lastAction: "push" | "pop" | "replace";
  push: (key: K, anchor?: HTMLElement | NavAnchorRect | null) => void;
  pop: () => boolean;
  popUntil: (predicate: (key: K) => boolean) => boolean;
  replace: (key: K, anchor?: HTMLElement | NavAnchorRect | null) => void;
  popToRoot: () => void;
  /** @internal Stable per-entry instance ids used by `NavDisplay`. */
  readonly _entryIds?: readonly string[];
}

export function useNavController<K>(initialKey: K): NavController<K> {
  const seqRef = useRef(1);
  const nextId = (key: K) => `${String(key)}::${seqRef.current++}`;

  const [entries, setEntries] = useState<InternalEntry<K>[]>(() => [
    { key: initialKey, id: `${String(initialKey)}::0`, anchor: null },
  ]);
  const [lastAction, setLastAction] = useState<"push" | "pop" | "replace">("push");
  const entriesRef = useRef(entries);
  entriesRef.current = entries;

  const push = useCallback((key: K, anchor?: HTMLElement | NavAnchorRect | null) => {
    const rect = resolveAnchorRect(anchor);
    setLastAction("push");
    setEntries((prev) => [...prev, { key, id: nextId(key), anchor: rect }]);
  }, []);

  const pop = useCallback((): boolean => {
    if (entriesRef.current.length <= 1) return false;
    setLastAction("pop");
    setEntries((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
    return true;
  }, []);

  const popUntil = useCallback((predicate: (key: K) => boolean): boolean => {
    const current = entriesRef.current;
    let idx = -1;
    for (let i = current.length - 1; i >= 0; i--) {
      if (predicate(current[i].key)) {
        idx = i;
        break;
      }
    }
    if (idx < 0 || idx === current.length - 1) return false;
    setLastAction("pop");
    setEntries((prev) => prev.slice(0, Math.min(prev.length, idx + 1)));
    return true;
  }, []);

  const replace = useCallback((key: K, anchor?: HTMLElement | NavAnchorRect | null) => {
    const rect = anchor !== undefined ? resolveAnchorRect(anchor) : null;
    setLastAction("replace");
    setEntries((prev) => {
      const nextEntry: InternalEntry<K> = { key, id: nextId(key), anchor: rect };
      if (prev.length === 0) return [nextEntry];
      return [...prev.slice(0, -1), nextEntry];
    });
  }, []);

  const popToRoot = useCallback(() => {
    if (entriesRef.current.length <= 1) return;
    setLastAction("pop");
    setEntries((prev) => (prev.length > 0 ? [prev[0]] : prev));
  }, []);

  const backStack = useMemo(() => entries.map((e) => e.key), [entries]);
  const anchors = useMemo(() => entries.map((e) => e.anchor), [entries]);
  const entryIds = useMemo(() => entries.map((e) => e.id), [entries]);

  return useMemo(
    () => ({
      backStack,
      anchors,
      current: backStack[backStack.length - 1],
      canPop: backStack.length > 1,
      lastAction,
      push,
      pop,
      popUntil,
      replace,
      popToRoot,
      _entryIds: entryIds,
    }),
    [backStack, anchors, lastAction, push, pop, popUntil, replace, popToRoot, entryIds],
  );
}

export const rememberNavBackStack = useNavController;

export interface NavDisplayProps<K> {
  controller: NavController<K>;
  entryProvider: (key: K) => React.ReactNode | NavEntry<K>;
  transition?: NavTransitionPreset;
  enableCornerClip?: boolean;
  cornerClipRadius?: number;
  cornerClipMode?: NavCornerClipMode;
  dimAmount?: number;
  backdropColor?: string;
  blockInputDuringTransition?: boolean;
  enableSwipeBack?: boolean;
  swipeDirection?: NavSwipeDirection;
  enableEscapeBack?: boolean;
  onBack?: () => void;
  /** Full-viewport navigation host (fixed layers); leave false when nested inside a page or card. */
  fullScreen?: boolean;
  /** Remember the enclosing Scaffold's scroll offset for each nested entry. */
  restoreScroll?: boolean;
  className?: string;
}

function isNavEntryObject<K>(value: React.ReactNode | NavEntry<K>): value is NavEntry<K> {
  return (
    typeof value === "object" &&
    value !== null &&
    !React.isValidElement(value) &&
    "key" in value &&
    "render" in value &&
    typeof (value as NavEntry<K>).render === "function"
  );
}

function getTransitionDurationMs(transition: NavTransitionPreset): number {
  if (transition === "None") return 0;
  if (transition === "AOSP") return 450;
  return 500;
}

function getOpaqueDepth(transition: NavTransitionPreset): number {
  return transition === "Modal" ? 2 : 1;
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
  sourceCoverAlpha: number;
}

const SOURCE_COVER_END = 0.24;

function computeNavExpandFrame(
  anchor: NavAnchorRect | null,
  vw: number,
  vh: number,
  rawProgress: number,
  targetCornerRadius: number,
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
  const p = navExpandProgress(rawProgress);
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
  const scale = Math.max(width / Math.max(1, vw), height / Math.max(1, vh));
  const startRadius = anchor?.cornerRadius ?? (anchor ? 16 : 28);
  const movingRadius = Math.max(startRadius, 28, targetCornerRadius);
  const r1 = startRadius + (movingRadius - startRadius) * navExpandFraction(p, 0, 0.5);
  const cornerRadius =
    r1 + (targetCornerRadius - r1) * navExpandFraction(p, 0.5, 1);
  const contentAlpha = navExpandFraction(p, 0, 0.92);
  const containerAlpha = anchor ? 1 : navExpandFraction(p, 0, 0.25);
  const sourceCoverAlpha = anchor ? navExpandFraction(p, 0, SOURCE_COVER_END) : 0;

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
    sourceCoverAlpha,
  };
}

interface RenderedSlot<K> {
  key: K;
  id: string;
  anchor: NavAnchorRect | null;
}

function canChildScroll(target: EventTarget | null, boundary: HTMLElement, axis: "x" | "y", delta: number): boolean {
  if (!(target instanceof Element)) return false;
  let el: Element | null = target;
  while (el && el !== boundary) {
    if (el instanceof HTMLElement) {
      const style = window.getComputedStyle(el);
      if (axis === "x") {
        const ox = style.overflowX;
        if ((ox === "auto" || ox === "scroll") && el.scrollWidth > el.clientWidth + 1) {
          if (delta > 0 && el.scrollLeft > 0) return true;
          if (delta < 0 && el.scrollLeft < el.scrollWidth - el.clientWidth - 1) return true;
        }
      } else {
        const oy = style.overflowY;
        if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight + 1) {
          if (delta > 0 && el.scrollTop > 0) return true;
          if (delta < 0 && el.scrollTop < el.scrollHeight - el.clientHeight - 1) return true;
        }
      }
    }
    el = el.parentElement;
  }
  return false;
}

export function NavDisplay<K>({
  controller,
  entryProvider,
  transition = NavTransitions.MiuixDefault,
  enableCornerClip = true,
  cornerClipRadius = 24,
  cornerClipMode = "Leading",
  dimAmount = 0.5,
  backdropColor,
  blockInputDuringTransition = false,
  enableSwipeBack = true,
  swipeDirection,
  enableEscapeBack = false,
  onBack,
  fullScreen = false,
  restoreScroll = false,
  className,
}: NavDisplayProps<K>) {
  const { backStack, anchors, lastAction, _entryIds } = controller;
  const hostRef = useRef<HTMLDivElement>(null);

  const incomingSlots = useMemo<RenderedSlot<K>[]>(
    () =>
      backStack.map((key, i) => ({
        key,
        id: _entryIds?.[i] ?? `${String(key)}::${i}`,
        anchor: anchors[i] ?? null,
      })),
    [backStack, anchors, _entryIds],
  );

  const [renderedSlots, setRenderedSlots] = useState<RenderedSlot<K>[]>(incomingSlots);
  const [animatedTop, setAnimatedTop] = useState<number>(Math.max(0, incomingSlots.length - 1));
  const [activeChange, setActiveChange] = useState<NavChange>("None");
  const [isGestureActive, setIsGestureActive] = useState(false);

  const animatedTopRef = useRef(animatedTop);
  animatedTopRef.current = animatedTop;
  const renderedSlotsRef = useRef(renderedSlots);
  renderedSlotsRef.current = renderedSlots;
  const rafRef = useRef<number | null>(null);
  const prevTargetIdsRef = useRef<string[]>(incomingSlots.map((s) => s.id));
  const targetTop = Math.max(0, incomingSlots.length - 1);

  // Reference-count pointer anchor listener only when Expansion transition is in use.
  useEffect(() => {
    if (transition !== "Expansion") return;
    return retainPointerAnchorListener();
  }, [transition]);

  // Cancel animation on unmount.
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  const animateTo = useCallback(
    (fromTop: number, toTop: number, preset: NavTransitionPreset, pruneTo?: RenderedSlot<K>[]) => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      const durationMs = getTransitionDurationMs(preset);
      if (durationMs <= 0 || Math.abs(toTop - fromTop) < 0.0005) {
        animatedTopRef.current = toTop;
        setAnimatedTop(toTop);
        if (pruneTo) setRenderedSlots(pruneTo);
        setActiveChange("None");
        return;
      }

      const startTime = performance.now();
      const tick = (now: number) => {
        const rawT = Math.min(1, (now - startTime) / durationMs);
        const eased =
          preset === "AOSP" ? fastOutExtraSlowIn(rawT) : navSettleEasing(rawT);
        const val = fromTop + (toTop - fromTop) * eased;
        animatedTopRef.current = val;
        setAnimatedTop(val);
        if (rawT < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          rafRef.current = null;
          animatedTopRef.current = toTop;
          setAnimatedTop(toTop);
          if (pruneTo) setRenderedSlots(pruneTo);
          setActiveChange("None");
        }
      };
      rafRef.current = requestAnimationFrame(tick);
    },
    [],
  );

  // Common-prefix reconciler keeping popped entries mounted with stable React keys until settled.
  useEffect(() => {
    const prevIds = prevTargetIdsRef.current;
    const nextIds = incomingSlots.map((s) => s.id);
    if (
      prevIds.length === nextIds.length &&
      prevIds.every((id, i) => id === nextIds[i])
    ) {
      return;
    }
    prevTargetIdsRef.current = nextIds;

    const currentSlots = renderedSlotsRef.current;
    const delta = incomingSlots.length - prevIds.length;
    const nextTop = Math.max(0, incomingSlots.length - 1);

    if (delta > 0) {
      const change: NavChange = delta === 1 ? "Push" : "MultiPush";
      setActiveChange(change);
      setRenderedSlots(incomingSlots);
      animateTo(animatedTopRef.current, nextTop, transition);
    } else if (delta < 0) {
      const change: NavChange = delta === -1 ? "Pop" : "MultiPop";
      setActiveChange(change);
      // Retain popped slots at their original indices so leaving entries stay mounted with scroll/state.
      const merged: RenderedSlot<K>[] = [...incomingSlots];
      for (let i = incomingSlots.length; i < currentSlots.length; i++) {
        merged.push(currentSlots[i]);
      }
      setRenderedSlots(merged);
      animateTo(animatedTopRef.current, nextTop, transition, incomingSlots);
    } else {
      // Replace / ReplaceAll
      const change: NavChange = lastAction === "replace" ? "Replace" : "ReplaceAll";
      setActiveChange(change);
      setRenderedSlots(incomingSlots);
      animatedTopRef.current = nextTop;
      setAnimatedTop(nextTop);
      if (transition === "None") {
        setActiveChange("None");
      } else {
        const from = Math.max(0, nextTop - 1);
        animateTo(from, nextTop, transition);
      }
    }
  }, [incomingSlots, lastAction, transition, animateTo]);

  // Escape key back handler (opt-in).
  useEffect(() => {
    if (!enableEscapeBack || !controller.canPop) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (onBack) onBack();
        else controller.pop();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [enableEscapeBack, controller, onBack]);

  // Hide source element while Expansion transition is actively running.
  const offsets = useRef(new Map<string, number>());
  const activeId = renderedSlots[targetTop]?.id;
  React.useLayoutEffect(() => {
    if (!restoreScroll || fullScreen || !activeId) return;
    const container = hostRef.current?.closest<HTMLElement>('[data-miuix-scroll-container="true"]');
    if (!container) return;
    const saved = offsets.current;
    for (const id of saved.keys()) {
      if (!renderedSlotsRef.current.some((slot) => slot.id === id)) saved.delete(id);
    }
    container.scrollTop = saved.get(activeId) ?? 0;
    const remember = () => { saved.set(activeId, container.scrollTop); };
    container.addEventListener("scroll", remember, { passive: true });
    // A click can push a page before the browser delivers its queued scroll event.
    container.addEventListener("click", remember, true);
    return () => {
      container.removeEventListener("scroll", remember);
      container.removeEventListener("click", remember, true);
    };
  }, [activeId, restoreScroll, fullScreen]);

  const isSettled =
    Math.abs(animatedTop - targetTop) < 0.0005 && !isGestureActive;
  const activeExpansionSlot =
    renderedSlots[Math.min(renderedSlots.length - 1, Math.ceil(animatedTop))];
  useEffect(() => {
    const el = activeExpansionSlot?.anchor?.el;
    if (transition !== "Expansion" || isSettled || !el || !el.isConnected) return;
    const prev = el.style.visibility;
    el.style.visibility = "hidden";
    return () => {
      el.style.visibility = prev;
    };
  }, [transition, isSettled, activeExpansionSlot]);

  // Interactive swipe-to-dismiss with child-first scroll arbitration.
  const effectiveSwipeDir: NavSwipeDirection =
    swipeDirection ??
    (!enableSwipeBack || transition === "None"
      ? "None"
      : transition === "Modal"
        ? "TopToBottom"
        : "StartToEnd");

  useEffect(() => {
    const host = hostRef.current;
    if (!host || (!fullScreen && !restoreScroll) || effectiveSwipeDir === "None" || !controller.canPop) return;

    const isVertical = effectiveSwipeDir === "TopToBottom" || effectiveSwipeDir === "BottomToTop";
    const isRtl =
      typeof window !== "undefined" && window.getComputedStyle(host).direction === "rtl";
    const positiveSign = isVertical
      ? effectiveSwipeDir === "TopToBottom"
        ? 1
        : -1
      : (effectiveSwipeDir === "StartToEnd") !== isRtl
        ? 1
        : -1;

    let tracking = false;
    let engaged = false;
    let startX = 0;
    let startY = 0;
    let lastPos = 0;
    let lastTime = 0;
    let velocity = 0;
    let startTop = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 || !controller.canPop) return;
      tracking = true;
      engaged = false;
      startX = e.clientX;
      startY = e.clientY;
      lastPos = isVertical ? e.clientY : e.clientX;
      lastTime = performance.now();
      velocity = 0;
      startTop = animatedTopRef.current;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!tracking) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const primaryDelta = (isVertical ? dy : dx) * positiveSign;
      const crossDelta = Math.abs(isVertical ? dx : dy);

      if (!engaged) {
        if (Math.abs(primaryDelta) < 10 && crossDelta < 10) return;
        if (primaryDelta <= 0 || crossDelta > Math.abs(primaryDelta)) {
          tracking = false;
          return;
        }
        if (canChildScroll(e.target, host, isVertical ? "y" : "x", isVertical ? dy : dx)) {
          tracking = false;
          return;
        }
        engaged = true;
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
        setIsGestureActive(true);
        setActiveChange("Pop");
      }

      const now = performance.now();
      const pos = isVertical ? e.clientY : e.clientX;
      const dt = Math.max(1, now - lastTime) / 1000;
      velocity = ((pos - lastPos) * positiveSign) / dt;
      lastPos = pos;
      lastTime = now;

      const axisSize = Math.max(1, isVertical ? window.innerHeight : window.innerWidth);
      const frac = Math.max(0, Math.min(1, primaryDelta / axisSize));
      const nextVal = Math.max(targetTop - 1, startTop - frac);
      animatedTopRef.current = nextVal;
      setAnimatedTop(nextVal);
    };

    const finishDrag = () => {
      if (!tracking) return;
      tracking = false;
      if (!engaged) return;
      engaged = false;
      setIsGestureActive(false);

      const axisSize = Math.max(1, isVertical ? window.innerHeight : window.innerWidth);
      const progress = Math.max(0, Math.min(1, startTop - animatedTopRef.current));
      const shouldCommit =
        velocity >= axisSize * 0.8 || (progress >= 0.5 && velocity > -axisSize * 0.25);

      if (shouldCommit) {
        if (onBack) onBack();
        else controller.pop();
      } else {
        animateTo(animatedTopRef.current, targetTop, transition);
      }
    };

    host.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", finishDrag, { passive: true });
    window.addEventListener("pointercancel", finishDrag, { passive: true });
    return () => {
      host.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", finishDrag);
      window.removeEventListener("pointercancel", finishDrag);
    };
  }, [fullScreen, restoreScroll, effectiveSwipeDir, controller, onBack, targetTop, transition, animateTo]);

  const isRtl =
    typeof document !== "undefined" &&
    (hostRef.current
      ? window.getComputedStyle(hostRef.current).direction === "rtl"
      : document.documentElement.dir === "rtl");
  const dirSign = isRtl ? -1 : 1;

  const vw =
    fullScreen && typeof window !== "undefined"
      ? window.innerWidth / resolveEffectiveZoom(hostRef.current)
      : hostRef.current?.clientWidth || 1;
  const vh =
    fullScreen && typeof window !== "undefined"
      ? window.innerHeight / resolveEffectiveZoom(hostRef.current)
      : hostRef.current?.clientHeight || 1;

  const opaqueDepth = getOpaqueDepth(transition);

  // Determine visible slots sorted in stack draw order (0 .. n-1).
  const visible = renderedSlots
    .map((slot, index) => ({ slot, index, relativeDepth: index - animatedTop }))
    .filter(({ relativeDepth }) => relativeDepth > -1.001 && relativeDepth <= opaqueDepth + 0.001);

  const transitioningTop = visible.find(
    ({ relativeDepth }) => relativeDepth > 0.001 && relativeDepth < 0.999,
  );
  const scrimOpacity =
    dimAmount > 0 &&
    transitioningTop &&
    (transition === "MiuixDefault" || transition === "Modal" || transition === "Expansion")
      ? dimAmount * (1 - transitioningTop.relativeDepth)
      : 0;

  return (
    <div
      ref={hostRef}
      style={{ backgroundColor: backdropColor, overflowAnchor: restoreScroll ? "none" : undefined }}
      className={cn(
        "relative w-full",
        fullScreen && "h-dvh",
        !isSettled && "overflow-hidden",
        className,
      )}
    >
      {visible.map(({ slot, index, relativeDepth }) => {
        const provided = entryProvider(slot.key);
        const isObj = isNavEntryObject(provided);
        const entryTransition = (isObj && provided.transition) || transition;
        const content = isObj ? provided.render() : provided;
        const isTopSettled = Math.abs(relativeDepth) <= 0.001 && index === targetTop;
        const isCovered = relativeDepth < -0.001;
        const isMoving = Math.abs(relativeDepth) > 0.001;

        const role: NavRole = isTopSettled
          ? "Settled"
          : isCovered
            ? activeChange === "Pop" || activeChange === "MultiPop"
              ? "Revealed"
              : "Covered"
            : activeChange === "Pop" || activeChange === "MultiPop"
              ? "Leaving"
              : "Entering";

        let layerStyle: React.CSSProperties = {
          zIndex: index * 2 + 1,
        };
        let innerStyle: React.CSSProperties | undefined;

        const useExpansion =
          entryTransition === "Expansion" && slot.anchor != null && relativeDepth > 0;
        const effectivePreset: NavTransitionPreset =
          entryTransition === "Expansion" && slot.anchor == null
            ? "MiuixDefault"
            : entryTransition;

        if (useExpansion) {
          const p = Math.max(0, Math.min(1, 1 - relativeDepth));
          const frame = computeNavExpandFrame(
            slot.anchor,
            Math.max(1, vw),
            Math.max(1, vh),
            p,
            enableCornerClip ? cornerClipRadius : 0,
          );
          const contentOffsetX =
            frame.left + (frame.width - Math.max(1, vw) * frame.scale) * 0.5;
          layerStyle = {
            ...layerStyle,
            clipPath: `inset(${frame.top.toFixed(1)}px ${frame.right.toFixed(1)}px ${frame.bottom.toFixed(1)}px ${frame.left.toFixed(1)}px round ${frame.cornerRadius.toFixed(1)}px)`,
            backgroundColor: `color-mix(in srgb, var(--miuix-surface) ${Math.round(navExpandFraction(p, SOURCE_COVER_END, 0.8) * 100)}%, var(--miuix-surface-container))`,
            opacity: frame.containerAlpha,
          };
          innerStyle = {
            transformOrigin: "top left",
            transform: `translate3d(${contentOffsetX.toFixed(1)}px, ${frame.top.toFixed(1)}px, 0) scale(${frame.scale.toFixed(4)})`,
            opacity: frame.contentAlpha,
          };
        } else if (effectivePreset === "MiuixDefault") {
          if (relativeDepth > 0) {
            const tx = Math.round(relativeDepth * dirSign * vw);
            layerStyle.transform = `translate3d(${tx}px, 0, 0)`;
          } else if (relativeDepth < 0) {
            const tx = Math.round(relativeDepth * 0.25 * dirSign * vw);
            layerStyle.transform = `translate3d(${tx}px, 0, 0)`;
            layerStyle.opacity = Math.max(0, Math.min(1, 1 + 0.1 * relativeDepth));
          }
        } else if (effectivePreset === "Modal") {
          if (relativeDepth > 0) {
            const ty = Math.round(relativeDepth * vh);
            layerStyle.transform = `translate3d(0, ${ty}px, 0)`;
          }
        } else if (effectivePreset === "AOSP") {
          const tx = Math.round(96 * relativeDepth);
          layerStyle.transform = `translate3d(${tx}px, 0, 0)`;
          if (relativeDepth > 0) {
            const p = Math.max(0, Math.min(1, 1 - relativeDepth));
            layerStyle.opacity =
              activeChange === "Pop" || activeChange === "MultiPop"
                ? aospCloseAlpha(relativeDepth)
                : aospOpenAlpha(p);
          }
        }

        const shouldClipCorners =
          enableCornerClip &&
          cornerClipRadius > 0 &&
          effectivePreset !== "Expansion" &&
          relativeDepth > 0.001 &&
          relativeDepth < 0.999;
        if (shouldClipCorners) {
          if (cornerClipMode === "All") {
            layerStyle.borderRadius = cornerClipRadius;
          } else if (isRtl) {
            layerStyle.borderTopRightRadius = cornerClipRadius;
            layerStyle.borderBottomRightRadius = cornerClipRadius;
          } else {
            layerStyle.borderTopLeftRadius = cornerClipRadius;
            layerStyle.borderBottomLeftRadius = cornerClipRadius;
          }
          layerStyle.overflow = "hidden";
        }

        const blockPointer =
          isCovered || role === "Leaving" || (blockInputDuringTransition && isMoving);

        const isFlowBase = !fullScreen && index === Math.min(targetTop, renderedSlots.length - 1);

        const scopeValue: NavTransitionScopeValue = {
          relativeDepth,
          role,
          change: activeChange,
          isRunning: !isSettled,
          isGestureActive,
        };

        const insertScrimBefore =
          transitioningTop && transitioningTop.index === index && scrimOpacity > 0.001;

        return (
          <React.Fragment key={slot.id}>
            {insertScrimBefore ? (
              <div
                aria-hidden="true"
                style={{
                  zIndex: index * 2,
                  opacity: scrimOpacity,
                }}
                className={cn(
                  "pointer-events-none bg-black",
                  fullScreen ? "fixed inset-0" : "absolute inset-0",
                )}
              />
            ) : null}
            <div
              ref={(node) => {
                if (node) node.inert = isCovered;
              }}
              aria-hidden={isCovered || undefined}
              data-miuix-nav-scroll={fullScreen && isTopSettled ? "true" : undefined}
              data-miuix-scroll-container={fullScreen && isTopSettled ? "true" : undefined}
              style={layerStyle}
              className={cn(
                fullScreen
                  ? "fixed inset-0 overflow-y-auto overflow-x-hidden bg-[var(--miuix-surface)]"
                  : isFlowBase
                    ? "relative w-full bg-[var(--miuix-surface)]"
                    : "absolute inset-0 overflow-hidden bg-[var(--miuix-surface)]",
                blockPointer && "pointer-events-none",
                isSettled && isCovered && "hidden",
              )}
            >
              <LocalNavTransitionScope.Provider value={scopeValue}>
                <div style={innerStyle} className={fullScreen ? "min-h-full w-full" : "w-full"}>
                  {content}
                </div>
              </LocalNavTransitionScope.Provider>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}
