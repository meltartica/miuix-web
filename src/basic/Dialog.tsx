import React, { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { MiuixSpringPresets } from "../anim/folmeSpring";
import { useSquircleClip } from "../squircle/useSquircle";
import { cn } from "../utils/cn";
import { DismissStateContext } from "../utils/dismissState";

export const DialogDefaults = {
  MaxWidth: 420,
  CornerRadius: 32,
  outsideMargin: { width: 12, height: 12 } as const,
  insideMargin: { width: 24, height: 24 } as const,
  titleColor: () => "var(--miuix-on-background)",
  summaryColor: () => "var(--miuix-on-surface-secondary)",
  backgroundColor: () => "var(--miuix-background)",
};

export type DialogMotion = "Default" | "Glass";

/** Shrinks the centered panel by 60 px on its longer side, never below 0.8 (1:1 with `DialogMotion.kt`). */
export function centeredDialogStartScale(panelWidthPx: number, panelHeightPx: number): number {
  const longerSide = Math.max(panelWidthPx, panelHeightPx);
  if (longerSide <= 0) return 0.8;
  return Math.max(0.8, 1 - 60 / longerSide);
}

function detectIsLargeScreen(): boolean {
  if (typeof window === "undefined") return false;
  return window.innerWidth >= 840 && window.innerHeight >= 480;
}

/**
 * Shared enter/exit animation engine for [Dialog] and [GlassDialog], mirroring
 * `DialogContentLayout.kt` and `DialogMotion.kt`.
 */
export function useDialogAnimation({
  show,
  largeScreen,
  motion = "Default",
  outsideMarginBottom = 12,
  onDismissFinished,
}: {
  show: boolean;
  largeScreen?: boolean;
  motion?: DialogMotion;
  outsideMarginBottom?: number;
  onDismissFinished?: () => void;
}) {
  const [windowLarge, setWindowLarge] = useState(detectIsLargeScreen);
  const [mounted, setMounted] = useState(show);
  const [scrimVisible, setScrimVisible] = useState(false);
  const [activeLargeScreen, setActiveLargeScreen] = useState(() => largeScreen ?? detectIsLargeScreen());
  const [progress, setProgress] = useState(show ? 1 : 0);
  const [panelSize, setPanelSize] = useState({ width: 0, height: 0 });

  const panelRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(show ? 1 : 0);
  const velRef = useRef(0);
  const enterSettledRef = useRef(show);
  const wasShownRef = useRef(show);
  const rafRef = useRef<number | null>(null);
  const onDismissFinishedRef = useRef(onDismissFinished);
  onDismissFinishedRef.current = onDismissFinished;

  useEffect(() => {
    if (typeof window === "undefined" || largeScreen !== undefined) return;
    const onResize = () => setWindowLarge(detectIsLargeScreen());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [largeScreen]);

  const resolvedLarge = largeScreen ?? windowLarge;

  useLayoutEffect(() => {
    if (!mounted || !panelRef.current) return;
    const el = panelRef.current;
    const measure = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (w > 0 || h > 0) {
        setPanelSize((prev) => (prev.width === w && prev.height === h ? prev : { width: w, height: h }));
      }
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mounted]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    if (show) {
      const largeAtStart = resolvedLarge;
      setActiveLargeScreen(largeAtStart);
      if (!wasShownRef.current) {
        posRef.current = 0;
        velRef.current = 0;
        setProgress(0);
      }
      wasShownRef.current = true;
      enterSettledRef.current = false;
      setMounted(true);
      const scrimRaf = requestAnimationFrame(() => setScrimVisible(true));

      const spring = largeAtStart
        ? MiuixSpringPresets.DialogCenteredEnter
        : motion === "Glass"
          ? MiuixSpringPresets.GlassDialogEnter
          : MiuixSpringPresets.DefaultDialogEnter;
      const stiffness = ((2 * Math.PI) / spring.response) ** 2;
      const dampingCoeff = 2 * spring.damping * Math.sqrt(stiffness);
      const eps = spring.precision;

      let lastTime: number | null = null;
      const tick = (now: number) => {
        if (lastTime === null) {
          lastTime = now;
          rafRef.current = requestAnimationFrame(tick);
          return;
        }
        const dt = Math.min((now - lastTime) / 1000, 0.032);
        lastTime = now;
        const steps = dt > 0.016 ? 2 : 1;
        const stepDt = dt / steps;
        for (let i = 0; i < steps; i++) {
          const accel = stiffness * (1 - posRef.current) - dampingCoeff * velRef.current;
          velRef.current += accel * stepDt;
          posRef.current += velRef.current * stepDt;
        }
        if (Math.abs(1 - posRef.current) < 0.005 && Math.abs(velRef.current) < 0.05) {
          enterSettledRef.current = true;
        }
        if (Math.abs(1 - posRef.current) < eps && Math.abs(velRef.current) < eps) {
          posRef.current = 1;
          velRef.current = 0;
          enterSettledRef.current = true;
          setProgress(1);
          rafRef.current = null;
          return;
        }
        setProgress(posRef.current);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(scrimRaf);
    }

    setScrimVisible(false);
    if (!wasShownRef.current && !mounted) return;
    wasShownRef.current = false;

    const largeAtStart = activeLargeScreen;
    if (!largeAtStart && motion === "Glass") {
      const spring = enterSettledRef.current
        ? MiuixSpringPresets.GlassDialogExit
        : MiuixSpringPresets.GlassDialogExitInterrupted;
      const stiffness = ((2 * Math.PI) / spring.response) ** 2;
      const dampingCoeff = 2 * spring.damping * Math.sqrt(stiffness);

      let lastTime: number | null = null;
      const tick = (now: number) => {
        if (lastTime === null) {
          lastTime = now;
          rafRef.current = requestAnimationFrame(tick);
          return;
        }
        const dt = Math.min((now - lastTime) / 1000, 0.032);
        lastTime = now;
        const steps = dt > 0.016 ? 2 : 1;
        const stepDt = dt / steps;
        for (let i = 0; i < steps; i++) {
          const accel = stiffness * (0 - posRef.current) - dampingCoeff * velRef.current;
          velRef.current += accel * stepDt;
          posRef.current += velRef.current * stepDt;
        }
        if (posRef.current <= 0.002) {
          posRef.current = 0;
          velRef.current = 0;
          setProgress(0);
          setMounted(false);
          rafRef.current = null;
          onDismissFinishedRef.current?.();
          return;
        }
        setProgress(posRef.current);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
      return;
    }

    // Centered or Default exit: 200ms DecelerateEasing(1.5) => 1 - (1 - t)^3
    const startVal = posRef.current;
    const durationMs = 200;
    let startTime: number | null = null;
    const tick = (now: number) => {
      if (startTime === null) {
        startTime = now;
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - (1 - t) ** 3;
      const next = startVal * (1 - eased);
      posRef.current = next;
      if (t >= 1 || next <= 0.001) {
        posRef.current = 0;
        velRef.current = 0;
        setProgress(0);
        setMounted(false);
        rafRef.current = null;
        onDismissFinishedRef.current?.();
        return;
      }
      setProgress(next);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [show, motion]);

  const effectiveLarge = show ? resolvedLarge : activeLargeScreen;
  let panelTransform: string;
  let panelOpacity: number | undefined;

  if (effectiveLarge) {
    const startScale = centeredDialogStartScale(panelSize.width, panelSize.height);
    const scale = startScale + (1 - startScale) * progress;
    panelTransform = `scale(${scale.toFixed(4)})`;
    // Omit opacity at rest so centered GlassDialog never creates a Backdrop Root.
    panelOpacity = progress < 0.999 ? Math.max(0, Math.min(1, progress)) : undefined;
  } else {
    const offScreen = (panelSize.height || 300) + outsideMarginBottom;
    const offsetY = (1 - progress) * offScreen;
    panelTransform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
    panelOpacity = undefined;
  }

  const scrimTransition =
    motion === "Glass"
      ? "opacity 100ms linear"
      : show
        ? "opacity 300ms cubic-bezier(0.22, 1, 0.36, 1)"
        : "opacity 350ms cubic-bezier(0.22, 1, 0.36, 1)";

  return {
    mounted,
    scrimVisible,
    panelRef,
    activeLargeScreen: effectiveLarge,
    panelTransform,
    panelOpacity,
    scrimTransition,
    progress,
  };
}

export interface DialogProps {
  show: boolean;
  onDismissRequest?: () => void;
  onDismissFinished?: () => void;
  title?: string;
  titleColor?: string;
  summary?: string;
  summaryColor?: string;
  backgroundColor?: string;
  enableWindowDim?: boolean;
  outsideMargin?: { width: number; height: number };
  insideMargin?: { width: number; height: number };
  defaultWindowInsetsPadding?: boolean;
  renderInRootScaffold?: boolean;
  maxWidth?: number;
  largeScreen?: boolean;
  cornerRadius?: number;
  dimColor?: string;
  motion?: DialogMotion;
  children?: ReactNode;
  confirmText?: string;
  dismissText?: string;
  onConfirm?: () => void;
  confirmVariant?: "primary" | "danger";
  className?: string;
  style?: CSSProperties;
}

export function Dialog({
  show,
  onDismissRequest,
  onDismissFinished,
  title,
  titleColor = DialogDefaults.titleColor(),
  summary,
  summaryColor = DialogDefaults.summaryColor(),
  backgroundColor = DialogDefaults.backgroundColor(),
  enableWindowDim = true,
  outsideMargin = DialogDefaults.outsideMargin,
  insideMargin = DialogDefaults.insideMargin,
  maxWidth = DialogDefaults.MaxWidth,
  largeScreen,
  cornerRadius,
  dimColor = "var(--miuix-window-dimming)",
  motion = "Default",
  children,
  confirmText,
  dismissText,
  onConfirm,
  confirmVariant = "primary",
  className,
  style,
}: DialogProps) {
  const {
    mounted,
    scrimVisible,
    panelRef,
    activeLargeScreen,
    panelTransform,
    panelOpacity,
    scrimTransition,
  } = useDialogAnimation({
    show,
    largeScreen,
    motion,
    outsideMarginBottom: outsideMargin.height,
    onDismissFinished,
  });

  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onDismissRequest?.();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [show, onDismissRequest]);

  const resolvedCornerRadius = cornerRadius ?? DialogDefaults.CornerRadius;
  const dialogSquircle = useSquircleClip<HTMLDivElement>({
    cornerRadius: resolvedCornerRadius,
    externalRef: panelRef,
  });

  if (!mounted) return null;

  const dialogNode = (
    <DismissStateContext.Provider value={onDismissRequest}>
      <div role="dialog" aria-modal="true" className="miuix-portal fixed inset-0 z-[110]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundColor: enableWindowDim ? dimColor : "transparent",
            opacity: enableWindowDim && scrimVisible ? 1 : 0,
            transition: scrimTransition,
          }}
        />
        <div
          onClick={onDismissRequest}
          style={{
            padding: `${outsideMargin.height}px ${outsideMargin.width}px`,
          }}
          className={cn(
            "absolute inset-0 flex justify-center",
            activeLargeScreen ? "items-center" : "items-end",
          )}
        >
          <div
            ref={dialogSquircle.ref}
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor,
              maxWidth,
              maxHeight: activeLargeScreen ? "66.67dvh" : undefined,
              ...dialogSquircle.style,
              padding: `${insideMargin.height}px ${insideMargin.width}px`,
              transform: panelTransform,
              opacity: panelOpacity,
              ...style,
            }}
            className={cn("w-full overflow-y-auto no-scrollbar overscroll-contain", className)}
          >
            {title ? (
              <h2
                className="pb-3 text-center text-[18px] font-medium leading-[24px]"
                style={{ color: titleColor }}
              >
                {title}
              </h2>
            ) : null}
            {summary ? (
              <p
                className="pb-3 text-center text-[16px] leading-[21px]"
                style={{ color: summaryColor }}
              >
                {summary}
              </p>
            ) : null}
            {children}

            {(confirmText || dismissText) && (
              <div className="mt-5 flex items-center gap-3">
                {dismissText ? (
                  <button
                    type="button"
                    onClick={onDismissRequest}
                    className="miuix-sink flex-1 rounded-[16px] bg-[var(--miuix-secondary-variant)] py-3 text-[16px] font-medium text-[var(--miuix-on-secondary-variant)] cursor-pointer"
                  >
                    {dismissText}
                  </button>
                ) : null}
                {confirmText ? (
                  <button
                    type="button"
                    onClick={() => {
                      onConfirm?.();
                      onDismissRequest?.();
                    }}
                    style={{
                      backgroundColor:
                        confirmVariant === "danger" ? "var(--miuix-error)" : "var(--miuix-primary)",
                      color:
                        confirmVariant === "danger"
                          ? "var(--miuix-on-error)"
                          : "var(--miuix-on-primary)",
                    }}
                    className="miuix-sink flex-1 rounded-[16px] py-3 text-[16px] font-medium cursor-pointer"
                  >
                    {confirmText}
                  </button>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </DismissStateContext.Provider>
  );

  return typeof document !== "undefined" ? createPortal(dialogNode, document.body) : dialogNode;
}

export const OverlayDialog = Dialog;
export const WindowDialog = Dialog;
