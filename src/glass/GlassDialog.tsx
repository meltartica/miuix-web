import React, { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { DialogDefaults, useDialogAnimation } from "../basic/Dialog";
import {
  resolveGlassEdgeStroke,
  resolveGlassMaterialStyle,
  type GlassMaterialVariant,
} from "../material/GlassMaterials";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { useSquircleClip } from "../squircle/useSquircle";
import { cn } from "../utils/cn";
import { DismissStateContext } from "../utils/dismissState";

export const GlassDialogDefaults = {
  ScrimColor: "rgba(0, 0, 0, 0.2)",
  containerColor: () => "var(--miuix-background)",
  material: (isDark = true): GlassMaterialVariant =>
    isDark ? "DialogGlassDark" : "DialogGlassLight",
  stroke: (isDark = true, alpha = 1) => resolveGlassEdgeStroke("small", isDark, alpha),
};

export type GlassDialogButtonRole = "Normal" | "Primary" | "Destructive";

export const GlassDialogButtonRole = {
  Normal: "Normal" as const,
  Primary: "Primary" as const,
  Destructive: "Destructive" as const,
};

export interface GlassDialogButtonColors {
  containerColor: string;
  contentColor: string;
  disabledContainerColor: string;
  disabledContentColor: string;
}

export const GlassDialogButtonDefaults = {
  CornerRadius: 16,
  MinWidth: 0,
  MinHeight: 50,
  InsideMargin: "0 24px",
  pressedColor: (isDark = true) =>
    isDark ? "rgba(255, 255, 255, 0.141)" : "rgba(0, 0, 0, 0.122)",
  buttonColors: (
    role: GlassDialogButtonRole = "Normal",
    isDark = true,
    isDynamic = false,
  ): GlassDialogButtonColors => {
    const tonalBg = isDynamic
      ? isDark
        ? "color-mix(in srgb, var(--miuix-secondary-container) 50%, transparent)"
        : "color-mix(in srgb, color-mix(in srgb, var(--miuix-secondary-container) 86%, var(--miuix-on-secondary-container)) 72%, transparent)"
      : isDark
        ? "rgba(255, 255, 255, 0.141)"
        : "rgba(0, 0, 0, 0.059)";
    if (role === "Primary") {
      return {
        containerColor: "var(--miuix-primary)",
        contentColor: "var(--miuix-on-primary)",
        disabledContainerColor: "var(--miuix-disabled-primary-button)",
        disabledContentColor: "var(--miuix-disabled-on-primary-button)",
      };
    }
    if (role === "Destructive") {
      return {
        containerColor: tonalBg,
        contentColor: "var(--miuix-error)",
        disabledContainerColor: tonalBg,
        disabledContentColor: "color-mix(in srgb, var(--miuix-error) 30%, transparent)",
      };
    }
    return {
      containerColor: tonalBg,
      contentColor: "var(--miuix-on-background)",
      disabledContainerColor: tonalBg,
      disabledContentColor: isDark ? "rgba(255, 255, 255, 0.38)" : "rgba(0, 0, 0, 0.38)",
    };
  },
};

export interface GlassDialogButtonProps {
  onClick: () => void;
  enabled?: boolean;
  role?: GlassDialogButtonRole;
  colors?: GlassDialogButtonColors;
  pressedColor?: string;
  cornerRadius?: number;
  minWidth?: number;
  minHeight?: number;
  insideMargin?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function GlassDialogButton({
  onClick,
  enabled = true,
  role = "Normal",
  colors,
  pressedColor,
  cornerRadius = GlassDialogButtonDefaults.CornerRadius,
  minWidth = GlassDialogButtonDefaults.MinWidth,
  minHeight = GlassDialogButtonDefaults.MinHeight,
  insideMargin = GlassDialogButtonDefaults.InsideMargin,
  className,
  style,
  children,
}: GlassDialogButtonProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const [pressed, setPressed] = useState(false);
  const releaseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const buttonSquircle = useSquircleClip<HTMLButtonElement>({ cornerRadius });

  useEffect(() => {
    return () => {
      if (releaseTimerRef.current) clearTimeout(releaseTimerRef.current);
    };
  }, []);

  const resolvedColors =
    colors ?? GlassDialogButtonDefaults.buttonColors(role, resolvedDark, Boolean(isDynamicColor));
  const resolvedPressed = pressedColor ?? GlassDialogButtonDefaults.pressedColor(resolvedDark);

  const endPress = () => {
    if (releaseTimerRef.current) clearTimeout(releaseTimerRef.current);
    releaseTimerRef.current = setTimeout(() => {
      releaseTimerRef.current = null;
      setPressed(false);
    }, 200);
  };

  return (
    <button
      ref={buttonSquircle.ref}
      type="button"
      disabled={!enabled}
      onPointerDown={() => {
        if (!enabled) return;
        if (releaseTimerRef.current) {
          clearTimeout(releaseTimerRef.current);
          releaseTimerRef.current = null;
        }
        setPressed(true);
      }}
      onPointerUp={endPress}
      onPointerCancel={endPress}
      onPointerLeave={endPress}
      onClick={() => enabled && onClick()}
      style={{
        ...buttonSquircle.style,
        minWidth,
        minHeight,
        padding: insideMargin,
        backgroundColor: enabled
          ? resolvedColors.containerColor
          : resolvedColors.disabledContainerColor,
        color: enabled ? resolvedColors.contentColor : resolvedColors.disabledContentColor,
        ...style,
      }}
      className={cn(
        "relative inline-flex items-center justify-center overflow-hidden text-[17px] font-normal",
        enabled ? "cursor-pointer" : "cursor-not-allowed",
        className,
      )}
    >
      <span
        aria-hidden="true"
        style={{
          borderRadius: cornerRadius,
          backgroundColor: resolvedPressed,
          opacity: pressed && enabled ? 1 : 0,
          transition: pressed ? "opacity 150ms ease-out" : "opacity 300ms ease-out",
        }}
        className="pointer-events-none absolute inset-0"
      />
      <span className="relative z-10 inline-flex items-center justify-center">{children}</span>
    </button>
  );
}

export interface GlassDialogProps {
  show?: boolean;
  open?: boolean;
  onDismissRequest: () => void;
  onDismissFinished?: () => void;
  enableWindowDim?: boolean;
  largeScreen?: boolean;
  title?: string;
  titleColor?: string;
  summary?: string;
  summaryColor?: string;
  cornerRadius?: number;
  maxWidth?: number;
  outsideMargin?: { width: number; height: number };
  insideMargin?: { width: number; height: number };
  containerColor?: string;
  dimColor?: string;
  material?: GlassMaterialVariant;
  stroke?: string | null;
  alpha?: number;
  children?: ReactNode;
  confirmText?: string;
  dismissText?: string;
  onConfirm?: () => void;
  confirmVariant?: "primary" | "danger";
  className?: string;
  style?: CSSProperties;
}

export function GlassDialog({
  show,
  open,
  onDismissRequest,
  onDismissFinished,
  enableWindowDim = true,
  largeScreen,
  title,
  titleColor = "var(--miuix-on-background)",
  summary,
  summaryColor = "var(--miuix-on-surface-secondary)",
  cornerRadius,
  maxWidth = DialogDefaults.MaxWidth,
  outsideMargin = DialogDefaults.outsideMargin,
  insideMargin = DialogDefaults.insideMargin,
  containerColor,
  dimColor = GlassDialogDefaults.ScrimColor,
  material,
  stroke,
  alpha = 1,
  children,
  confirmText,
  dismissText,
  onConfirm,
  confirmVariant = "primary",
  className,
  style,
}: GlassDialogProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const isOpen = show ?? open ?? false;
  const {
    mounted,
    scrimVisible,
    panelRef,
    activeLargeScreen,
    panelTransform,
    panelOpacity,
    scrimTransition,
  } = useDialogAnimation({
    show: isOpen,
    largeScreen,
    motion: "Glass",
    outsideMarginBottom: outsideMargin.height,
    onDismissFinished,
  });

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onDismissRequest();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onDismissRequest]);

  if (!mounted) return null;

  const mat = resolveGlassMaterialStyle(material, {
    resolvedDark,
    isDynamicColor,
    alpha,
    defaultPreset: "dialog",
    dynamicTintVar: "var(--miuix-surface-container-high)",
    dynamicTintAlpha: 0.72,
  });
  const resolvedDialogBg = mat.backgroundColor;
  const resolvedDialogStroke =
    stroke !== undefined
      ? (stroke ?? "none")
      : resolveGlassEdgeStroke("small", resolvedDark, alpha);
  const resolvedBlurFilter = mat.backdropFilter;

  const combinedOpacity = panelOpacity;

  const dialogNode = (
    <DismissStateContext.Provider value={onDismissRequest}>
      <div role="dialog" aria-modal="true" className="fixed inset-0 z-[110]">
        {/* Separate scrim sibling so opacity < 1 never becomes a Backdrop Root over the panel. */}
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
            ref={panelRef}
            data-miuix-glass-blur="true"
            data-miuix-glass-dialog="true"
            onClick={(e) => e.stopPropagation()}
            style={
              {
                maxWidth,
                maxHeight: activeLargeScreen ? "66.67dvh" : undefined,
                borderRadius: cornerRadius ?? DialogDefaults.CornerRadius,
                padding: `${insideMargin.height}px ${insideMargin.width}px`,
                backgroundColor: resolvedDialogBg,
                boxShadow: resolvedDialogStroke,
                backdropFilter: resolvedBlurFilter,
                WebkitBackdropFilter: resolvedBlurFilter,
                transform: panelTransform,
                opacity: combinedOpacity,
                ...(containerColor ? { "--miuix-glass-dialog-fallback": containerColor } : {}),
                ...style,
              } as CSSProperties
            }
            className={cn("w-full overflow-y-auto", className)}
          >
            {title ? (
              <h2 className="pb-3 text-center text-[18px] font-medium" style={{ color: titleColor }}>
                {title}
              </h2>
            ) : null}
            {summary ? (
              <p className="pb-3 text-center text-[16px] leading-[1.35]" style={{ color: summaryColor }}>
                {summary}
              </p>
            ) : null}
            {children}

            {(confirmText || dismissText) && (
              <div className="mt-5 flex items-center gap-3">
                {dismissText ? (
                  <GlassDialogButton onClick={onDismissRequest} className="flex-1">
                    {dismissText}
                  </GlassDialogButton>
                ) : null}
                {confirmText ? (
                  <GlassDialogButton
                    role={confirmVariant === "danger" ? "Destructive" : "Primary"}
                    onClick={() => {
                      onConfirm?.();
                      onDismissRequest();
                    }}
                    className="flex-1"
                  >
                    {confirmText}
                  </GlassDialogButton>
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
