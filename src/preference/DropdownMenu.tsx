import React, { useEffect, useState, type CSSProperties } from "react";
import { useFolmeSpring } from "../anim/folmeSpring";
import { BasicComponent, type BasicComponentColors } from "../basic/BasicComponent";
import { IconButton } from "../basic/IconButton";
import { type DropdownColors, type DropdownEntry, type DropdownItem } from "../basic/ListPopup";
import { SymbolWeights } from "../icons/symbolDecoder";
import { SymbolIcon } from "../icons/SymbolIcon";
import { CallOutMenu, Next, Ok } from "../icons/symbols";
import { cn } from "../utils/cn";

export interface DropdownMenuItem {
  title: string;
  summary?: string;
  icon?: React.ReactNode;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children?: DropdownMenuItem[];
}

export interface DropdownMenuProps {
  /** Standalone popup mode */
  open?: boolean;
  onDismissRequest?: () => void;
  items?: DropdownMenuItem[];
  align?: "start" | "end";
  enableWindowDim?: boolean;
  /** Upstream BasicComponent wrapper mode */
  title?: string;
  titleColor?: BasicComponentColors;
  summary?: string;
  summaryColor?: BasicComponentColors;
  entry?: DropdownEntry;
  entries?: DropdownEntry[];
  dropdownColors?: DropdownColors;
  startAction?: React.ReactNode;
  bottomAction?: React.ReactNode;
  insideMargin?: CSSProperties["padding"];
  maxHeight?: number;
  enabled?: boolean;
  renderInRootScaffold?: boolean;
  collapseOnSelection?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  className?: string;
  style?: CSSProperties;
}

const POPUP_SPRING = { damping: 0.82, stiffness: 362.5 } as const;

