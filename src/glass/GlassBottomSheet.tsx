import React, { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { MiuixSpringPresets, useFolmeSpring } from "../anim/folmeSpring";
import { BottomSheetDefaults } from "../basic/BottomSheet";
import { useMiuixTheme } from "../theme/MiuixTheme";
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
  dragHandleColor,
  containerColor,
  dimColor = GlassBottomSheetDefaults.ScrimColor,
  children,
  className,
  style,
}: GlassBottomSheetProps) {
  const { resolvedDark } = useMiuixTheme();
  const [mounted, setMounted] = useState(show);
  const [slideTarget, setSlideTarget] = useState(show ? 1 : 0);
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStartYRef = useRef<number | null>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [sheetHeight, setSheetHeight] = useState(320);

  useEffect(() => {
    if (show) {
      setMounted(true);
      setDragY(0);
      setDragging(false);
      // Start at 0 on mount so SheetSlide spring animates 0 -> 1
      const id = requestAnimationFrame(() => setSlideTarget(1));
      return () => cancelAnimationFrame(id);
    } else if (mounted) {
      setSlideTarget(0);
    }
  }, [show, mounted]);

  const slideProgress = useFolmeSpring(slideTarget, MiuixSpringPresets.SheetSlide);
  const settledDragY = useFolmeSpring(dragging ? dragY : 0, MiuixSpringPresets.GlassSheetSettle);

  useLayoutEffect(() => {
    if (!mounted || !sheetRef.current) return;
    const h = sheetRef.current.getBoundingClientRect().height;
    if (h > 0) setSheetHeight(h);
  }, [mounted, children, title]);

  useEffect(() => {
    if (!show && mounted && slideProgress <= 0.002) {
      setMounted(false);
      setDragY(0);
      onDismissFinished?.();
    }
  }, [show, mounted, slideProgress, onDismissFinished]);

  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && allowDismiss) onDismissRequest();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [show, allowDismiss, onDismissRequest]);

  if (!mounted) return null;

  const hasHeader = title != null || startAction != null || endAction != null;
  const resolvedBg =
    containerColor ??
    (resolvedDark
      ? "color-mix(in srgb, var(--miuix-surface-container) 42%, transparent)"
      : "rgba(255, 255, 255, 0.72)");
  const resolvedStroke = resolvedDark
    ? "inset 0 0 0 0.8px rgba(255, 255, 255, 0.08), inset 0 0.5px 0 rgba(255, 255, 255, 0.16)"
    : "inset 0 0 0 0.8px rgba(255, 255, 255, 0.55), inset 0 0.5px 0 rgba(255, 255, 255, 0.85)";
  const resolvedHandleColor =
    dragHandleColor ??
    `color-mix(in srgb, var(--miuix-on-surface-variant-summary) ${dragging ? "35%" : "20%"}, transparent)`;

  // SheetMotion.Glass: slides over its own height; drag offset adds on top
  const currentDrag = dragging ? dragY : settledDragY;
  const slideOffsetPx = Math.max(0, sheetHeight * (1 - slideProgress) + currentDrag);
  const dragDimFactor = 1 - Math.min(1, Math.max(0, currentDrag / Math.max(1, sheetHeight)));
  const dimProgress = show ? dragDimFactor : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={() => {
        if (allowDismiss) onDismissRequest();
      }}
      style={{
        backgroundColor: enableWindowDim ? dimColor : "transparent",
        opacity: enableWindowDim ? dimProgress : 1,
        transition: dragging
          ? "none"
          : show
            ? "opacity 300ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "opacity 250ms cubic-bezier(0.55, 0, 1, 0.45)",
        paddingLeft: outsideMargin.width,
        paddingRight: outsideMargin.width,
      }}
      className="fixed inset-0 z-50 flex items-end justify-center"
    >
      <div
        ref={sheetRef}
        onClick={(e) => e.stopPropagation()}
        data-miuix-glass-blur="true"
        style={{
          maxWidth: sheetMaxWidth,
          borderTopLeftRadius: cornerRadius,
          borderTopRightRadius: cornerRadius,
          backgroundColor: resolvedBg,
          backdropFilter: "blur(24px) saturate(160%)",
          WebkitBackdropFilter: "blur(24px) saturate(160%)",
          boxShadow: resolvedStroke,
          transform: `translate3d(0, ${slideOffsetPx.toFixed(2)}px, 0)`,
          ...style,
        }}
        className={cn("miuix-glass w-full overflow-hidden", className)}
      >
        <div
          style={{
            paddingLeft: insideMargin.width,
            paddingRight: insideMargin.width,
          }}
        >
          <div
            onPointerDown={(e) => {
              dragStartYRef.current = e.clientY;
              setDragging(true);
              e.currentTarget.setPointerCapture?.(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (dragStartYRef.current === null) return;
              const delta = e.clientY - dragStartYRef.current;
              if (delta < 0) {
                setDragY(delta * 0.1);
              } else if (!allowDismiss) {
                setDragY(delta * 0.1);
              } else {
                setDragY(delta);
              }
            }}
            onPointerUp={(e) => {
              if (dragStartYRef.current === null) return;
              e.currentTarget.releasePointerCapture?.(e.pointerId);
              const finalDelta = dragY;
              dragStartYRef.current = null;
              setDragging(false);
              if (allowDismiss && finalDelta > Math.min(120, sheetHeight * 0.3)) {
                onDismissRequest();
              } else {
                setDragY(0);
              }
            }}
            onPointerCancel={() => {
              dragStartYRef.current = null;
              setDragging(false);
              setDragY(0);
            }}
            className="flex h-6 w-full cursor-grab touch-none items-center justify-center active:cursor-grabbing"
          >
            <div
              className="h-1 rounded-[2px] transition-all duration-150"
              style={{
                width: dragging ? 52 : 45,
                transform: dragging ? "scaleY(1.15)" : undefined,
                backgroundColor: resolvedHandleColor,
              }}
            />
          </div>
          {hasHeader && (
            <div className="flex items-center justify-between gap-2 pt-[6px] pb-3">
              <div className="shrink-0">{startAction}</div>
              {title != null ? (
                <h2 className="flex-1 text-center text-[17px] font-medium text-[var(--miuix-on-surface)]">
                  {title}
                </h2>
              ) : (
                <div className="flex-1" />
              )}
              <div className="shrink-0">{endAction}</div>
            </div>
          )}
          {headerBottomContent}
        </div>
        <div
          style={{
            paddingLeft: insideMargin.width,
            paddingRight: insideMargin.width,
            paddingBottom: insideMargin.height,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
