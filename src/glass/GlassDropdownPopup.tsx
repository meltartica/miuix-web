import React, { useState } from "react";
import { type DropdownEntry } from "../basic/ListPopup";
import { SymbolWeights } from "../icons/symbolDecoder";
import { SymbolIcon } from "../icons/SymbolIcon";
import { Next, Ok } from "../icons/symbols";
import { cn } from "../utils/cn";
import { GlassIconButton } from "./GlassIconButton";
import { GlassPopupDefaults, GlassSecondaryPopup, GlassTransformPopup } from "./GlassPopup";

export interface GlassDropdownItem {
  label: string;
  summary?: string;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children?: GlassDropdownItem[];
}

export interface GlassPopupItemProps {
  text: string;
  summary?: string;
  selected?: boolean;
  disabled?: boolean;
  hasSubmenu?: boolean;
  arrowRotated?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

export function GlassPopupItem({
  text,
  summary,
  selected = false,
  disabled = false,
  hasSubmenu = false,
  arrowRotated = false,
  onClick,
  className,
}: GlassPopupItemProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={(e) => !disabled && onClick?.(e)}
      className={cn(
        "mx-[7px] flex min-h-[44px] w-[calc(100%-14px)] items-center justify-between gap-4 rounded-[15px] px-[13px] py-[10px] text-left transition-colors",
        selected ? "text-[var(--miuix-primary)]" : "text-[var(--miuix-on-surface)]",
        disabled
          ? "opacity-40 cursor-not-allowed"
          : "cursor-pointer hover:bg-black/[0.06] dark:hover:bg-white/[0.08] active:bg-black/10 dark:active:bg-white/10",
        className,
      )}
    >
      <div className="min-w-0 flex-1">
        <div className="truncate text-[16px] font-medium">{text}</div>
        {summary ? (
          <div className="truncate text-[14px] text-[var(--miuix-on-surface-variant-summary)]">
            {summary}
          </div>
        ) : null}
      </div>
      {hasSubmenu ? (
        <span
          className="inline-flex h-4 w-2.5 items-center justify-center overflow-visible transition-transform duration-200"
          style={arrowRotated ? { transform: "rotate(90deg)" } : undefined}
        >
          <SymbolIcon
            symbol={Next}
            size={32}
            weight={SymbolWeights.Light}
            color="var(--miuix-on-surface-variant-summary)"
            className="shrink-0"
          />
        </span>
      ) : selected ? (
        <SymbolIcon
          symbol={Ok}
          size={16}
          weight={SymbolWeights.Max}
          color="var(--miuix-primary)"
        />
      ) : null}
    </button>
  );
}

export function GlassPopupDivider({ className }: { className?: string }) {
  return (
    <div
      role="separator"
      className={cn("mx-5 my-[7.75px] h-[0.5px] bg-[var(--miuix-divider-line)]", className)}
    />
  );
}

export interface GlassDropdownPopupProps {
  show?: boolean;
  open?: boolean;
  onDismissRequest: () => void;
  onDismissFinished?: () => void;
  items?: GlassDropdownItem[];
  entry?: DropdownEntry;
  entries?: DropdownEntry[];
  align?: "start" | "end";
  cornerRadius?: number;
  collapseOnSelection?: boolean;
  anchorContent?: React.ReactNode;
  onActiveChange?: (active: boolean) => void;
  className?: string;
  children?: React.ReactNode;
}

