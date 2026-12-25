import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useFolmeSpring } from "../anim/folmeSpring";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";
import { GlassMotion } from "./GlassMotion";

function usePopupMaterialStyle(): React.CSSProperties {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const baseBg = resolvedDark ? "rgba(44, 44, 46, 0.72)" : "rgba(255, 255, 255, 0.78)";
  const backgroundColor = isDynamicColor
    ? `color-mix(in srgb, ${baseBg} 60%, color-mix(in srgb, var(--miuix-surface-container) 72%, transparent))`
    : baseBg;
  const stroke = resolvedDark
    ? "inset 0 0 0 0.8px rgba(255, 255, 255, 0.08), inset 0.5px 0.5px 0.5px rgba(255, 255, 255, 0.16)"
    : "inset 0 0 0 0.8px rgba(255, 255, 255, 0.55), inset 0.5px 0.5px 0.5px rgba(255, 255, 255, 0.85)";
  const shadow = resolvedDark
    ? "0 4px 28px rgba(0, 0, 0, 0.32)"
    : "0 4px 28px rgba(0, 0, 0, 0.08)";

  return {
    backgroundColor,
    backdropFilter: "blur(36px) saturate(180%)",
    WebkitBackdropFilter: "blur(36px) saturate(180%)",
    boxShadow: `${stroke}, ${shadow}`,
  };
}

