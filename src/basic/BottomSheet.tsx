import { useEffect, type CSSProperties, type ReactNode } from "react";
import { DismissStateContext } from "../utils/dismissState";
import { cn } from "../utils/cn";

export const BottomSheetDefaults = {
  cornerRadius: 28,
  maxWidth: 640,
  outsideMargin: { width: 0, height: 0 } as const,
  insideMargin: { width: 24, height: 0 } as const,
  backgroundColor: () => "var(--miuix-surface-container)",
  dragHandleColor: () => "var(--miuix-on-surface-variant-actions)",
};

export type SheetMotion = "Default" | "Glass";

export interface BottomSheetProps {
  show: boolean;
  onDismissRequest?: () => void;
  onDismissFinished?: () => void;
  title?: string;
  startAction?: ReactNode;
  endAction?: ReactNode;
  backgroundColor?: string;
  enableWindowDim?: boolean;
  cornerRadius?: number;
  sheetMaxWidth?: number;
  outsideMargin?: { width: number; height: number };
  insideMargin?: { width: number; height: number };
  defaultWindowInsetsPadding?: boolean;
  dragHandleColor?: string;
  allowDismiss?: boolean;
  enableNestedScroll?: boolean;
  renderInRootScaffold?: boolean;
  dimColor?: string;
  motion?: SheetMotion;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function BottomSheet({
  show,
  onDismissRequest,
  onDismissFinished,
  title,
  startAction,
  endAction,
  backgroundColor = BottomSheetDefaults.backgroundColor(),
  enableWindowDim = true,
  cornerRadius = BottomSheetDefaults.cornerRadius,
  sheetMaxWidth = BottomSheetDefaults.maxWidth,
  outsideMargin = BottomSheetDefaults.outsideMargin,
  insideMargin = BottomSheetDefaults.insideMargin,
  dragHandleColor = BottomSheetDefaults.dragHandleColor(),
  allowDismiss = true,
  dimColor = "var(--miuix-window-dimming)",
  children,
  className,
  style,
}: BottomSheetProps) {
  useEffect(() => {
    if (!show) {
      onDismissFinished?.();
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && allowDismiss) onDismissRequest?.();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [show, allowDismiss, onDismissRequest, onDismissFinished]);

  if (!show) return null;

  const hasHeader = title != null || startAction != null || endAction != null;

  return (
    <DismissStateContext.Provider value={onDismissRequest}>
      <div
        role="dialog"
      aria-modal="true"
      onClick={() => {
        if (allowDismiss) onDismissRequest?.();
      }}
      style={{
        backgroundColor: enableWindowDim ? dimColor : "transparent",
        padding: `${outsideMargin.height}px ${outsideMargin.width}px`,
      }}
      className="fixed inset-0 z-50 flex items-end justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor,
          maxWidth: sheetMaxWidth,
          borderTopLeftRadius: cornerRadius,
          borderTopRightRadius: cornerRadius,
          paddingLeft: insideMargin.width,
          paddingRight: insideMargin.width,
          ...style,
        }}
        className={cn("w-full pt-3 pb-7 shadow-2xl", className)}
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
        {children}
      </div>
    </div>
    </DismissStateContext.Provider>
  );
}

export const OverlayBottomSheet = BottomSheet;
export const WindowBottomSheet = BottomSheet;