export function GlassDropdownPopup({
  show,
  open,
  onDismissRequest,
  items,
  entry,
  entries,
  align = "end",
  cornerRadius = GlassPopupDefaults.CornerRadius,
  collapseOnSelection,
  anchorContent,
  onActiveChange,
  className,
  children,
}: GlassDropdownPopupProps) {
  const isOpen = show ?? open ?? false;
  const [submenu, setSubmenu] = useState<{
    index: number;
    parent: GlassDropdownItem;
    anchorRect: { top: number; left: number; right: number; width: number; height: number };
    primaryWidth: number;
  } | null>(null);
  const [submenuOpen, setSubmenuOpen] = useState(false);

  const resolvedEntries = entries ?? (entry ? [entry] : undefined);
  const resolvedItems: GlassDropdownItem[] | undefined =
    items ??
    resolvedEntries?.flatMap((g) =>
      g.items.map((item) => ({
        label: item.text,
        summary: item.summary,
        selected: item.selected,
        disabled: g.enabled === false || item.enabled === false,
        onClick: item.onClick,
      })),
    );
  const resolvedCollapse =
    collapseOnSelection ?? (resolvedEntries ? resolvedEntries.length <= 1 : true);

  const handleDismiss = () => {
    setSubmenuOpen(false);
    setSubmenu(null);
    onDismissRequest();
  };

  return (
    <>
      <GlassTransformPopup
        open={isOpen}
        onDismissRequest={handleDismiss}
        align={align}
        cornerRadius={cornerRadius}
        anchorContent={anchorContent}
        stacked={submenuOpen}
        onActiveChange={onActiveChange}
        className={className}
      >
        {children ??
          resolvedItems?.map((item, idx) => {
            const hasChildren = Boolean(item.children && item.children.length > 0);
            return (
              <GlassPopupItem
                key={`${item.label}-${idx}`}
                text={item.label}
                summary={item.summary}
                selected={item.selected}
                disabled={item.disabled}
                hasSubmenu={hasChildren}
                arrowRotated={submenuOpen && submenu?.index === idx}
                onClick={(e) => {
                  if (hasChildren) {
                    const rowRect = e.currentTarget.getBoundingClientRect();
                    const panel = e.currentTarget.closest("[data-miuix-glass-blur]") as HTMLElement | null;
                    setSubmenu({
                      index: idx,
                      parent: item,
                      anchorRect: {
                        top: rowRect.top,
                        left: rowRect.left,
                        right: rowRect.right,
                        width: rowRect.width,
                        height: rowRect.height,
                      },
                      primaryWidth: panel?.offsetWidth ?? GlassPopupDefaults.MinWidth,
                    });
                    setSubmenuOpen(true);
                    return;
                  }
                  item.onClick?.();
                  if (resolvedCollapse) handleDismiss();
                }}
              />
            );
          })}
      </GlassTransformPopup>

      <GlassSecondaryPopup
        show={isOpen && submenuOpen && submenu !== null}
        onDismissRequest={() => setSubmenuOpen(false)}
        onDismissFinished={() => setSubmenu(null)}
        anchorRect={submenu?.anchorRect ?? null}
        minWidth={submenu?.primaryWidth ?? GlassPopupDefaults.MinWidth}
        cornerRadius={cornerRadius}
      >
        {submenu ? (
          <>
            <GlassPopupItem
              text={submenu.parent.label}
              hasSubmenu
              arrowRotated
              onClick={() => setSubmenuOpen(false)}
            />
            <GlassPopupDivider />
            {submenu.parent.children?.map((child, cIdx) => (
              <GlassPopupItem
                key={`${child.label}-${cIdx}`}
                text={child.label}
                summary={child.summary}
                selected={child.selected}
                disabled={child.disabled}
                onClick={() => {
                  child.onClick?.();
                  if (resolvedCollapse) handleDismiss();
                }}
              />
            ))}
          </>
        ) : null}
      </GlassSecondaryPopup>
    </>
  );
}

export function GlassIconDropdownMenu({
  icon,
  items,
  collapseOnSelection,
  align = "end",
  ariaLabel = "Menu",
  className,
}: {
  icon: React.ReactNode;
  items: GlassDropdownItem[];
  collapseOnSelection?: boolean;
  align?: "start" | "end";
  ariaLabel?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(false);

  return (
    <div className={cn("relative inline-flex", className)}>
      <GlassIconButton
        onClick={() => setOpen((v) => !v)}
        aria-label={ariaLabel}
        style={active ? { visibility: "hidden", pointerEvents: "none" } : undefined}
      >
        {icon}
      </GlassIconButton>
      <GlassDropdownPopup
        show={open}
        onDismissRequest={() => setOpen(false)}
        items={items}
        collapseOnSelection={collapseOnSelection}
        align={align}
        anchorContent={icon}
        onActiveChange={setActive}
      />
    </div>
  );
}