function useDelayedLinearTween(
  target: number,
  enterMs: number,
  enterDelayMs: number,
  exitMs: number,
  exitDelayMs: number,
): number {
  const [value, setValue] = useState(target);
  const valRef = useRef(target);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const entering = target > valRef.current;
    const duration = entering ? enterMs : exitMs;
    const delay = entering ? enterDelayMs : exitDelayMs;
    const startVal = valRef.current;
    if (startVal === target) return;

    let startTime: number | null = null;
    let rafId = 0;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      if (elapsed < delay) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      const t = duration <= 0 ? 1 : Math.min(1, (elapsed - delay) / duration);
      const next = startVal + (target - startVal) * t;
      valRef.current = next;
      setValue(next);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, enterMs, enterDelayMs, exitMs, exitDelayMs]);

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

  const materialStyle = usePopupMaterialStyle();

  if (!open) return <span ref={anchorRef} className="pointer-events-none absolute inset-0" />;

  const fixedStyle: React.CSSProperties = {
    borderRadius: cornerRadius,
    minWidth: GlassPopupDefaults.MinWidth,
    maxWidth: GlassPopupDefaults.MaxWidth,
    maxHeight: GlassPopupDefaults.MaxHeight,
    ...materialStyle,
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
        data-miuix-glass-blur="true"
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
  startCornerRadius,
  anchorContent,
  stacked = false,
  onActiveChange,
  className,
  children,
}: GlassPopupProps & {
  startCornerRadius?: number;
  anchorContent?: React.ReactNode;
  stacked?: boolean;
  onActiveChange?: (active: boolean) => void;
}) {
  const open = show ?? openProp ?? false;
  const [hasOpened, setHasOpened] = useState(open);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const [anchorRect, setAnchorRect] = useState<{
    top: number;
    left: number;
    right: number;
    width: number;
    height: number;
  } | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [endSize, setEndSize] = useState<{ width: number; height: number } | null>(null);
  const materialStyle = usePopupMaterialStyle();
  const { resolvedDark } = useMiuixTheme();
  const stackedScale = useFolmeSpring(
    stacked ? 0.94 : 1,
    GlassMotion.secondaryPopup(stacked),
  );

  const boundsProgress = useFolmeSpring(
    open ? 1 : 0,
    GlassMotion.transformBounds(open),
  );
  const centerProgress = useFolmeSpring(
    open ? 1 : 0,
    GlassMotion.transformCenter(open),
  );
  const contentFade = useDelayedLinearTween(
    open ? 1 : 0,
    GlassMotion.TRANSFORM_MATERIAL_MS,
    GlassMotion.TRANSFORM_MATERIAL_DELAY_MS,
    GlassMotion.TRANSFORM_MATERIAL_MS,
    0,
  );
  const iconFade = useDelayedLinearTween(
    open ? 0 : 1,
    GlassMotion.TRANSFORM_MATERIAL_MS,
    GlassMotion.TRANSFORM_MATERIAL_DELAY_MS,
    GlassMotion.TRANSFORM_MATERIAL_MS,
    0,
  );

  useEffect(() => {
    if (open) setHasOpened(true);
  }, [open]);

  useEffect(() => {
    if (!open && hasOpened && boundsProgress <= 0.005 && centerProgress <= 0.005 && contentFade <= 0.005) {
      setHasOpened(false);
    }
  }, [open, hasOpened, boundsProgress, centerProgress, contentFade]);

  useLayoutEffect(() => {
    onActiveChange?.(open || hasOpened);
  }, [open, hasOpened, onActiveChange]);

  useLayoutEffect(() => {
    if (!open && !hasOpened) return;
    const parent = anchorRef.current?.parentElement;
    if (!parent) return;
    const update = () => {
      const r = parent.getBoundingClientRect();
      setAnchorRect({ top: r.top, left: r.left, right: r.right, width: r.width, height: r.height });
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

  const viewportH = typeof window !== "undefined" ? window.innerHeight : 900;
  const viewportW = typeof window !== "undefined" ? window.innerWidth : 400;
  const tBounds = Math.max(0, boundsProgress);
  const tCenter = centerProgress;
  const startW = anchorRect?.width ?? 44;
  const startH = anchorRect?.height ?? 44;
  const effectiveStartRadius = startCornerRadius ?? Math.min(startW, startH) / 2;
  const radius = Math.max(
    0,
    effectiveStartRadius + tBounds * (cornerRadius - effectiveStartRadius),
  );
  const contentOpacity = Math.max(0, Math.min(1, contentFade));
  const contentBlurPx = (1 - contentOpacity) * 16;
  const iconOpacity = Math.max(0, Math.min(1, iconFade));
  const iconBlurPx = (1 - iconOpacity) * 16;

  let panelStyle: React.CSSProperties;
  if (endSize && anchorRect) {
    const { width: endW, height: endH } = endSize;
    const settledLeft = Math.max(
      GlassPopupDefaults.SafeMargin,
      Math.min(
        align === "end" ? anchorRect.right - endW : anchorRect.left,
        viewportW - endW - GlassPopupDefaults.SafeMargin,
      ),
    );
    const settledTop = Math.max(
      GlassPopupDefaults.SafeMargin,
      Math.min(anchorRect.top, viewportH - endH - GlassPopupDefaults.SafeMargin),
    );

    const width = Math.max(1, startW + (endW - startW) * tBounds);
    const height = Math.max(1, startH + (endH - startH) * tBounds);

    const startCenterX = anchorRect.left + startW / 2;
    const endCenterX = settledLeft + endW / 2;
    const startCenterY = anchorRect.top + startH / 2;
    const endCenterY = settledTop + endH / 2;

    const centerX = startCenterX + (endCenterX - startCenterX) * tCenter;
    const centerY = startCenterY + (endCenterY - startCenterY) * tCenter;

    panelStyle = {
      position: "fixed",
      left: centerX - width / 2,
      top: centerY - height / 2,
      width,
      height,
      transform: stackedScale !== 1 ? `scale(${stackedScale})` : undefined,
      borderRadius: radius,
      ...materialStyle,
    };
  } else {
    panelStyle = {
      position: "fixed",
      left: anchorRect?.left ?? 0,
      top: anchorRect?.top ?? 0,
      borderRadius: radius,
      opacity: 0,
      minWidth: GlassPopupDefaults.MinWidth,
      maxWidth: GlassPopupDefaults.MaxWidth,
      maxHeight: GlassPopupDefaults.MaxHeight,
      ...materialStyle,
    };
  }

  const portalContent = (
    <>
      <div
        onClick={onDismissRequest}
        className={cn("fixed inset-0 z-[90]", !open && "pointer-events-none")}
      />
      <div
        data-miuix-glass-blur="true"
        style={panelStyle}
        className={cn(
          "miuix-glass z-[100] overflow-hidden",
          !anchorRect && (align === "end" ? "absolute top-0 right-0" : "absolute top-0 left-0"),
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
            opacity: contentOpacity,
            filter: contentBlurPx > 0.5 ? `blur(${contentBlurPx}px)` : undefined,
          }}
          className="overflow-y-auto py-2"
        >
          {children}
        </div>
        {stacked ? (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: resolvedDark ? "rgba(0, 0, 0, 0.4)" : "rgba(255, 255, 255, 0.4)",
              pointerEvents: "none",
            }}
          />
        ) : null}
        {anchorContent ? (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              ...(align === "end" ? { right: 0 } : { left: 0 }),
              width: startW,
              height: startH,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none",
              opacity: iconOpacity,
              filter: iconBlurPx > 0.5 ? `blur(${iconBlurPx}px)` : undefined,
            }}
          >
            {anchorContent}
          </div>
        ) : null}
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
  open?: boolean;
  show?: boolean;
  title?: string;
  onBack?: () => void;
  onDismissRequest: () => void;
  onDismissFinished?: () => void;
  anchorRect?: {
    top: number;
    left: number;
    right: number;
    width: number;
    height: number;
  } | null;
  minWidth?: number;
  cornerRadius?: number;
  align?: "start" | "end";
  className?: string;
  children: React.ReactNode;
}

