import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MiuixSpringPresets, useFolmeSpring } from "../anim/folmeSpring";
import { cn } from "../utils/cn";

const ARC_START_WIDTH = 0.69;
const ARC_START_RATIO = 0.2;
const ARC_EXIT_BLUR_PX = 30;
const ARC_VISIBLE_FRACTION = 0.1;
const ARC_FADE_IN_MS = 50;
const ARC_FADE_OUT_MS = 200;
const ARC_BLUR_OUT_MS = 200;

function useLinearTween(target: number, enterMs: number, exitMs: number): number {
  const [value, setValue] = useState(target);
  const valRef = useRef(target);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const duration = target > valRef.current ? enterMs : exitMs;
    if (duration <= 0) {
      valRef.current = target;
      setValue(target);
      return;
    }
    const startVal = valRef.current;
    if (startVal === target) return;
    let startTime: number | null = null;
    let rafId = 0;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const t = Math.min(1, (now - startTime) / duration);
      const next = startVal + (target - startVal) * t;
      valRef.current = next;
      setValue(next);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, enterMs, exitMs]);

  return value;
}

export const GlassPopupDefaults = {
  MinWidth: 200,
  MaxWidth: 288,
  MaxHeight: 416,
  SafeMargin: 12,
  ContentPaddingVertical: 8,
  CornerRadius: 24,
  ItemMinHeight: 44,
  ItemPaddingHorizontal: 20,
  ItemPaddingVertical: 10,
  ItemIconSize: 24,
  ItemIconGap: 8,
  ItemTickSize: 16,
  ItemArrowSize: 32,
  ItemPressInset: 7,
  ItemPressRadius: 15,
} as const;

export interface GlassPopupProps {
  open?: boolean;
  show?: boolean;
  onDismissRequest: () => void;
  align?: "start" | "end";
  cornerRadius?: number;
  className?: string;
  children: React.ReactNode;
}

export interface GlassPopupItemProps {
  text: string;
  onClick: () => void;
  icon?: React.ReactNode;
  summary?: string;
  enabled?: boolean;
  selected?: boolean;
  showArrow?: boolean;
  contentColor?: string;
  summaryColor?: string;
  selectedContentColor?: string;
  className?: string;
}

