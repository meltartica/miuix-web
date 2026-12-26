import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useFolmeSpring } from "../anim/folmeSpring";
import { VerticalScrollBar } from "../basic/ScrollBar";
import {
  GlassShadowsCss,
  resolveGlassEdgeStroke,
  resolveGlassMaterialStyle,
  scaleGlassShadow,
  type GlassMaterialVariant,
} from "../material/GlassMaterials";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";
import { GlassMotion } from "./GlassMotion";

function usePopupMaterialStyle(
  material?: GlassMaterialVariant,
  strokeOverride?: string | null,
  alpha: number = 1,
): React.CSSProperties {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const mat = resolveGlassMaterialStyle(material, {
    resolvedDark,
    isDynamicColor,
    alpha,
    defaultPreset: "popupView",
    dynamicTintVar: "var(--miuix-surface-container)",
    dynamicTintAlpha: 0.72,
  });
  const stroke =
    strokeOverride === null
      ? undefined
      : (strokeOverride ?? resolveGlassEdgeStroke("small", resolvedDark, alpha));
  const shadow = scaleGlassShadow(GlassShadowsCss.Regular, alpha);
  const activeStroke = stroke && stroke !== "none" ? stroke : undefined;
  const combinedShadow = [activeStroke, shadow].filter(Boolean).join(", ");

  return {
    backgroundColor: mat.backgroundColor,
    backdropFilter: mat.backdropFilter,
    WebkitBackdropFilter: mat.backdropFilter,
    boxShadow: combinedShadow || "none",
  };
}

function placeGlassPopup(
  anchorRect: { top: number; left: number; right: number; bottom?: number; height?: number },
  panelW: number,
  panelH: number,
  align: "start" | "center" | "end",
  safeMargin: number,
): { left: number; top: number; flippedUp: boolean } {
  const vw = typeof window !== "undefined" ? window.innerWidth : 400;
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;
  const anchorBottom = anchorRect.bottom ?? anchorRect.top + (anchorRect.height ?? 0);

  const rawLeft =
    align === "end"
      ? anchorRect.right - panelW
      : align === "center"
        ? (anchorRect.left + anchorRect.right - panelW) * 0.5
        : anchorRect.left;
  const left = Math.max(safeMargin, Math.min(rawLeft, vw - safeMargin - panelW));

  const below = vh - safeMargin - anchorRect.top;
  const above = anchorBottom - safeMargin;
  const flippedUp = panelH > below && below < above;
  const rawTop = flippedUp ? anchorBottom - panelH : anchorRect.top;
  const top = Math.max(safeMargin, Math.min(rawTop, vh - safeMargin - panelH));

  return { left, top, flippedUp };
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
  onDismissFinished?: () => void;
  align?: "start" | "center" | "end";
  cornerRadius?: number;
  material?: GlassMaterialVariant;
  stroke?: string | null;
  alpha?: number;
  className?: string;
  children: React.ReactNode;
}

