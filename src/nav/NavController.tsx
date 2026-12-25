import React, { useCallback, useMemo, useState } from "react";
import { MiuixSpringPresets, useFolmeSpring } from "../anim/folmeSpring";
import { cn } from "../utils/cn";

export type NavTransitionPreset = "MiuixDefault" | "Modal" | "Expansion" | "None";

export const NavTransitions = {
  MiuixDefault: "MiuixDefault" as const,
  Modal: "Modal" as const,
  Expansion: "Expansion" as const,
  None: "None" as const,
};

export interface NavController<K> {
  backStack: readonly K[];
  current: K;
  canPop: boolean;
  lastAction: "push" | "pop" | "replace";
  push: (key: K) => void;
  pop: () => void;
  replace: (key: K) => void;
  popToRoot: () => void;
}

export function useNavController<K>(initialKey: K): NavController<K> {
  const [backStack, setBackStack] = useState<K[]>([initialKey]);
  const [lastAction, setLastAction] = useState<"push" | "pop" | "replace">("push");

  const push = useCallback((key: K) => {
    setLastAction("push");
    setBackStack((prev) => [...prev, key]);
  }, []);

  const pop = useCallback(() => {
    setLastAction("pop");
    setBackStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const replace = useCallback((key: K) => {
    setLastAction("replace");
    setBackStack((prev) => [...prev.slice(0, -1), key]);
  }, []);

  const popToRoot = useCallback(() => {
    setLastAction("pop");
    setBackStack((prev) => (prev.length > 0 ? [prev[0]] : prev));
  }, []);

  return useMemo(
    () => ({
      backStack,
      current: backStack[backStack.length - 1],
      canPop: backStack.length > 1,
      lastAction,
      push,
      pop,
      replace,
      popToRoot,
    }),
    [backStack, lastAction, push, pop, replace, popToRoot],
  );
}

export const rememberNavBackStack = useNavController;

export interface NavDisplayProps<K> {
  controller: NavController<K>;
  entryProvider: (key: K) => React.ReactNode;
  transition?: NavTransitionPreset;
  className?: string;
}

export function NavDisplay<K>({
  controller,
  entryProvider,
  transition = NavTransitions.MiuixDefault,
  className,
}: NavDisplayProps<K>) {
  const depth = controller.backStack.length;
  const animatedDepth = useFolmeSpring(depth, MiuixSpringPresets.Default);
  const offsetPx = transition === "None" ? 0 : (depth - animatedDepth) * 32;

  return (
    <div
      style={{ transform: `translate3d(${offsetPx}px, 0, 0)` }}
      className={cn("w-full", className)}
    >
      {entryProvider(controller.current)}
    </div>
  );
}