export function GlassSecondaryPopup({
  open: openProp,
  show,
  title,
  onBack,
  onDismissRequest,
  onDismissFinished,
  anchorRect,
  minWidth = GlassPopupDefaults.MinWidth,
  cornerRadius = GlassPopupDefaults.CornerRadius,
  className,
  children,
}: GlassSecondaryPopupProps) {
  const open = show ?? openProp ?? false;
  const [hasOpened, setHasOpened] = useState(open);
  const contentRef = useRef<HTMLDivElement>(null);
  const [endSize, setEndSize] = useState<{ width: number; height: number } | null>(null);
  const materialStyle = usePopupMaterialStyle();

  const progress = useFolmeSpring(
    open ? 1 : 0,
    GlassMotion.secondaryPopup(open),
  );

  useEffect(() => {
    if (open) setHasOpened(true);
  }, [open]);

  useEffect(() => {
    if (!open && hasOpened && progress <= 0.005) {
      setHasOpened(false);
      onDismissFinished?.();
    }
  }, [open, hasOpened, progress, onDismissFinished]);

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
      if (e.key === "Escape") {
        e.stopPropagation();
        onDismissRequest();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [open, onDismissRequest]);

  if (!open && !hasOpened) return null;

  const viewportH = typeof window !== "undefined" ? window.innerHeight : 900;
  const viewportW = typeof window !== "undefined" ? window.innerWidth : 400;
  const t = Math.max(0, Math.min(1.08, progress));

  const startH = anchorRect?.height ?? 44;
  const endH = endSize?.height ?? startH;
  const panelW = Math.max(minWidth, endSize?.width ?? minWidth);
  const startTop = anchorRect?.top ?? 80;
  const settledTop = Math.max(
    GlassPopupDefaults.SafeMargin,
    Math.min(startTop - 8, viewportH - endH - GlassPopupDefaults.SafeMargin),
  );
  const settledLeft = Math.max(
    GlassPopupDefaults.SafeMargin,
    Math.min(anchorRect?.left ?? GlassPopupDefaults.SafeMargin, viewportW - panelW - GlassPopupDefaults.SafeMargin),
  );

  const height = Math.max(1, startH + (endH - startH) * t);
  const top = startTop + (settledTop - startTop) * t;

  const panelStyle: React.CSSProperties = {
    position: "fixed",
    left: settledLeft,
    top,
    width: panelW,
    height,
    borderRadius: cornerRadius,
    opacity: endSize ? Math.min(1, t * 4) : 0,
    ...materialStyle,
  };

  const content = (
    <>
      <div
        onClick={(e) => {
          e.stopPropagation();
          onDismissRequest();
        }}
        className={cn("fixed inset-0 z-[105]", !open && "pointer-events-none")}
      />
      <div
        data-miuix-glass-blur="true"
        style={panelStyle}
        className={cn("miuix-glass z-[110] overflow-hidden", !open && "pointer-events-none", className)}
      >
        <div
          ref={contentRef}
          style={{
            minWidth: minWidth,
            maxWidth: GlassPopupDefaults.MaxWidth,
            maxHeight: GlassPopupDefaults.MaxHeight,
            width: panelW,
          }}
          className="overflow-y-auto py-2"
        >
          {title ? (
            <button
              type="button"
              onClick={onBack}
              className="flex w-full items-center gap-2 border-b border-[var(--miuix-divider-line)]/50 px-5 py-3 text-left text-[14px] font-semibold text-[var(--miuix-primary)] hover:bg-black/[0.06] dark:hover:bg-white/[0.08] cursor-pointer"
            >
              <span>‹</span>
              <span>{title}</span>
            </button>
          ) : null}
          {children}
        </div>
      </div>
    </>
  );

  return typeof document !== "undefined" ? createPortal(content, document.body) : content;
}
