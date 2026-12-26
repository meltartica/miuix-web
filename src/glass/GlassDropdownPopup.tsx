import { haptic } from "../utils/haptics";
import React, { useState } from "react";
import { type DropdownEntry } from "../basic/ListPopup";
import { SymbolWeights } from "../icons/symbolDecoder";
import { SymbolIcon } from "../icons/SymbolIcon";
import { Next } from "../icons/symbols/Next";
import { Ok } from "../icons/symbols/Ok";
import type { GlassMaterialVariant } from "../material/GlassMaterials";
import { cn } from "../utils/cn";
import { GlassIconButton } from "./GlassIconButton";
import { GlassArcPopup, GlassPopupDefaults, GlassSecondaryPopup, GlassTransformPopup } from "./GlassPopup";

export interface GlassDropdownItem {
  label: string;
  summary?: string;
  icon?: React.ReactNode;
  selected?: boolean;
  disabled?: boolean;
  divider?: boolean;
  onClick?: () => void;
  children?: GlassDropdownItem[];
}

export interface GlassPopupItemProps {
  text: string;
  summary?: string;
  icon?: React.ReactNode;
  selected?: boolean;
  disabled?: boolean;
  hasSubmenu?: boolean;
  arrowRotated?: boolean;
  contentColor?: string;
  summaryColor?: string;
  selectedContentColor?: string;
  pressedColor?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

export function GlassPopupItem({
  text,
  summary,
  icon,
  selected = false,
  disabled = false,
  hasSubmenu = false,
  arrowRotated = false,
  contentColor = "var(--miuix-on-surface-container)",
  summaryColor = "var(--miuix-on-surface-container-variant)",
  selectedContentColor = "var(--miuix-primary)",
  onClick,
  className,
}: GlassPopupItemProps) {
  return (
    <div className="px-[7px]">
      <button
        type="button"
        disabled={disabled}
        onClick={(e) => !disabled && onClick?.(e)}
        style={{
          color: selected ? selectedContentColor : contentColor,
        }}
        className={cn(
          "flex min-h-[44px] w-full items-center justify-between gap-2 rounded-[15px] px-[13px] py-[10px] text-left transition-colors",
          disabled
            ? "opacity-40 cursor-not-allowed"
            : "cursor-pointer hover:bg-black/[0.06] dark:hover:bg-white/[0.08] active:bg-black/10 dark:active:bg-white/10",
          className,
        )}
      >
        {icon ? (
          <span className="inline-flex size-6 shrink-0 items-center justify-center">
            {icon}
          </span>
        ) : null}
        <div className="min-w-0 flex-1">
          <div className="truncate text-[16px] font-medium">{text}</div>
          {summary ? (
            <div className="truncate text-[14px]" style={{ color: summaryColor }}>
              {summary}
            </div>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <SymbolIcon
            symbol={Ok}
            size={16}
            weight={SymbolWeights.Max}
            color={selected ? selectedContentColor : "transparent"}
            className="shrink-0"
          />
          {hasSubmenu ? (
            <span
              className="inline-flex h-8 w-4 shrink-0 items-center justify-center overflow-visible transition-transform duration-200"
              style={arrowRotated ? { transform: "rotate(-90deg)" } : undefined}
            >
              <SymbolIcon
                symbol={Next}
                size={32}
                weight={SymbolWeights.Regular}
                color={summaryColor}
                className="shrink-0"
              />
            </span>
          ) : null}
        </div>
      </button>
    </div>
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
  valueAnchorRef?: React.RefObject<HTMLElement | null>;
  items?: GlassDropdownItem[];
  entry?: DropdownEntry;
  entries?: DropdownEntry[];
  align?: "start" | "center" | "end";
  cornerRadius?: number;
  material?: GlassMaterialVariant;
  stroke?: string | null;
  alpha?: number;
  collapseOnSelection?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function GlassDropdownPopup({
  show,
  open,
  onDismissRequest,
  onDismissFinished,
  valueAnchorRef,
  items,
  entry,
  entries,
  align = "end",
  cornerRadius = GlassPopupDefaults.CornerRadius,
  material,
  stroke,
  alpha = 1,
  collapseOnSelection,
  className,
  children,
}: GlassDropdownPopupProps) {
  const isOpen = show ?? open ?? false;

  const nonEmptyEntries = (entries ?? (entry ? [entry] : undefined))?.filter(
    (g) => g.items.length > 0,
  );
  const resolvedItems: GlassDropdownItem[] | undefined =
    items ??
    nonEmptyEntries?.flatMap((g, groupIdx) => {
      const groupItems: GlassDropdownItem[] = g.items.map((item) => ({
        label: item.text,
        summary: item.summary,
        icon: item.icon,
        selected: item.selected,
        disabled: g.enabled === false || item.enabled === false,
        onClick: item.onClick,
      }));
      return groupIdx < nonEmptyEntries.length - 1
        ? [...groupItems, { label: "", divider: true }]
        : groupItems;
    });
  const resolvedCollapse =
    collapseOnSelection ?? (nonEmptyEntries ? nonEmptyEntries.length <= 1 : true);

  return (
    <GlassArcPopup
      open={isOpen}
      onDismissRequest={onDismissRequest}
      onDismissFinished={onDismissFinished}
      valueAnchorRef={valueAnchorRef}
      align={align}
      cornerRadius={cornerRadius}
      material={material}
      stroke={stroke}
      alpha={alpha}
      className={className}
    >
      {children ??
        resolvedItems?.map((item, idx) =>
          item.divider ? (
            <GlassPopupDivider key={`divider-${idx}`} />
          ) : (
            <GlassPopupItem
              key={`${item.label}-${idx}`}
              text={item.label}
              summary={item.summary}
              icon={item.icon}
              selected={item.selected}
              disabled={item.disabled}
              onClick={() => {
                haptic("confirm");
                item.onClick?.();
                if (resolvedCollapse) onDismissRequest();
              }}
            />
          ),
        )}
    </GlassArcPopup>
  );
}

export interface GlassIconDropdownMenuProps {
  icon: React.ReactNode;
  items: GlassDropdownItem[];
  collapseOnSelection?: boolean;
  align?: "start" | "center" | "end";
  ariaLabel?: string;
  className?: string;
}

export function GlassIconDropdownMenu({
  icon,
  items,
  collapseOnSelection = true,
  align = "end",
  ariaLabel = "Menu",
  className,
}: GlassIconDropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(false);
  const [submenuMeta, setSubmenuMeta] = useState<{
    index: number;
    anchorRect: { top: number; left: number; right: number; width: number; height: number };
    primaryWidth: number;
  } | null>(null);
  const [submenuOpen, setSubmenuOpen] = useState(false);

  // Resolve parent live from `items` so updates while open stay in sync.
  const submenuParent = submenuMeta != null ? items[submenuMeta.index] : undefined;

  const handleDismiss = () => {
    setSubmenuOpen(false);
    setOpen(false);
  };

  return (
    <div className={cn("relative inline-flex", className)}>
      <GlassIconButton
        onClick={() => setOpen((v) => !v)}
        aria-label={ariaLabel}
        style={active ? { visibility: "hidden", pointerEvents: "none" } : undefined}
      >
        {icon}
      </GlassIconButton>

      <GlassTransformPopup
        open={open}
        onDismissRequest={handleDismiss}
        align={align}
        anchorContent={icon}
        stacked={submenuOpen}
        onActiveChange={setActive}
      >
        {items.map((item, idx) => {
          if (item.divider) {
            return <GlassPopupDivider key={`divider-${idx}`} />;
          }
          const hasChildren = Boolean(item.children && item.children.length > 0);
          return (
            <GlassPopupItem
              key={`${item.label}-${idx}`}
              text={item.label}
              summary={item.summary}
              icon={item.icon}
              selected={item.selected}
              disabled={item.disabled}
              hasSubmenu={hasChildren}
              arrowRotated={submenuOpen && submenuMeta?.index === idx}
              onClick={(e) => {
                if (hasChildren) {
                  const rowEl = e.currentTarget.parentElement ?? e.currentTarget;
                  const rowRect = rowEl.getBoundingClientRect();
                  const panel = e.currentTarget.closest("[data-miuix-glass-blur]") as HTMLElement | null;
                  setSubmenuMeta({
                    index: idx,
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
                haptic("confirm");
                item.onClick?.();
                if (collapseOnSelection) handleDismiss();
              }}
            />
          );
        })}
      </GlassTransformPopup>

      <GlassSecondaryPopup
        show={open && submenuOpen && submenuParent !== undefined}
        onDismissRequest={() => setSubmenuOpen(false)}
        onDismissFinished={() => {
          if (!submenuOpen) setSubmenuMeta(null);
        }}
        anchorRect={submenuMeta?.anchorRect ?? null}
        minWidth={submenuMeta?.primaryWidth ?? GlassPopupDefaults.MinWidth}
      >
        {submenuParent ? (
          <>
            <GlassPopupItem
              text={submenuParent.label}
              summary={submenuParent.summary}
              icon={submenuParent.icon}
              selected={submenuParent.selected}
              hasSubmenu
              arrowRotated
              onClick={() => setSubmenuOpen(false)}
            />
            <GlassPopupDivider />
            {submenuParent.children?.map((child, cIdx) => (
              <GlassPopupItem
                key={`${child.label}-${cIdx}`}
                text={child.label}
                summary={child.summary}
                icon={child.icon}
                selected={child.selected}
                disabled={child.disabled || submenuParent.disabled}
                onClick={() => {
                  haptic("confirm");
                  child.onClick?.();
                  if (collapseOnSelection) handleDismiss();
                }}
              />
            ))}
          </>
        ) : null}
      </GlassSecondaryPopup>
    </div>
  );
}
