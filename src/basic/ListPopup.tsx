import { haptic } from "../utils/haptics";
// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// Unified portal ListPopup with viewport flip/clamp, group dividers, squircle clip,
// and 2-panel stacked cascading morph (mirrors `ListPopup.kt`, `CascadingListPopupLayout.kt`).

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useFolmeSpring } from "../anim/folmeSpring";
import { HorizontalDivider } from "./Divider";
import { VerticalScrollBar } from "./ScrollBar";
import {
  DropdownArrowEndAction,
  DropdownDefaults,
  DropdownImpl,
  type DropdownColors,
  type DropdownEntry,
  type DropdownItem,
} from "./Dropdown";
import { Next } from "../icons/symbols/Next";
import { SymbolWeights } from "../icons/symbolDecoder";
import { SymbolIcon } from "../icons/SymbolIcon";
import { useSquircleClip } from "../squircle/useSquircle";
import { cn } from "../utils/cn";
import { DismissStateContext } from "../utils/dismissState";

export {
  DropdownArrowEndAction,
  DropdownDefaults,
  DropdownImpl,
  type DropdownColors,
  type DropdownEntry,
  type DropdownItem,
};

export type PopupPositionProviderAlign =
  | "Start"
  | "End"
  | "TopStart"
  | "TopEnd"
  | "BottomStart"
  | "BottomEnd";

export const PopupPositionProvider = {
  Align: {
    Start: "Start" as const,
    End: "End" as const,
    TopStart: "TopStart" as const,
    TopEnd: "TopEnd" as const,
    BottomStart: "BottomStart" as const,
    BottomEnd: "BottomEnd" as const,
  },
};

export const ListPopupDefaults = {
  MinWidth: 200,
  MaxWidth: 288,
  MinPopupHeight: 50,
  CornerRadius: 16,
} as const;

export interface ListPopupItem {
  label: string;
  summary?: string;
  icon?: ReactNode;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children?: ListPopupItem[];
}

export function ListPopupColumn({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("flex flex-col", className)}>{children}</div>;
}