export function GlassPopupItem({
  text,
  onClick,
  icon,
  summary,
  enabled = true,
  selected = false,
  showArrow = false,
  contentColor = "var(--miuix-on-surface-container)",
  summaryColor = "var(--miuix-on-surface-container-variant)",
  selectedContentColor = "var(--miuix-primary)",
  className,
}: GlassPopupItemProps) {
  return (
    <button
      type="button"
      disabled={!enabled}
      onClick={() => enabled && onClick()}
      style={{
        minHeight: GlassPopupDefaults.ItemMinHeight,
        paddingLeft: GlassPopupDefaults.ItemPaddingHorizontal,
        paddingRight: GlassPopupDefaults.ItemPaddingHorizontal,
        paddingTop: GlassPopupDefaults.ItemPaddingVertical,
        paddingBottom: GlassPopupDefaults.ItemPaddingVertical,
        color: selected && enabled ? selectedContentColor : contentColor,
      }}
      className={cn(
        "flex w-full items-center justify-between gap-2 text-left transition-colors",
        enabled
          ? "hover:bg-black/[0.06] dark:hover:bg-white/[0.08] cursor-pointer"
          : "opacity-40 cursor-not-allowed",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {icon ? <span className="shrink-0">{icon}</span> : null}
        <div className="min-w-0 flex-1">
          <div className="truncate text-[16px] font-medium">{text}</div>
          {summary ? (
            <div className="truncate text-[13px]" style={{ color: summaryColor }}>
              {summary}
            </div>
          ) : null}
        </div>
      </div>
      {selected ? (
        <span style={{ color: selectedContentColor }} className="text-[14px] font-bold">
          ✓
        </span>
      ) : showArrow ? (
        <span style={{ color: summaryColor }} className="text-[14px]">
          ›
        </span>
      ) : null}
    </button>
  );
}

export function GlassPopup({
  open: openProp,
  show,
  onDismissRequest,
  align = "end",
  cornerRadius = GlassPopupDefaults.CornerRadius,
  className,
  children,
}: GlassPopupProps) {
  const open = show ?? openProp ?? false;
  const anchorRef = useRef<HTMLSpanElement>(null);
  const [anchorRect, setAnchorRect] = useState<{ top: number; left: number; right: number } | null>(null);

  useLayoutEffect(() => {
    if (!open) return;
    const parent = anchorRef.current?.parentElement;
    if (!parent) return;
    const update = () => {
      const r = parent.getBoundingClientRect();
      setAnchorRect({ top: r.top, left: r.left, right: r.right });
    };
    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onDismissRequest();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onDismissRequest]);

  if (!open) return <span ref={anchorRef} className="pointer-events-none absolute inset-0" />;

  const fixedStyle: React.CSSProperties = {
    borderRadius: cornerRadius,
    minWidth: GlassPopupDefaults.MinWidth,
    maxWidth: GlassPopupDefaults.MaxWidth,
    maxHeight: GlassPopupDefaults.MaxHeight,
    backdropFilter: "blur(28px) saturate(180%)",
    WebkitBackdropFilter: "blur(28px) saturate(180%)",
    ...(anchorRect
      ? {
          position: "fixed",
          top: Math.max(
            GlassPopupDefaults.SafeMargin,
            Math.min(anchorRect.top + 18, window.innerHeight - GlassPopupDefaults.MaxHeight - GlassPopupDefaults.SafeMargin),
          ),
          ...(align === "end"
            ? { right: Math.max(GlassPopupDefaults.SafeMargin, window.innerWidth - anchorRect.right + 16) }
            : { left: Math.max(GlassPopupDefaults.SafeMargin, anchorRect.left + 16) }),
        }
      : {}),
  };

  const portalContent = (
    <>
      <div onClick={onDismissRequest} className="fixed inset-0 z-[90]" />
      <div
        style={fixedStyle}
        className={cn(
          "miuix-glass z-[100] overflow-y-auto py-2",
          !anchorRect && (align === "end" ? "absolute top-[18px] right-4" : "absolute top-[18px] left-4"),
          className,
        )}
      >
        {children}
      </div>
    </>
  );

  return (
    <>
      <span ref={anchorRef} className="pointer-events-none absolute inset-0" />
      {typeof document !== "undefined" && anchorRect ? createPortal(portalContent, document.body) : portalContent}
    </>
  );
}

export function GlassTransformPopup({
  open: openProp,
  show,
  onDismissRequest,
  align = "end",
  cornerRadius = GlassPopupDefaults.CornerRadius,
  startCornerRadius = 4,
  className,
  children,
}: GlassPopupProps & { startCornerRadius?: number }) {
  const open = show ?? openProp ?? false;
  const [hasOpened, setHasOpened] = useState(open);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const [anchorRect, setAnchorRect] = useState<{ top: number; left: number; right: number } | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [endSize, setEndSize] = useState<{ width: number; height: number } | null>(null);

  const size = useFolmeSpring(
    open ? 1 : 0,
    open ? MiuixSpringPresets.ArcBoundsEnter : MiuixSpringPresets.ArcBoundsExit,
  );
  const position = useFolmeSpring(
    open ? 1 : 0,
    open ? MiuixSpringPresets.ArcPositionEnter : MiuixSpringPresets.ArcPositionExit,
  );
  const fade = useLinearTween(open ? 1 : 0, ARC_FADE_IN_MS, ARC_FADE_OUT_MS);
  const sharpness = useLinearTween(open ? 1 : 0, 0, ARC_BLUR_OUT_MS);

  useEffect(() => {
    if (open) setHasOpened(true);
  }, [open]);

  useEffect(() => {
    if (!open && hasOpened && size <= 0.005 && fade <= 0.005) {
      setHasOpened(false);
    }
  }, [open, hasOpened, size, fade]);

  useLayoutEffect(() => {
    if (!open && !hasOpened) return;
    const parent = anchorRef.current?.parentElement;
    if (!parent) return;
    const update = () => {
      const r = parent.getBoundingClientRect();
      setAnchorRect({ top: r.top, left: r.left, right: r.right });
    };
    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [open, hasOpened]);

  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (w > 0 && h > 0) {
        setEndSize((prev) => (prev && prev.width === w && prev.height === h ? prev : { width: w, height: h }));
      }
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [open, hasOpened, children, anchorRect]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onDismissRequest();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onDismissRequest]);

  if (!open && !hasOpened) {
    return <span ref={anchorRef} className="pointer-events-none absolute inset-0" />;
  }

  const clampedSize = Math.max(0, Math.min(1, size));
  const opacity = open && size <= ARC_VISIBLE_FRACTION ? 0 : Math.max(0, Math.min(1, fade));
  const blurPx = open ? 0 : (1 - Math.max(0, Math.min(1, sharpness))) * ARC_EXIT_BLUR_PX;
  const radius = Math.max(
    startCornerRadius,
    startCornerRadius + clampedSize * (cornerRadius - startCornerRadius),
  );
  const contentScale = Math.max(0, ARC_START_WIDTH + (1 - ARC_START_WIDTH) * size);

  const viewportH = typeof window !== "undefined" ? window.innerHeight : 900;
  const viewportW = typeof window !== "undefined" ? window.innerWidth : 400;
  const settledH = endSize?.height ?? 0;
  const rawTop = (anchorRect?.top ?? 0) + 18;
  const clampedTop = Math.max(
    GlassPopupDefaults.SafeMargin,
    Math.min(rawTop, viewportH - settledH - GlassPopupDefaults.SafeMargin),
  );
  const fixedPosStyle: React.CSSProperties = anchorRect
    ? {
        position: "fixed",
        top: clampedTop,
        ...(align === "end"
          ? { right: Math.max(GlassPopupDefaults.SafeMargin, viewportW - anchorRect.right + 16) }
          : { left: Math.max(GlassPopupDefaults.SafeMargin, anchorRect.left + 16) }),
      }
    : {};

  let panelStyle: React.CSSProperties;
  if (endSize) {
    const { width: endW, height: endH } = endSize;
    const startW = endW * ARC_START_WIDTH;
    const startH = startW * ARC_START_RATIO;
    const width = Math.max(0, startW + (endW - startW) * size);
    const endRatio = endW > 0 ? endH / endW : 1;
    const ratio = ARC_START_RATIO + (endRatio - ARC_START_RATIO) * size;
    const height = Math.max(0, ratio * width);
    const startCenterX = align === "end" ? endW - startW / 2 : startW / 2;
    const centerX = startCenterX + (endW / 2 - startCenterX) * position;
    const startCenterY = startH / 2;
    const centerY = startCenterY + (endH / 2 - startCenterY) * position;
    const offsetX = centerX - width / 2 - (align === "end" ? endW - width : 0);
    const offsetY = centerY - height / 2;
    panelStyle = {
      ...fixedPosStyle,
      width,
      height,
      transform: `translate3d(${offsetX}px, ${offsetY}px, 0)`,
      borderRadius: radius,
      opacity,
      filter: blurPx > 0.5 ? `blur(${blurPx}px)` : undefined,
      backdropFilter: "blur(28px) saturate(180%)",
      WebkitBackdropFilter: "blur(28px) saturate(180%)",
    };
  } else {
    panelStyle = {
      ...fixedPosStyle,
      borderRadius: radius,
      opacity: 0,
      minWidth: GlassPopupDefaults.MinWidth,
      maxWidth: GlassPopupDefaults.MaxWidth,
      maxHeight: GlassPopupDefaults.MaxHeight,
      backdropFilter: "blur(28px) saturate(180%)",
      WebkitBackdropFilter: "blur(28px) saturate(180%)",
    };
  }

  const portalContent = (
    <>
      <div
        onClick={onDismissRequest}
        className={cn("fixed inset-0 z-[90]", !open && "pointer-events-none")}
      />
      <div
        style={panelStyle}
        className={cn(
          "miuix-glass z-[100] overflow-hidden",
          !anchorRect && (align === "end" ? "absolute top-[18px] right-4" : "absolute top-[18px] left-4"),
          !open && "pointer-events-none",
          className,
        )}
      >
        <div
          ref={contentRef}
          style={{
            minWidth: GlassPopupDefaults.MinWidth,
            maxWidth: GlassPopupDefaults.MaxWidth,
            maxHeight: GlassPopupDefaults.MaxHeight,
            width: endSize ? endSize.width : undefined,
            transformOrigin: "0 0",
            transform: `scale(${contentScale})`,
          }}
          className="overflow-y-auto py-2"
        >
          {children}
        </div>
      </div>
    </>
  );

  return (
    <>
      <span ref={anchorRef} className="pointer-events-none absolute inset-0" />
      {typeof document !== "undefined" && anchorRect ? createPortal(portalContent, document.body) : portalContent}
    </>
  );
}

export interface GlassSecondaryPopupProps {
  open: boolean;
  title: string;
  onBack: () => void;
  onDismissRequest: () => void;
  align?: "start" | "end";
  className?: string;
  children: React.ReactNode;
}

export function GlassSecondaryPopup({
  open,
  title,
  onBack,
  onDismissRequest,
  align = "end",
  className,
  children,
}: GlassSecondaryPopupProps) {
  return (
    <GlassTransformPopup
      open={open}
      onDismissRequest={onDismissRequest}
      align={align}
      className={className}
    >
      <button
        type="button"
        onClick={onBack}
        className="flex w-full items-center gap-2 border-b border-[var(--miuix-divider-line)]/50 px-5 py-3 text-left text-[14px] font-semibold text-[var(--miuix-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] cursor-pointer"
      >
        <span>‹</span>
        <span>{title}</span>
      </button>
      {children}
    </GlassTransformPopup>
  );
}
