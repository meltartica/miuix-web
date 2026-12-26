// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0

import React, { createContext, useContext, useEffect, useRef } from "react";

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

export type NavSwipeDirection =
  | "StartToEnd"
  | "EndToStart"
  | "TopToBottom"
  | "BottomToTop"
  | "None";

export type NavCornerClipMode = "Leading" | "All";

export type NavRole = "Entering" | "Leaving" | "Covered" | "Revealed" | "Settled";

export type NavChange =
  | "None"
  | "Push"
  | "Pop"
  | "MultiPush"
  | "MultiPop"
  | "Replace"
  | "ReplaceAll";

export interface NavAnchorRect {
  left: number;
  top: number;
  width: number;
  height: number;
  cornerRadius?: number;
  el?: HTMLElement | null;
}

export interface NavEntry<K = unknown> {
  key: K;
  contentKey?: string;
  transition?: NavTransitionPreset;
  swipeDismiss?: NavSwipeDirection | boolean;
  metadata?: Record<string, unknown>;
  render: () => React.ReactNode;
}

export interface NavTransitionScopeValue {
  readonly relativeDepth: number;
  readonly role: NavRole;
  readonly change: NavChange;
  readonly isRunning: boolean;
  readonly isGestureActive: boolean;
}

const DEFAULT_SCOPE: NavTransitionScopeValue = Object.freeze({
  relativeDepth: 0,
  role: "Settled",
  change: "None",
  isRunning: false,
  isGestureActive: false,
});

export const LocalNavTransitionScope = createContext<NavTransitionScopeValue>(DEFAULT_SCOPE);

export function useNavTransitionScope(): NavTransitionScopeValue {
  return useContext(LocalNavTransitionScope);
}

// Declarative transition source registry (no outerHTML cloning).
const sourceRegistry = new Map<string, HTMLElement>();

export function registerNavTransitionSource(id: string, el: HTMLElement | null): void {
  if (!el) {
    sourceRegistry.delete(id);
  } else {
    sourceRegistry.set(id, el);
  }
}

export function resolveEffectiveZoom(el: HTMLElement | null): number {
  if (!el || typeof window === "undefined") return 1;
  let zoom = 1;
  let cur: HTMLElement | null = el;
  while (cur) {
    const z = Number.parseFloat(window.getComputedStyle(cur).zoom || "1");
    if (Number.isFinite(z) && z > 0) zoom *= z;
    cur = cur.parentElement;
  }
  return zoom > 0 ? zoom : 1;
}

export function measureNavAnchor(el: HTMLElement): NavAnchorRect {
  const rect = el.getBoundingClientRect();
  const zoom = resolveEffectiveZoom(el);
  const br =
    typeof window !== "undefined"
      ? Number.parseFloat(window.getComputedStyle(el).borderTopLeftRadius || "0")
      : 0;
  return {
    left: rect.left / zoom,
    top: rect.top / zoom,
    width: rect.width / zoom,
    height: rect.height / zoom,
    cornerRadius: Number.isFinite(br) && br > 0 ? br : undefined,
    el,
  };
}

export function getNavTransitionSourceRect(id: string): NavAnchorRect | null {
  const el = sourceRegistry.get(id);
  if (!el || !el.isConnected) return null;
  return measureNavAnchor(el);
}

export function useNavTransitionSource<T extends HTMLElement = HTMLDivElement>(id: string) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    registerNavTransitionSource(id, el);
    return () => registerNavTransitionSource(id, null);
  }, [id]);
  return ref;
}
