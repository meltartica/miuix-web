import { useEffect, useRef, useState } from "react";

export interface FolmeSpringConfig {
  /** Damping ratio: 1.0 = critically damped, < 1.0 = underdamped (bouncy). */
  damping?: number;
  /** Response time in seconds (smaller = faster). */
  response?: number;
  /** Direct stiffness override (if provided, overrides response). */
  stiffness?: number;
  /** Settle threshold. */
  precision?: number;
}

export const MiuixSpringPresets = {
  /** Switch thumb travel: folmeSpring(damping = 0.6f, response = 0.346f) */
  SwitchThumb: { damping: 0.6, response: 0.346 } satisfies FolmeSpringConfig,
  /** Switch thumb press scale: spring(0.6f, 987f) */
  SwitchScale: { damping: 0.6, stiffness: 987 } satisfies FolmeSpringConfig,
  /** SinkFeedback: spring(0.8f, 600f) */
  SinkFeedback: { damping: 0.8, stiffness: 600 } satisfies FolmeSpringConfig,
  /** TiltFeedback: spring(0.6f, 400f) */
  TiltFeedback: { damping: 0.6, stiffness: 400 } satisfies FolmeSpringConfig,
  /** NavigationRail expand/collapse: folmeSpring(0.9f, 0.35f) */
  NavigationRail: { damping: 0.9, response: 0.35 } satisfies FolmeSpringConfig,
  /** Glass popup enter: folmeSpring(0.8f, 0.28f) */
  GlassPopupEnter: { damping: 0.8, response: 0.28 } satisfies FolmeSpringConfig,
  /** Glass popup exit: folmeSpring(0.95f, 0.2f) */
  GlassPopupExit: { damping: 0.95, response: 0.2 } satisfies FolmeSpringConfig,
  /** Glass dropdown arc bounds enter: folmeSpring(0.8f, 0.35f) */
  ArcBoundsEnter: { damping: 0.8, response: 0.35, precision: 0.0015 } satisfies FolmeSpringConfig,
  /** Glass dropdown arc bounds exit: folmeSpring(0.8f, 0.22f) */
  ArcBoundsExit: { damping: 0.8, response: 0.22, precision: 0.0015 } satisfies FolmeSpringConfig,
  /** Glass dropdown arc position enter: folmeSpring(0.8f, 0.22f) */
  ArcPositionEnter: { damping: 0.8, response: 0.22, precision: 0.0015 } satisfies FolmeSpringConfig,
  /** Glass dropdown arc position exit: folmeSpring(0.8f, 0.35f) */
  ArcPositionExit: { damping: 0.8, response: 0.35, precision: 0.0015 } satisfies FolmeSpringConfig,
  /** Glass navigation indicator leading edge: folmeSpring(0.7f, 0.4f) */
  NavIndicator: { damping: 0.7, response: 0.4 } satisfies FolmeSpringConfig,
  /** Glass navigation indicator trailing edge: folmeSpring(0.75f, 0.5f) */
  NavIndicatorTrail: { damping: 0.75, response: 0.5 } satisfies FolmeSpringConfig,
  /** Glass navigation indicator drag follow: folmeSpring(1f, 0.15f) */
  NavDragFollow: { damping: 1.0, response: 0.15 } satisfies FolmeSpringConfig,
  /** Glass press down: folmeSpring(0.99f, 0.15f) */
  PressDown: { damping: 0.99, response: 0.15 } satisfies FolmeSpringConfig,
  /** Glass press up: folmeSpring(0.99f, 0.3f) */
  PressUp: { damping: 0.99, response: 0.3 } satisfies FolmeSpringConfig,
  /** BottomSheet slide enter/exit: folmeSpring(0.9f, 0.38f, 0.00005f) */
  SheetSlide: { damping: 0.9, response: 0.38, precision: 0.00005 } satisfies FolmeSpringConfig,
  /** Glass BottomSheet drag settle: folmeSpring(0.85f, 0.35f) */
  GlassSheetSettle: { damping: 0.85, response: 0.35 } satisfies FolmeSpringConfig,
  /** Dialog centered enter/alpha: folmeSpring(0.8f, 0.3f, 0.001f) */
  DialogCenteredEnter: { damping: 0.8, response: 0.3, precision: 0.001 } satisfies FolmeSpringConfig,
  /** Glass Dialog bottom-attached enter: folmeSpring(0.84f, 0.3f, 0.001f) */
  GlassDialogEnter: { damping: 0.84, response: 0.3, precision: 0.001 } satisfies FolmeSpringConfig,
  /** Default Dialog bottom-attached enter: folmeSpring(0.82f, 0.3f, 0.001f) */
  DefaultDialogEnter: { damping: 0.82, response: 0.3, precision: 0.001 } satisfies FolmeSpringConfig,
  /** Glass Dialog bottom-attached exit: folmeSpring(0.97f, 0.33f, 0.001f) */
  GlassDialogExit: { damping: 0.97, response: 0.33, precision: 0.001 } satisfies FolmeSpringConfig,
  /** Glass Dialog interrupted exit: folmeSpring(0.97f, 0.45f, 0.001f) */
  GlassDialogExitInterrupted: { damping: 0.97, response: 0.45, precision: 0.001 } satisfies FolmeSpringConfig,
  /** Default smooth UI spring */
  Default: { damping: 0.85, response: 0.32 } satisfies FolmeSpringConfig,
} as const;