export interface ListPopupProps {
  open?: boolean;
  show?: boolean;
  onDismissRequest?: () => void;
  onDismissFinished?: () => void;
  items?: ListPopupItem[];
  entries?: DropdownEntry[];
  align?: "start" | "end";
  alignment?: PopupPositionProviderAlign;
  enableWindowDim?: boolean;
  maxHeight?: number;
  minWidth?: number;
  renderInRootScaffold?: boolean;
  dropdownColors?: DropdownColors;
  collapseOnSelection?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

const POPUP_SPRING = { damping: 0.82, stiffness: 362.5 } as const;

export function ListPopup({
  open: openProp,
  show: showProp,
  onDismissRequest,
  onDismissFinished,
  items,
  entries,
  align,
  alignment,
  enableWindowDim = true,
  maxHeight,
  minWidth = ListPopupDefaults.MinWidth,
  dropdownColors,
  collapseOnSelection = true,
  className,
  style,
  children,
}: ListPopupProps) {
  const isOpen = showProp ?? openProp ?? false;
  const resolvedAlign: "start" | "end" =
    align ??
    (alignment === "End" || alignment === "TopEnd" || alignment === "BottomEnd"
      ? "end"
      : "start");

  const anchorRef = useRef<HTMLSpanElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const secondaryRef = useRef<HTMLDivElement>(null);
  const popupSquircle = useSquircleClip<HTMLDivElement>({
    cornerRadius: ListPopupDefaults.CornerRadius,
    externalRef: popupRef,
  });
  const secondarySquircle = useSquircleClip<HTMLDivElement>({
    cornerRadius: ListPopupDefaults.CornerRadius,
    externalRef: secondaryRef,
  });

  const [submenu, setSubmenu] = useState<{ title: string; items: ListPopupItem[] } | null>(null);
  const [mounted, setMounted] = useState(false);
  const [coords, setCoords] = useState<{
    left: number;
    top: number;
    maxH: number;
    originX: number;
    originY: number;
  }>({ left: 0, top: 0, maxH: maxHeight ?? 480, originX: 0, originY: 0 });

  const onDismissFinishedRef = useRef(onDismissFinished);
  onDismissFinishedRef.current = onDismissFinished;

  const fraction = useFolmeSpring(isOpen && mounted ? 1 : 0, POPUP_SPRING);
  const [lastSubmenu, setLastSubmenu] = useState<typeof submenu>(null);
  useLayoutEffect(() => { if (submenu) setLastSubmenu(submenu); }, [submenu]);
  const submenuFraction = useFolmeSpring(submenu ? 1 : 0, { damping: submenu ? 0.99 : 0.95, response: submenu ? 0.45 : 0.2 });

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
    } else {
      setSubmenu(null);
      const t = setTimeout(() => {
        setMounted(false);
        onDismissFinishedRef.current?.();
      }, 160);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // Measure anchor wrapper and clamp/flip inside viewport.
  useLayoutEffect(() => {
    if (!isOpen || typeof window === "undefined") return;
    const anchor = anchorRef.current?.parentElement;
    const popup = popupRef.current;
    if (!anchor || !popup) return;
    const place = () => {
      const rect = anchor.getBoundingClientRect();
      const zoom = parseFloat(getComputedStyle(document.body).zoom) || 1;
      const vw = window.innerWidth / zoom, vh = window.innerHeight / zoom;
      const end = (resolvedAlign === "end") !== (getComputedStyle(anchor).direction === "rtl");
      const width = popup.offsetWidth;
      const inset = rect.width / zoom > width ? 16 : 0;
      const x = end ? rect.right / zoom - width - inset : rect.left / zoom + inset;
      const left = Math.max(12, Math.min(vw - width - 12, x));
      const rows = Array.from(popup.children).slice(0, 8);
      const intrinsic = rows.reduce((h, row) => h + (row as HTMLElement).offsetHeight, 0);
      const maxH = Math.min(maxHeight ?? Infinity, vh - 16, intrinsic || popup.scrollHeight);
      const height = Math.min(maxH, popup.scrollHeight);
      const below = rect.bottom / zoom + 8;
      const above = rect.top / zoom - height - 8;
      const up = alignment?.startsWith("Bottom") ||
        (!alignment?.startsWith("Top") && below + height > vh - 8);
      const y = !up ? below : above >= 8 ? above : (rect.top + rect.bottom) / (2 * zoom) - height / 2;
      const top = Math.max(8, Math.min(vh - height - 8, y));
      const a = rect.left / zoom, b = rect.right / zoom;
      const originX = a > left && b < left + width
        ? ((a + b) / 2 - left) / width
        : Number(Math.abs(left + width - b) < Math.abs(left - a));
      const originY = height ? Math.max(0, Math.min(1, ((rect.top + rect.bottom) / (2 * zoom) - top) / height)) : 0;
      setCoords({ left, top, maxH, originX, originY });
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(anchor);
    observer.observe(popup);
    window.addEventListener("resize", place);
    return () => { observer.disconnect(); window.removeEventListener("resize", place); };
  }, [isOpen, alignment, resolvedAlign, minWidth, maxHeight]);

  // Escape collapses submenu first (depth-2 cascading), then dismisses root popup.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      e.stopPropagation();
      if (submenu) {
        setSubmenu(null);
      } else {
        onDismissRequest?.();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [isOpen, submenu, onDismissRequest]);

  const groupedItems = useMemo<{ enabled: boolean; items: ListPopupItem[] }[]>(() => {
    if (entries) {
      const convert = (d: DropdownItem, groupEnabled: boolean): ListPopupItem => ({
        label: d.text,
        summary: d.summary,
        icon: d.icon,
        selected: d.selected,
        disabled: !groupEnabled || d.enabled === false,
        onClick: d.onClick,
        children: d.children?.map((c) => convert(c, groupEnabled)),
      });
      return entries
        .filter((e) => e.items.length > 0)
        .map((entry) => ({
          enabled: entry.enabled !== false,
          items: entry.items.map((item) => convert(item, entry.enabled !== false)),
        }));
    }
    if (items && items.length > 0) {
      return [{ enabled: true, items }];
    }
    return [];
  }, [items, entries]);

  const resolvedColors = dropdownColors ?? DropdownDefaults.dropdownColors();
  const scale = 0.15 + fraction * 0.85;
  const visibleSubmenu = submenu ?? (submenuFraction > 0.005 ? lastSubmenu : null);
  const [secondaryTop, setSecondaryTop] = useState(0);
  useLayoutEffect(() => {
    const panel = secondaryRef.current;
    const primary = popupRef.current;
    if (!submenu || !panel || !primary) return;
    const row = primary.querySelector<HTMLElement>('[aria-expanded="true"]');
    if (!row) return;
    const zoom = parseFloat(getComputedStyle(document.body).zoom) || 1;
    const bottom = window.innerHeight / zoom - coords.top - 8;
    const top = row.offsetTop - primary.scrollTop;
    const h = panel.offsetHeight;
    setSecondaryTop(top + h <= bottom ? top : Math.max(8 - coords.top, Math.min(bottom - h, top + row.offsetHeight - h)));
  }, [submenu, coords]);
  const origin = `${coords.originX * 100}% ${coords.originY * 100}%`;
  const hidden = 100 * (1 - Math.min(1, Math.max(0, fraction)));
  const arrow = useFolmeSpring(submenu ? 1 : 0, { damping: 0.95, response: submenu ? 0.2 : 0.3 });
  const primaryShrink = 1 - 0.05 * submenuFraction;

  const portalContent =
    isOpen || mounted ? (
      <>
        <div
          onClick={() => {
            if (submenu) setSubmenu(null);
            else onDismissRequest?.();
          }}
          style={{
            backgroundColor: enableWindowDim ? "var(--miuix-window-dimming)" : "transparent",
            opacity: enableWindowDim && mounted && isOpen ? 1 : 0,
            transition: `opacity ${isOpen ? 300 : 150}ms cubic-bezier(.39,.575,.565,1)`,
          }}
          className={cn("fixed inset-0 z-[100]", !isOpen && "pointer-events-none")}
        />
        <div
          style={{
            position: "fixed",
            left: coords.left,
            top: coords.top,
            width: "max-content",
            opacity: mounted && isOpen ? 1 : 0,
            transition: `opacity ${isOpen ? 200 : 150}ms cubic-bezier(.4,0,.2,1)`,
            transform: `scale(${scale})`,
            transformOrigin: origin,
            clipPath: hidden > 0 ? `inset(${hidden * coords.originY}% 0 ${hidden * (1 - coords.originY)}% 0 round ${ListPopupDefaults.CornerRadius}px)` : undefined,
            boxShadow: "0 12px 24px rgba(0, 0, 0, 0.16)",
            borderRadius: ListPopupDefaults.CornerRadius,
          }}
          className={cn("miuix-portal z-[101]", !isOpen && "pointer-events-none")}
        >
          {/* Primary panel (stays mounted underneath and shrinks to 0.95x when submenu opens) */}
          <div
            ref={popupSquircle.ref}
            role="listbox"
            style={{
              ...popupSquircle.style,
              minWidth,
              maxWidth: ListPopupDefaults.MaxWidth,
              maxHeight: coords.maxH,
              backgroundColor: resolvedColors.containerColor,
              transform: `scale(${primaryShrink.toFixed(4)})`,
              transformOrigin: "center",
              ...style,
            }}
            className={cn("overflow-y-auto overscroll-contain no-scrollbar", className)}
          >
            {children ? (
              <DismissStateContext.Provider value={onDismissRequest}>
                {children}
              </DismissStateContext.Provider>
            ) : (
              groupedItems.map((group, gIdx) => {
                const isFirstGroup = gIdx === 0;
                const isLastGroup = gIdx === groupedItems.length - 1;
                return (
                  <React.Fragment key={gIdx}>
                    {gIdx > 0 ? (
                      <div className="px-5 py-1">
                        <HorizontalDivider thickness={1.5} />
                      </div>
                    ) : null}
                    {group.items.map((item, idx) => {
                      const hasSubmenu = Boolean(item.children && item.children.length > 0);
                      return (
                        <DropdownImpl
                          key={`${item.label}-${idx}`}
                          text={item.label}
                          summary={item.summary}
                          icon={item.icon}
                          isSelected={Boolean(item.selected)}
                          enabled={!item.disabled}
                          hasSubmenu={hasSubmenu}
                          expanded={hasSubmenu && submenu?.items === item.children}
                          isFirst={isFirstGroup && idx === 0}
                          isLast={isLastGroup && idx === group.items.length - 1}
                          dropdownColors={resolvedColors}
                          onClick={() => {
                            if (hasSubmenu && item.children) {
                              setSubmenu({ title: item.label, items: item.children });
                            } else {
                              haptic("confirm");
                              item.onClick?.();
                              if (collapseOnSelection) onDismissRequest?.();
                            }
                          }}
                        />
                      );
                    })}
                  </React.Fragment>
                );
              })
            )}
            {submenu ? (
              <div
                aria-hidden="true"
                onClick={() => setSubmenu(null)}
                style={{
                  backgroundColor: `rgba(0, 0, 0, ${(0.12 * submenuFraction).toFixed(3)})`,
                }}
                className="absolute inset-0 z-10 cursor-pointer"
              />
            ) : null}
          </div>

          <VerticalScrollBar key={submenu ? "secondary" : "primary"} scrollRef={submenu ? secondaryRef : popupRef} topInset={12} bottomInset={12} />
          {/* Secondary cascading panel (depth-2 stacked morph) */}
          {visibleSubmenu ? (
            <div
              ref={secondarySquircle.ref}
              role="listbox"
              aria-label={visibleSubmenu.title}
              inert={submenu ? undefined : true}
              style={{
                ...secondarySquircle.style,
                position: "absolute",
                top: secondaryTop,
                width: "max-content",
                insetInlineEnd: resolvedAlign === "end" ? 0 : undefined,
                insetInlineStart: resolvedAlign === "start" ? 0 : undefined,
                minWidth,
                maxWidth: ListPopupDefaults.MaxWidth,
                maxHeight: maxHeight ?? "calc(100dvh - 16px)",
                backgroundColor: resolvedColors.containerColor,
                opacity: submenuFraction,
                transform: `scale(${(0.95 + submenuFraction * 0.05).toFixed(4)})`,
                clipPath: `inset(0 0 ${(1 - submenuFraction) * 70}% 0 round ${ListPopupDefaults.CornerRadius}px)`,
                transformOrigin: "top center",
                zIndex: 20,
              }}
              className="overflow-y-auto overscroll-contain no-scrollbar shadow-lg"
            >
              <button
                type="button"
                onClick={() => setSubmenu(null)}
                style={{
                  paddingLeft: DropdownDefaults.InsideHorizontalPadding,
                  paddingRight: DropdownDefaults.InsideHorizontalPadding,
                  paddingTop: DropdownDefaults.FirstLastVerticalPadding,
                  paddingBottom: DropdownDefaults.MiddleVerticalPadding,
                  color: resolvedColors.contentColor,
                }}
                className="flex w-full cursor-pointer items-center justify-between text-start text-[16px] font-medium hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
              >
                <span className="truncate">{visibleSubmenu.title}</span>
                <span className="ms-3 flex h-4 w-4 items-center justify-center">
                  <SymbolIcon
                    symbol={Next}
                    size={16}
                    weight={SymbolWeights.Regular}
                    style={{ transform: `rotate(${arrow * -90}deg)` }}
                    className="rtl:-scale-x-100"
                  />
                </span>
              </button>
              <div className="px-5 py-1">
                <HorizontalDivider thickness={1.5} />
              </div>
              {visibleSubmenu.items.map((item, idx) => (
                <DropdownImpl
                  key={`${item.label}-${idx}`}
                  text={item.label}
                  summary={item.summary}
                  icon={item.icon}
                  isSelected={Boolean(item.selected)}
                  enabled={!item.disabled}
                  isLast={idx === visibleSubmenu.items.length - 1}
                  dropdownColors={resolvedColors}
                  onClick={() => {
                    haptic("confirm");
                    item.onClick?.();
                    if (collapseOnSelection) onDismissRequest?.();
                  }}
                />
              ))}
            </div>
          ) : null}
        </div>
      </>
    ) : null;

  return (
    <>
      <span ref={anchorRef} aria-hidden="true" className="pointer-events-none hidden" />
      {portalContent && typeof document !== "undefined"
        ? createPortal(portalContent, document.body)
        : portalContent}
    </>
  );
}

export const OverlayListPopup = ListPopup;
export const WindowListPopup = ListPopup;
export const OverlayCascadingListPopup = ListPopup;
export const WindowCascadingListPopup = ListPopup;
