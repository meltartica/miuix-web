import React, { useEffect, type CSSProperties, type ReactNode } from "react";
import { BottomSheetDefaults } from "../basic/BottomSheet";
import { cn } from "../utils/cn";

export const GlassBottomSheetDefaults = {
  ScrimColor: "rgba(0, 0, 0, 0.2)",
  InsideMargin: { width: 12, height: 0 } as const,
  ProgressiveBlurRadius: 32,
  ProgressiveBlurOverhang: 24,
  ButtonSize: 44,
  containerColor: () => "var(--miuix-surface-container)",
};

export interface GlassBottomSheetProps {
  show: boolean;
  onDismissRequest: () => void;
  onDismissFinished?: () => void;
  enableWindowDim?: boolean;
  allowDismiss?: boolean;
  progressiveBlur?: boolean;
  title?: string;
  startAction?: ReactNode;
  endAction?: ReactNode;
  headerBottomContent?: ReactNode;
  cornerRadius?: number;
  sheetMaxWidth?: number;
  outsideMargin?: { width: number; height: number };
  insideMargin?: { width: number; height: number };
  dragHandleColor?: string;
  containerColor?: string;
  dimColor?: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function GlassBottomSheet({
  show,
  onDismissRequest,
  onDismissFinished,
  enableWindowDim = true,
  allowDismiss = true,
  title,
  startAction,
  endAction,
  headerBottomContent,
  cornerRadius = BottomSheetDefaults.cornerRadius,
  sheetMaxWidth = BottomSheetDefaults.maxWidth,
  outsideMargin = BottomSheetDefaults.outsideMargin,
  insideMargin = GlassBottomSheetDefaults.InsideMargin,
  dragHandleColor = BottomSheetDefaults.dragHandleColor(),
  containerColor,
  dimColor = GlassBottomSheetDefaults.ScrimColor,
  children,
  className,
  style,
}: GlassBottomSheetProps) {
  useEffect(() => {
    if (!show) {
      onDismissFinished?.();
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && allowDismiss) onDismissRequest();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [show, allowDismiss, onDismissRequest, onDismissFinished]);

  if (!show) return null;

  const hasHeader = title != null || startAction != null || endAction != null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={() => {
        if (allowDismiss) onDismissRequest();
      }}
      style={{
        backgroundColor: enableWindowDim ? dimColor : "transparent",
        paddingLeft: outsideMargin.width,
        paddingRight: outsideMargin.width,
      }}
      className="fixed inset-0 z-50 flex items-end justify-center backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: sheetMaxWidth,
          borderTopLeftRadius: cornerRadius,
          borderTopRightRadius: cornerRadius,
          paddingLeft: insideMargin.width,
          paddingRight: insideMargin.width,
          ...(containerColor ? { backgroundColor: containerColor } : undefined),
          ...style,
        }}
        className={cn("miuix-glass w-full pt-3 pb-7 shadow-2xl", className)}
      >
        <div
          className="mx-auto mb-3 h-1 w-10 rounded-full"
          style={{ backgroundColor: dragHandleColor }}
        />
        {hasHeader && (
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="shrink-0">{startAction}</div>
            {title != null ? (
              <h2 className="flex-1 text-center text-[18px] font-semibold text-[var(--miuix-on-surface)]">
                {title}
              </h2>
            ) : (
              <div className="flex-1" />
            )}
            <div className="shrink-0">{endAction}</div>
          </div>
        )}
        {headerBottomContent}
        {children}
      </div>
    </div>
  );
}
