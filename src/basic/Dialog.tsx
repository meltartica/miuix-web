import { useEffect, type CSSProperties, type ReactNode } from "react";
import { DismissStateContext } from "../utils/dismissState";
import { cn } from "../utils/cn";

export const DialogDefaults = {
  MaxWidth: 420,
  CornerRadius: 32,
  outsideMargin: { width: 12, height: 12 } as const,
  insideMargin: { width: 24, height: 24 } as const,
  titleColor: () => "var(--miuix-on-surface)",
  summaryColor: () => "var(--miuix-on-surface-variant-summary)",
  backgroundColor: () => "var(--miuix-surface-container)",
};

export type DialogMotion = "Default" | "Glass";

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
  cornerRadius,
  dimColor = "var(--miuix-window-dimming)",
  children,
  confirmText,
  dismissText,
  onConfirm,
  confirmVariant = "primary",
  className,
  style,
}: DialogProps) {
  useEffect(() => {
    if (!show) {
      onDismissFinished?.();
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onDismissRequest?.();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [show, onDismissRequest, onDismissFinished]);

  if (!show) return null;

  return (
    <DismissStateContext.Provider value={onDismissRequest}>
      <div
        role="dialog"
      aria-modal="true"
      onClick={onDismissRequest}
      style={{
        backgroundColor: enableWindowDim ? dimColor : "transparent",
        padding: `${outsideMargin.height}px ${outsideMargin.width}px`,
      }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor,
          maxWidth,
          borderRadius: cornerRadius ?? 26,
          padding: `${insideMargin.height}px ${insideMargin.width}px`,
          ...style,
        }}
        className={cn("w-full shadow-2xl", className)}
      >
        {title ? (
          <h2
            className="text-center text-[19px] font-semibold"
            style={{ color: titleColor }}
          >
            {title}
          </h2>
        ) : null}
        {summary ? (
          <p
            className="mt-2 text-center text-[14.5px] leading-relaxed"
            style={{ color: summaryColor }}
          >
            {summary}
          </p>
        ) : null}
        {children ? <div className="mt-4">{children}</div> : null}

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
    </DismissStateContext.Provider>
  );
}

export const OverlayDialog = Dialog;
export const WindowDialog = Dialog;