/**
 * Animates a numeric value toward `target` using Miuix's `folmeSpring` damped harmonic
 * oscillator physics on `requestAnimationFrame`. Interruptible mid-flight while preserving velocity.
 */
export function useFolmeSpring(
  target: number,
  config: FolmeSpringConfig = MiuixSpringPresets.Default,
  snap = false,
): number {
  const [value, setValue] = useState(target);
  const posRef = useRef(target);
  const velRef = useRef(0);
  const targetRef = useRef(target);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const damping = config.damping ?? 0.85;
  const response = Math.max(0.001, config.response ?? 0.32);
  const stiffness =
    config.stiffness ?? ((2 * Math.PI) / response) ** 2;
  const angularFreq = Math.sqrt(stiffness);
  const dampingCoeff = 2 * damping * angularFreq;
  const precision = config.precision ?? 0.001;

  const stiffnessRef = useRef(stiffness);
  const dampingCoeffRef = useRef(dampingCoeff);
  const precisionRef = useRef(precision);

  targetRef.current = target;
  stiffnessRef.current = stiffness;
  dampingCoeffRef.current = dampingCoeff;
  precisionRef.current = precision;

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (snap) {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      posRef.current = target;
      velRef.current = 0;
      setValue(target);
      return;
    }

    // Already settled at target
    if (
      Math.abs(posRef.current - targetRef.current) < precisionRef.current &&
      Math.abs(velRef.current) < precisionRef.current
    ) {
      if (posRef.current !== targetRef.current) {
        posRef.current = targetRef.current;
        setValue(targetRef.current);
      }
      return;
    }

    if (rafRef.current !== null) return;
    lastTimeRef.current = null;

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      const rawDt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;
      // Sub-step large frames for numerical stability
      const dt = Math.min(rawDt, 0.032);
      // Fast springs need smaller steps to keep semi-implicit Euler stable.
      const rate = Math.max(62.5, 2 * Math.sqrt(stiffnessRef.current), dampingCoeffRef.current);
      const subSteps = Math.max(1, Math.ceil(dt * rate));
      const stepDt = dt / subSteps;
      const k = stiffnessRef.current;
      const c = dampingCoeffRef.current;
      const eps = precisionRef.current;

      for (let s = 0; s < subSteps; s++) {
        const disp = targetRef.current - posRef.current;
        const accel = k * disp - c * velRef.current;
        velRef.current += accel * stepDt;
        posRef.current += velRef.current * stepDt;
      }

      if (
        Math.abs(targetRef.current - posRef.current) < eps &&
        Math.abs(velRef.current) < eps
      ) {
        posRef.current = targetRef.current;
        velRef.current = 0;
        setValue(targetRef.current);
        rafRef.current = null;
        return;
      }

      setValue(posRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [target, stiffness, dampingCoeff, precision, snap]);

  return snap ? target : value;
}