function DropdownMenuPopup({
  open,
  onDismissRequest,
  items,
  align = "end",
  enableWindowDim = true,
  collapseOnSelection = true,
  maxHeight,
  className,
}: {
  open: boolean;
  onDismissRequest: () => void;
  items: DropdownMenuItem[];
  align?: "start" | "end";
  enableWindowDim?: boolean;
  collapseOnSelection?: boolean;
  maxHeight?: number;
  className?: string;
}) {
  const [subMenuStack, setSubMenuStack] = useState<{ title: string; items: DropdownMenuItem[] }[]>(
    [],
  );
  const [mounted, setMounted] = useState(open);

  const fraction = useFolmeSpring(open ? 1 : 0, POPUP_SPRING);

  useEffect(() => {
    if (open) {
      setMounted(true);
    } else {
      setSubMenuStack([]);
      const t = setTimeout(() => setMounted(false), 220);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onDismissRequest();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onDismissRequest]);

  if (!open && !mounted) return null;

  const currentItems =
    subMenuStack.length > 0 ? subMenuStack[subMenuStack.length - 1].items : items;
  const currentTitle =
    subMenuStack.length > 0 ? subMenuStack[subMenuStack.length - 1].title : null;
  const scale = 0.78 + fraction * 0.22;
  const alpha = Math.max(0, Math.min(1, fraction));

  return (
    <>
      {enableWindowDim ? (
        <div
          onClick={onDismissRequest}
          style={{
            backgroundColor: "var(--miuix-window-dimming)",
            opacity: alpha,
            transition: open ? "opacity 300ms ease-out" : "opacity 150ms ease-in",
          }}
          className="fixed inset-0 z-40"
        />
      ) : (
        <div onClick={onDismissRequest} className="fixed inset-0 z-40" />
      )}

      <div
        role="menu"
        style={{
          opacity: alpha,
          transform: `scale(${scale})`,
          transformOrigin: align === "end" ? "top right" : "top left",
          boxShadow: "0 12px 36px rgba(0, 0, 0, 0.16)",
          maxHeight,
        }}
        className={cn(
          "absolute top-full z-50 mt-2 min-w-[200px] max-w-[288px] overflow-y-auto rounded-[16px] bg-[var(--miuix-surface-container)]",
          align === "end" ? "right-0" : "left-0",
          className,
        )}
      >
        {currentTitle ? (
          <button
            type="button"
            onClick={() => setSubMenuStack((s) => s.slice(0, -1))}
            className="flex w-full items-center gap-2 border-b border-[var(--miuix-divider-line)]/50 px-5 py-3 text-left text-[14px] font-semibold text-[var(--miuix-primary)] hover:bg-black/[0.03] dark:hover:bg-white/[0.04] cursor-pointer"
          >
            <span>‹</span>
            <span>{currentTitle}</span>
          </button>
        ) : null}

        {currentItems.map((item, idx) => {
          const isFirst = idx === 0 && !currentTitle;
          const isLast = idx === currentItems.length - 1;
          const hasSubmenu = Boolean(item.children && item.children.length > 0);
          return (
            <button
              key={`${item.title}-${idx}`}
              type="button"
              role="menuitem"
              disabled={item.disabled}
              onClick={() => {
                if (item.disabled) return;
                if (hasSubmenu) {
                  setSubMenuStack((s) => [...s, { title: item.title, items: item.children! }]);
                  return;
                }
                item.onClick?.();
                if (collapseOnSelection) {
                  onDismissRequest();
                }
              }}
              className={cn(
                "flex w-full items-center justify-between gap-4 px-5 text-left",
                isFirst ? "pt-4" : "pt-3",
                isLast ? "pb-4" : "pb-3",
                item.selected
                  ? "bg-[var(--miuix-tertiary-container)] text-[var(--miuix-on-tertiary-container)]"
                  : "text-[var(--miuix-on-surface)] hover:bg-black/[0.04] dark:hover:bg-white/[0.05]",
                item.disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer",
              )}
            >
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                {item.icon ? <span className="shrink-0">{item.icon}</span> : null}
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[16px] font-medium">{item.title}</div>
                  {item.summary ? (
                    <div className="truncate text-[14px] text-[var(--miuix-on-surface-variant-summary)]">
                      {item.summary}
                    </div>
                  ) : null}
                </div>
              </div>
              {hasSubmenu ? (
                <SymbolIcon
                  symbol={Next}
                  size={14}
                  weight={SymbolWeights.Light}
                  color="var(--miuix-on-surface-variant-summary)"
                />
              ) : item.selected ? (
                <SymbolIcon
                  symbol={Ok}
                  size={16}
                  weight={SymbolWeights.Max}
                  color="var(--miuix-on-tertiary-container)"
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </>
  );
}

export function DropdownMenu({
  open: openProp,
  onDismissRequest,
  items,
  align = "end",
  enableWindowDim = true,
  title,
  titleColor,
  summary,
  summaryColor,
  entry,
  entries,
  startAction,
  bottomAction,
  insideMargin,
  maxHeight,
  enabled = true,
  collapseOnSelection,
  onExpandedChange,
  className,
  style,
}: DropdownMenuProps) {
  const [internalOpen, setInternalOpen] = useState(false);

  if (title !== undefined) {
    const resolvedEntries = entries ?? (entry ? [entry] : []);
    const resolvedCollapse = collapseOnSelection ?? resolvedEntries.length <= 1;
    const mappedItems: DropdownMenuItem[] = resolvedEntries.flatMap((g) =>
      g.items.map((item) => ({
        title: item.text,
        summary: item.summary,
        icon: item.icon,
        selected: item.selected,
        disabled: g.enabled === false || item.enabled === false,
        onClick: item.onClick,
      })),
    );
    const hasItems = mappedItems.length > 0;
    const isEnabled = enabled && hasItems;
    const actionColor = isEnabled
      ? "var(--miuix-on-surface-variant-actions)"
      : "var(--miuix-disabled-on-secondary-variant)";

    const setExpanded = (next: boolean) => {
      setInternalOpen(next);
      onExpandedChange?.(next);
    };

    return (
      <div className={cn("relative", className)} style={style}>
        <BasicComponent
          title={title}
          titleColor={titleColor}
          summary={summary}
          summaryColor={summaryColor}
          startAction={startAction}
          bottomAction={bottomAction}
          insideMargin={insideMargin}
          enabled={isEnabled}
          holdDownState={internalOpen}
          onClick={() => setExpanded(!internalOpen)}
          endActions={
            <span className="inline-flex h-4 w-3.5 items-center justify-center overflow-visible">
              <SymbolIcon
                symbol={CallOutMenu}
                size={32}
                weight={SymbolWeights.Light}
                color={actionColor}
                className="shrink-0"
              />
            </span>
          }
        />
        <DropdownMenuPopup
          open={internalOpen}
          onDismissRequest={() => setExpanded(false)}
          items={mappedItems}
          align={align}
          enableWindowDim={enableWindowDim}
          collapseOnSelection={resolvedCollapse}
          maxHeight={maxHeight}
        />
      </div>
    );
  }

  return (
    <DropdownMenuPopup
      open={openProp ?? false}
      onDismissRequest={onDismissRequest ?? (() => {})}
      items={items ?? []}
      align={align}
      enableWindowDim={enableWindowDim}
      collapseOnSelection={collapseOnSelection ?? true}
      maxHeight={maxHeight}
      className={className}
    />
  );
}

export interface IconDropdownMenuProps {
  /** Legacy convenience props */
  icon?: React.ReactNode;
  items?: DropdownMenuItem[];
  align?: "start" | "end";
  ariaLabel?: string;
  /** Upstream IconDropdownMenu / IconCascadingDropdownMenu props */
  entry?: DropdownEntry;
  entries?: DropdownEntry[];
  enabled?: boolean;
  maxHeight?: number;
  dropdownColors?: DropdownColors;
  renderInRootScaffold?: boolean;
  collapseOnSelection?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  backgroundColor?: string;
  cornerRadius?: number;
  minHeight?: number;
  minWidth?: number;
  children?: React.ReactNode;
  className?: string;
  style?: CSSProperties;
}

function mapDropdownItem(item: DropdownItem, groupEnabled: boolean): DropdownMenuItem {
  return {
    title: item.text,
    summary: item.summary,
    icon: item.icon,
    selected: item.selected,
    disabled: !groupEnabled || item.enabled === false,
    onClick: item.onClick,
    children: item.children?.map((c) => mapDropdownItem(c, groupEnabled)),
  };
}

export function IconDropdownMenu({
  icon,
  items,
  align = "end",
  ariaLabel = "Menu",
  entry,
  entries,
  enabled = true,
  maxHeight,
  collapseOnSelection,
  onExpandedChange,
  backgroundColor,
  cornerRadius,
  minHeight,
  minWidth,
  children,
  className,
  style,
}: IconDropdownMenuProps) {
  const [open, setOpen] = useState(false);

  const resolvedEntries = entries ?? (entry ? [entry] : undefined);
  const mappedItems: DropdownMenuItem[] = resolvedEntries
    ? resolvedEntries.flatMap((g) =>
        g.items.map((item) => mapDropdownItem(item, g.enabled !== false)),
      )
    : (items ?? []);
  const resolvedCollapse =
    collapseOnSelection ?? (resolvedEntries ? resolvedEntries.length <= 1 : true);
  const isEnabled = enabled && mappedItems.length > 0;

  const setExpanded = (next: boolean) => {
    if (!isEnabled && next) return;
    setOpen(next);
    onExpandedChange?.(next);
  };

  return (
    <div className={cn("relative inline-flex", className)} style={style}>
      <IconButton
        holdDown={open}
        enabled={isEnabled}
        backgroundColor={backgroundColor}
        cornerRadius={cornerRadius}
        minHeight={minHeight}
        minWidth={minWidth}
        onClick={() => setExpanded(!open)}
        aria-label={ariaLabel}
      >
        {children ?? icon}
      </IconButton>
      <DropdownMenu
        open={open}
        onDismissRequest={() => setExpanded(false)}
        items={mappedItems}
        align={align}
        maxHeight={maxHeight}
        collapseOnSelection={resolvedCollapse}
      />
    </div>
  );
}

export const OverlayDropdownMenu = DropdownMenu;
export const WindowDropdownMenu = DropdownMenu;
export const OverlayIconDropdownMenu = IconDropdownMenu;
export const WindowIconDropdownMenu = IconDropdownMenu;
export const OverlayIconCascadingDropdownMenu = IconDropdownMenu;
export const WindowIconCascadingDropdownMenu = IconDropdownMenu;