export function GlassPopup({
  open: openProp,
  show,
  onDismissRequest,
  onDismissFinished,
  align = "end",
  cornerRadius = GlassPopupDefaults.CornerRadius,
  material,
  stroke,
  alpha = 1,
  className,
  children,
}: GlassPopupProps) {
  const open = show ?? openProp ?? false;
  const [hasOpened, setHasOpened] = useState(open);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [anchorRect, setAnchorRect] = useState<{
    top: number;
    left: number;
    right: number;
    bottom: number;
  } | null>(null);
  const [endSize, setEndSize] = useState<{ width: number; height: number } | null>(null);

  const progress = useFolmeSpring(open ? 1 : 0, GlassMotion.popupMorph());
  const fade = useDelayedLinearTween(
    open ? 1 : 0,
    GlassMotion.popupMorphFadeMs(true),
    0,
    GlassMotion.popupMorphFadeMs(false),
    0,
  );
  const sharpness = useDelayedLinearTween(
    open ? 1 : 0,
    GlassMotion.popupMorphBlurMs,
    0,
    GlassMotion.popupMorphBlurMs,
    0,
  );

  useEffect(() => {
    if (open) setHasOpened(true);
  }, [open]);

  useEffect(() => {
    if (!open && hasOpened && progress <= GlassMotion.TRANSFORM_VISIBILITY_THRESHOLD && fade <= 0.005) {
      setHasOpened(false);
      onDismissFinished?.();
    }
  }, [open, hasOpened, progress, fade, onDismissFinished]);

  useLayoutEffect(() => {
    if (!open && !hasOpened) return;
    const parent = anchorRef.current?.parentElement;
    if (!parent) return;
    const update = () => {
      const r = parent.getBoundingClientRect();
      setAnchorRect({ top: r.top, left: r.left, right: r.right, bottom: r.bottom });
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

  const materialStyle = usePopupMaterialStyle(material, stroke, alpha);

  if (!open && !hasOpened) {
    return <span ref={anchorRef} className="pointer-events-none absolute inset-0" />;
  }

  const vw = typeof window !== "undefined" ? window.innerWidth : 400;
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;
  const maxW = Math.min(GlassPopupDefaults.MaxWidth, Math.max(0, vw - GlassPopupDefaults.SafeMargin * 2));
  const maxH = Math.min(GlassPopupDefaults.MaxHeight, Math.max(0, vh - GlassPopupDefaults.SafeMargin * 2));
  const t = Math.max(0, progress);
  const clampedFade = Math.max(0, Math.min(1, fade));
  const contentBlur = (1 - Math.max(0, Math.min(1, sharpness))) * GlassMotion.POPUP_MORPH_BLUR_PX;
  const currentRadius =
    GlassMotion.POPUP_START_CORNER_DP +
    (cornerRadius - GlassMotion.POPUP_START_CORNER_DP) * Math.min(1, t);

  let panelStyle: React.CSSProperties;
  if (anchorRect && endSize) {
    const placed = placeGlassPopup(
      anchorRect,
      endSize.width,
      endSize.height,
      align,
      GlassPopupDefaults.SafeMargin,
    );
    const startW = endSize.width * GlassMotion.POPUP_START_WIDTH;
    const endRatio = endSize.width > 0 ? endSize.height / endSize.width : 1;
    const w = Math.max(1, startW + (endSize.width - startW) * t);
    const ratio = GlassMotion.POPUP_START_RATIO + (endRatio - GlassMotion.POPUP_START_RATIO) * t;
    const h = Math.max(1, ratio * w);
    const left =
      align === "end"
        ? placed.left + (endSize.width - w)
        : align === "center"
          ? placed.left + (endSize.width - w) * 0.5
          : placed.left;
    const top = placed.flippedUp ? placed.top + (endSize.height - h) : placed.top;

    panelStyle = {
      position: "fixed",
      left,
      top,
      width: w,
      height: h,
      borderRadius: currentRadius,
      opacity: clampedFade < 0.999 ? clampedFade : undefined,
      ...materialStyle,
    };
  } else {
    panelStyle = {
      position: "fixed",
      left: anchorRect?.left ?? 0,
      top: anchorRect?.top ?? 0,
      borderRadius: cornerRadius,
      opacity: 0,
      minWidth: Math.min(GlassPopupDefaults.MinWidth, maxW),
      maxWidth: maxW,
      maxHeight: maxH,
      ...materialStyle,
    };
  }

  const contentScale = GlassMotion.POPUP_START_WIDTH + (1 - GlassMotion.POPUP_START_WIDTH) * t;

  const portalContent = (
    <>
      <div
        onClick={onDismissRequest}
        className={cn("fixed inset-0 z-[90]", !open && "pointer-events-none")}
      />
      <div
        data-miuix-glass-blur="true"
        data-miuix-glass-popup="true"
        style={panelStyle}
        className={cn(
          "z-[100] overflow-hidden",
          !open && "pointer-events-none",
          className,
        )}
      >
        <div
          ref={contentRef}
          style={{
            minWidth: Math.min(GlassPopupDefaults.MinWidth, maxW),
            maxWidth: maxW,
            maxHeight: maxH,
            width: endSize ? endSize.width : "max-content",
            transformOrigin: "0 0",
            transform: `scale(${contentScale.toFixed(4)})`,
            filter: contentBlur > 0.5 ? `blur(${contentBlur.toFixed(1)}px)` : undefined,
          }}
          className="overflow-y-auto no-scrollbar py-2"
        >
          {children}
        </div>
        <VerticalScrollBar
          scrollRef={contentRef}
          topInset={16}
          bottomInset={16}
          isFadeEnabled={false}
          interactive={false}
        />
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
  material,
  stroke,
  alpha = 1,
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
  const materialStyle = usePopupMaterialStyle(material, stroke, alpha);
  const { resolvedDark } = useMiuixTheme();
  const stackedProgress = useFolmeSpring(
    stacked ? 1 : 0,
    GlassMotion.secondaryPopup(stacked),
  );
  const stackedMaskAlpha = useFolmeSpring(
    stacked ? 1 : 0,
    GlassMotion.secondaryPopupMask(stacked),
  );
  const stackedScale = 1 - 0.05 * stackedProgress;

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
    if (
      !open &&
      hasOpened &&
      boundsProgress <= GlassMotion.TRANSFORM_VISIBILITY_THRESHOLD &&
      centerProgress <= GlassMotion.TRANSFORM_VISIBILITY_THRESHOLD &&
      contentFade <= 0.005
    ) {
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
  const maxW = Math.min(GlassPopupDefaults.MaxWidth, Math.max(0, viewportW - GlassPopupDefaults.SafeMargin * 2));
  const maxH = Math.min(GlassPopupDefaults.MaxHeight, Math.max(0, viewportH - GlassPopupDefaults.SafeMargin * 2));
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
  const contentBlurPx = (1 - contentOpacity) * GlassMotion.TRANSFORM_BLUR_PX;
  const iconOpacity = Math.max(0, Math.min(1, iconFade));
  const iconBlurPx = (1 - iconOpacity) * GlassMotion.TRANSFORM_BLUR_PX;

  let panelStyle: React.CSSProperties;
  let contentScale = 1;
  let anchorIconStyle: React.CSSProperties | null = null;
  if (endSize && anchorRect) {
    const { width: endW, height: endH } = endSize;
    const placed = placeGlassPopup(anchorRect, endW, endH, align, GlassPopupDefaults.SafeMargin);
    const settledLeft = placed.left;
    const settledTop = placed.top;

    const width = Math.max(1, startW + (endW - startW) * tBounds);
    const height = Math.max(1, startH + (endH - startH) * tBounds);
    contentScale = endW > 0 ? width / endW : 1;

    const startCenterX = anchorRect.left + startW / 2;
    const endCenterX = settledLeft + endW / 2;
    const startCenterY = anchorRect.top + startH / 2;
    const endCenterY = settledTop + endH / 2;

    const centerX = startCenterX + (endCenterX - startCenterX) * tCenter;
    const centerY = startCenterY + (endCenterY - startCenterY) * tCenter;

    const originX = startCenterX < endCenterX ? "0%" : "100%";
    const originY = startCenterY < endCenterY ? "0%" : "100%";

    panelStyle = {
      position: "fixed",
      left: centerX - width / 2,
      top: centerY - height / 2,
      width,
      height,
      transformOrigin: `${originX} ${originY}`,
      transform: stackedScale !== 1 ? `scale(${stackedScale.toFixed(4)})` : undefined,
      borderRadius: radius,
      ...materialStyle,
    };

    const iconScale = startW > 0 ? width / startW : 1;
    anchorIconStyle = {
      position: "fixed",
      left: centerX - startW / 2,
      top: centerY - startH / 2,
      width: startW,
      height: startH,
      transform: `scale(${iconScale.toFixed(4)})`,
      transformOrigin: "center",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      pointerEvents: "none",
      opacity: iconOpacity,
      filter: iconBlurPx > 0.5 ? `blur(${iconBlurPx.toFixed(1)}px)` : undefined,
    };
  } else {
    panelStyle = {
      position: "fixed",
      left: anchorRect?.left ?? 0,
      top: anchorRect?.top ?? 0,
      borderRadius: radius,
      opacity: 0,
      minWidth: Math.min(GlassPopupDefaults.MinWidth, maxW),
      maxWidth: maxW,
      maxHeight: maxH,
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
        data-miuix-glass-popup="true"
        style={panelStyle}
        className={cn(
          "z-[100] overflow-hidden",
          !anchorRect && (align === "end" ? "absolute top-0 right-0" : "absolute top-0 left-0"),
          !open && "pointer-events-none",
          className,
        )}
      >
        <div
          ref={contentRef}
          style={{
            minWidth: Math.min(GlassPopupDefaults.MinWidth, maxW),
            maxWidth: maxW,
            maxHeight: maxH,
            width: endSize ? endSize.width : "max-content",
            transformOrigin: "0 0",
            transform: contentScale !== 1 ? `scale(${contentScale.toFixed(4)})` : undefined,
            opacity: contentOpacity,
            filter: contentBlurPx > 0.5 ? `blur(${contentBlurPx.toFixed(1)}px)` : undefined,
          }}
          className="overflow-y-auto no-scrollbar py-2"
        >
          {children}
        </div>
        <VerticalScrollBar
          scrollRef={contentRef}
          topInset={16}
          bottomInset={16}
          isFadeEnabled={false}
          interactive={false}
        />
        {stackedMaskAlpha > 0.002 ? (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: resolvedDark ? "rgba(0, 0, 0, 0.4)" : "rgba(255, 255, 255, 0.4)",
              opacity: Math.max(0, Math.min(1, stackedMaskAlpha)),
              pointerEvents: "none",
            }}
          />
        ) : null}
      </div>
      {anchorContent && anchorIconStyle ? (
        <div aria-hidden="true" style={anchorIconStyle} className="z-[101]">
          {anchorContent}
        </div>
      ) : null}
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
  material?: GlassMaterialVariant;
  stroke?: string | null;
  alpha?: number;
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
  material,
  stroke,
  alpha = 1,
  className,
  children,
}: GlassSecondaryPopupProps) {
  const open = show ?? openProp ?? false;
  const [hasOpened, setHasOpened] = useState(open);
  const contentRef = useRef<HTMLDivElement>(null);
  const [endSize, setEndSize] = useState<{ width: number; height: number } | null>(null);
  const materialStyle = usePopupMaterialStyle(material, stroke, alpha);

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
  const maxW = Math.min(GlassPopupDefaults.MaxWidth, Math.max(0, viewportW - GlassPopupDefaults.SafeMargin * 2));
  const maxH = Math.min(GlassPopupDefaults.MaxHeight, Math.max(0, viewportH - GlassPopupDefaults.SafeMargin * 2));
  const t = Math.max(0, Math.min(1, progress));

  const startTop = (anchorRect?.top ?? 80) - GlassPopupDefaults.ContentPaddingVertical;
  const startH = (anchorRect?.height ?? 44) + GlassPopupDefaults.ContentPaddingVertical * 2;
  const startBottom = startTop + startH;
  const startLeft = anchorRect?.left ?? GlassPopupDefaults.SafeMargin;
  const startRight = anchorRect?.right ?? startLeft + minWidth;

  const endH = endSize?.height ?? startH;
  const panelW = Math.min(maxW, Math.max(minWidth, endSize?.width ?? minWidth));
  const endTop = Math.max(
    GlassPopupDefaults.SafeMargin,
    Math.min(anchorRect?.top ?? 80, viewportH - endH - GlassPopupDefaults.SafeMargin),
  );
  const endBottom = endTop + endH;
  const endLeft = Math.max(
    GlassPopupDefaults.SafeMargin,
    Math.min(startLeft, viewportW - panelW - GlassPopupDefaults.SafeMargin),
  );
  const endRight = endLeft + panelW;

  const left = startLeft + (endLeft - startLeft) * t;
  const right = startRight + (endRight - startRight) * t;
  const top = startTop + (endTop - startTop) * t;
  const bottom = startBottom + (endBottom - startBottom) * t;

  const panelStyle: React.CSSProperties = {
    position: "fixed",
    left,
    top,
    width: Math.max(1, right - left),
    height: Math.max(1, bottom - top),
    borderRadius: cornerRadius,
    opacity: endSize ? undefined : 0,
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
        data-miuix-glass-popup="true"
        style={panelStyle}
        className={cn("z-[110] overflow-hidden", !open && "pointer-events-none", className)}
      >
        <div
          ref={contentRef}
          style={{
            minWidth: Math.min(minWidth, maxW),
            maxWidth: maxW,
            maxHeight: maxH,
            width: panelW,
          }}
          className="overflow-y-auto no-scrollbar py-2"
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
        <VerticalScrollBar
          scrollRef={contentRef}
          topInset={16}
          bottomInset={16}
          isFadeEnabled={false}
          interactive={false}
        />
      </div>
    </>
  );

  return typeof document !== "undefined" ? createPortal(content, document.body) : content;
}

/**
 * Arc-animated dropdown popup surface used by `GlassDropdownPopup` and `GlassDropdownPreference`
 * (mirrors `arcBounds` / `arcPosition` / `arcFade` / `arcBlur` in `GlassDropdownPopup.kt`).
 */
export function GlassArcPopup({
  open: openProp,
  show,
  onDismissRequest,
  onDismissFinished,
  valueAnchorRef,
  align = "end",
  cornerRadius = GlassPopupDefaults.CornerRadius,
  material,
  stroke,
  alpha = 1,
  className,
  children,
}: GlassPopupProps & {
  valueAnchorRef?: React.RefObject<HTMLElement | null>;
}) {
  const open = show ?? openProp ?? false;
  const [hasOpened, setHasOpened] = useState(open);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const [anchorRect, setAnchorRect] = useState<{
    top: number;
    left: number;
    right: number;
    bottom: number;
  } | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [endSize, setEndSize] = useState<{ width: number; height: number } | null>(null);
  const materialStyle = usePopupMaterialStyle(material, stroke, alpha);

  const size = useFolmeSpring(open ? 1 : 0, GlassMotion.arcBounds(open));
  const position = useFolmeSpring(open ? 1 : 0, GlassMotion.arcPosition(open));
  const fade = useDelayedLinearTween(open ? 1 : 0, 50, 0, 200, 0);
  const sharpness = useDelayedLinearTween(open ? 1 : 0, 0, 0, 200, 0);

  useEffect(() => {
    if (open) setHasOpened(true);
  }, [open]);

  useEffect(() => {
    if (!open && hasOpened && size <= 0.005 && fade <= 0.005) {
      setHasOpened(false);
      onDismissFinished?.();
    }
  }, [open, hasOpened, size, fade, onDismissFinished]);

  useLayoutEffect(() => {
    if (!open && !hasOpened) return;
    const target = valueAnchorRef?.current ?? anchorRef.current?.parentElement;
    if (!target) return;
    const update = () => {
      const r = target.getBoundingClientRect();
      setAnchorRect({ top: r.top, left: r.left, right: r.right, bottom: r.bottom });
    };
    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [open, hasOpened, valueAnchorRef]);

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

  const opacity = open && size <= GlassMotion.ARC_VISIBLE_FRACTION ? 0 : Math.max(0, Math.min(1, fade));
  const blurPx = open ? 0 : (1 - Math.max(0, Math.min(1, sharpness))) * GlassMotion.ARC_EXIT_BLUR_PX;
  const contentScale = Math.max(0, GlassMotion.ARC_START_WIDTH + (1 - GlassMotion.ARC_START_WIDTH) * size);
  const currentRadius =
    GlassMotion.POPUP_START_CORNER_DP +
    (cornerRadius - GlassMotion.POPUP_START_CORNER_DP) * Math.max(0, Math.min(1, size));

  const viewportH = typeof window !== "undefined" ? window.innerHeight : 900;
  const viewportW = typeof window !== "undefined" ? window.innerWidth : 400;
  const maxW = Math.min(GlassPopupDefaults.MaxWidth, Math.max(0, viewportW - GlassPopupDefaults.SafeMargin * 2));
  const maxH = Math.min(GlassPopupDefaults.MaxHeight, Math.max(0, viewportH - GlassPopupDefaults.SafeMargin * 2));

  let panelStyle: React.CSSProperties;
  if (endSize && anchorRect) {
    const { width: endW, height: endH } = endSize;
    const effectiveAlign =
      valueAnchorRef?.current != null
        ? (anchorRect.left + anchorRect.right) * 0.5 <= viewportW * 0.5
          ? "start"
          : "end"
        : align;
    const placed = placeGlassPopup(
      valueAnchorRef?.current != null
        ? anchorRect
        : {
            top: anchorRect.top + 18,
            bottom: anchorRect.bottom - 18,
            left: anchorRect.left + 16,
            right: anchorRect.right - 16,
          },
      endW,
      endH,
      effectiveAlign,
      GlassPopupDefaults.SafeMargin,
    );
    const startW = endW * GlassMotion.ARC_START_WIDTH;
    const startH = startW * GlassMotion.ARC_START_RATIO;
    const width = Math.max(0, startW + (endW - startW) * size);
    const endRatio = endW > 0 ? endH / endW : 1;
    const ratio = GlassMotion.ARC_START_RATIO + (endRatio - GlassMotion.ARC_START_RATIO) * size;
    const height = Math.max(0, ratio * width);
    const startCenterX = effectiveAlign === "end" ? endW - startW / 2 : startW / 2;
    const centerX = startCenterX + (endW / 2 - startCenterX) * position;
    const startCenterY = placed.flippedUp ? endH - startH / 2 : startH / 2;
    const centerY = startCenterY + (endH / 2 - startCenterY) * position;
    panelStyle = {
      position: "fixed",
      left: placed.left + centerX - width / 2,
      top: placed.top + centerY - height / 2,
      width,
      height,
      borderRadius: currentRadius,
      opacity,
      filter: blurPx > 0.5 ? `blur(${blurPx.toFixed(1)}px)` : undefined,
      ...materialStyle,
    };
  } else {
    panelStyle = {
      position: "fixed",
      left: anchorRect?.left ?? 0,
      top: anchorRect?.top ?? 0,
      borderRadius: cornerRadius,
      opacity: 0,
      minWidth: Math.min(GlassPopupDefaults.MinWidth, maxW),
      maxWidth: maxW,
      maxHeight: maxH,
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
        data-miuix-glass-popup="true"
        style={panelStyle}
        className={cn(
          "z-[100] overflow-hidden",
          !open && "pointer-events-none",
          className,
        )}
      >
        <div
          ref={contentRef}
          style={{
            minWidth: Math.min(GlassPopupDefaults.MinWidth, maxW),
            maxWidth: maxW,
            maxHeight: maxH,
            width: endSize ? endSize.width : "max-content",
            transformOrigin: "0 0",
            transform: `scale(${contentScale})`,
          }}
          className="overflow-y-auto no-scrollbar py-2"
        >
          {children}
        </div>
        <VerticalScrollBar
          scrollRef={contentRef}
          topInset={16}
          bottomInset={16}
          isFadeEnabled={false}
          interactive={false}
        />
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
