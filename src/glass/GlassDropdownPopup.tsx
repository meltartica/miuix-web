import React, { useState } from "react";
import { type DropdownEntry } from "../basic/ListPopup";
import { SymbolWeights } from "../icons/symbolDecoder";
import { SymbolIcon } from "../icons/SymbolIcon";
import { Next, Ok } from "../icons/symbols";
import { cn } from "../utils/cn";
import { GlassIconButton } from "./GlassIconButton";
import { GlassPopupDefaults, GlassTransformPopup } from "./GlassPopup";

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
  onClick?: () => void;
  className?: string;
}

export function GlassPopupItem({
  text,
  summary,
  selected = false,
  disabled = false,
  hasSubmenu = false,
  onClick,
  className,
}: GlassPopupItemProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => !disabled && onClick?.()}
      className={cn(
        "mx-[7px] flex min-h-[44px] w-[calc(100%-14px)] items-center justify-between gap-4 rounded-[15px] px-[13px] py-[10px] text-left transition-colors",
        selected ? "text-[var(--miuix-primary)]" : "text-[var(--miuix-on-surface)]",
        disabled
          ? "opacity-40 cursor-not-allowed"
          : "cursor-pointer active:bg-black/10 dark:active:bg-white/10 hover:bg-black/[0.04] dark:hover:bg-white/[0.06]",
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
        <span className="inline-flex h-4 w-2.5 items-center justify-center overflow-visible">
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
  className,
  children,
}: GlassDropdownPopupProps) {
  const isOpen = show ?? open ?? false;
  const [stack, setStack] = useState<{ title: string; items: GlassDropdownItem[] }[]>([]);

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
    setStack([]);
    onDismissRequest();
  };

  const activeItems = stack.length > 0 ? stack[stack.length - 1].items : resolvedItems;
  const activeTitle = stack.length > 0 ? stack[stack.length - 1].title : null;

  return (
    <GlassTransformPopup
      open={isOpen}
      onDismissRequest={handleDismiss}
      align={align}
      cornerRadius={cornerRadius}
      startCornerRadius={4}
      className={className}
    >
      {activeTitle ? (
        <button
          type="button"
          onClick={() => setStack((s) => s.slice(0, -1))}
          className="flex w-full items-center gap-2 border-b border-[var(--miuix-divider-line)]/50 px-5 py-3 text-left text-[14px] font-semibold text-[var(--miuix-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] cursor-pointer"
        >
          <span>‹</span>
          <span>{activeTitle}</span>
        </button>
      ) : null}

      {children ??
        activeItems?.map((item, idx) => {
          const hasSubmenu = Boolean(item.children && item.children.length > 0);
          return (
            <GlassPopupItem
              key={`${item.label}-${idx}`}
              text={item.label}
              summary={item.summary}
              selected={item.selected}
              disabled={item.disabled}
              hasSubmenu={hasSubmenu}
              onClick={() => {
                if (hasSubmenu) {
                  setStack((s) => [...s, { title: item.label, items: item.children! }]);
                  return;
                }
                item.onClick?.();
                if (collapseOnSelection) handleDismiss();
              }}
            />
          );
        })}
    </GlassTransformPopup>
  );
}

export function GlassIconDropdownMenu({
  icon,
  items,
  align = "end",
  ariaLabel = "Menu",
  className,
}: {
  icon: React.ReactNode;
  items: GlassDropdownItem[];
  align?: "start" | "end";
  ariaLabel?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn("relative inline-flex", className)}>
      <GlassIconButton onClick={() => setOpen((v) => !v)} aria-label={ariaLabel}>
        {icon}
      </GlassIconButton>
      <GlassDropdownPopup
        show={open}
        onDismissRequest={() => setOpen(false)}
        items={items}
        align={align}
      />
    </div>
  );
}
