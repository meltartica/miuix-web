import React, { useEffect, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { DialogDefaults } from "../basic/Dialog";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";

export const GlassDialogDefaults = {
  ScrimColor: "rgba(0, 0, 0, 0.2)",
  containerColor: () => "var(--miuix-surface-container)",
};

export type GlassDialogButtonRole = "Normal" | "Primary" | "Destructive";

export const GlassDialogButtonRole = {
  Normal: "Normal" as const,
  Primary: "Primary" as const,
  Destructive: "Destructive" as const,
};

export const GlassDialogButtonDefaults = {
  CornerRadius: 16,
  MinWidth: 0,
  MinHeight: 50,
  InsideMargin: "0 24px",
};

export interface GlassDialogButtonProps {
  onClick: () => void;
  enabled?: boolean;
  role?: GlassDialogButtonRole;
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
  cornerRadius = GlassDialogButtonDefaults.CornerRadius,
  minWidth = GlassDialogButtonDefaults.MinWidth,
  minHeight = GlassDialogButtonDefaults.MinHeight,
  insideMargin = GlassDialogButtonDefaults.InsideMargin,
  className,
  style,
  children,
}: GlassDialogButtonProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const roleStyle: CSSProperties =
    role === "Primary"
      ? { backgroundColor: "var(--miuix-primary)", color: "var(--miuix-on-primary)" }
      : role === "Destructive"
        ? {
            backgroundColor: resolvedDark
              ? "rgba(255, 255, 255, 0.141)"
              : "rgba(0, 0, 0, 0.059)",
            color: "var(--miuix-error)",
          }
        : {
            backgroundColor: resolvedDark
              ? "rgba(255, 255, 255, 0.141)"
              : "rgba(0, 0, 0, 0.059)",
            color: resolvedDark ? "rgba(255, 255, 255, 0.8)" : "rgba(0, 0, 0, 0.9)",
          };

  return (
    <button
      type="button"
      disabled={!enabled}
      onClick={() => enabled && onClick()}
      style={{
        borderRadius: cornerRadius,
        minWidth,
        minHeight,
        padding: insideMargin,
        ...roleStyle,
        ...style,
      }}
      className={cn(
        "miuix-sink inline-flex items-center justify-center text-[17px] font-medium transition-opacity",
        enabled ? "cursor-pointer" : "opacity-45 cursor-not-allowed",
        className,
      )}
    >
      {children}
    </button>
  );
}

export interface GlassDialogProps {
  show?: boolean;
  open?: boolean;
  onDismissRequest: () => void;
  onDismissFinished?: () => void;
  enableWindowDim?: boolean;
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
  title,
  titleColor = "var(--miuix-on-surface)",
  summary,
  summaryColor = "var(--miuix-on-surface-secondary)",
  cornerRadius,
  maxWidth = DialogDefaults.MaxWidth,
  outsideMargin = DialogDefaults.outsideMargin,
  insideMargin = DialogDefaults.insideMargin,
  containerColor,
  dimColor = GlassDialogDefaults.ScrimColor,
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
  useEffect(() => {
    if (!isOpen) {
      onDismissFinished?.();
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onDismissRequest();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onDismissRequest, onDismissFinished]);

  if (!isOpen) return null;

  const baseDialogBg = resolvedDark ? "rgba(44, 44, 46, 0.68)" : "rgba(255, 255, 255, 0.72)";
  const resolvedDialogBg =
    containerColor ??
    (isDynamicColor
      ? `color-mix(in srgb, ${baseDialogBg} 55%, color-mix(in srgb, var(--miuix-surface-container-high) 72%, transparent))`
      : baseDialogBg);
  const resolvedDialogStroke = resolvedDark
    ? "inset 0 0 0 0.8px rgba(255, 255, 255, 0.08), inset 0.5px 0.5px 0.5px rgba(255, 255, 255, 0.2)"
    : "inset 0 0 0 0.8px rgba(255, 255, 255, 0.55), inset 0.5px 0.5px 0.5px rgba(255, 255, 255, 0.85)";

  const dialogNode = (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onDismissRequest}
      style={{
        backgroundColor: enableWindowDim ? dimColor : "transparent",
        padding: `${outsideMargin.height}px ${outsideMargin.width}px`,
      }}
      className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center"
    >
      <div
        data-miuix-glass-blur="true"
        data-miuix-glass-dialog="true"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth,
          borderRadius: cornerRadius ?? 32,
          padding: `${insideMargin.height}px ${insideMargin.width}px`,
          backgroundColor: resolvedDialogBg,
          boxShadow: resolvedDialogStroke,
          backdropFilter: "blur(32px) saturate(170%)",
          WebkitBackdropFilter: "blur(32px) saturate(170%)",
          ...style,
        }}
        className={cn("w-full", className)}
      >
        {title ? (
          <h2 className="text-center text-[19px] font-medium" style={{ color: titleColor }}>
            {title}
          </h2>
        ) : null}
        {summary ? (
          <p className="mt-2 text-center text-[16px] leading-[1.35]" style={{ color: summaryColor }}>
            {summary}
          </p>
        ) : null}
        {children ? <div className="mt-4">{children}</div> : null}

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
  );

  return typeof document !== "undefined" ? createPortal(dialogNode, document.body) : dialogNode;
}
