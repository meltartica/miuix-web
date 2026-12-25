import React, { createContext, useContext, useState } from "react";
import { MiuixSpringPresets, useFolmeSpring } from "../anim/folmeSpring";
import type { NavigationItem } from "../basic/NavigationBar";
import { SymbolIcon } from "../icons/SymbolIcon";
import { Sidebar } from "../icons/symbols";
import { cn } from "../utils/cn";

export const GlassNavigationRailDefaults = {
  ExpandedWidth: 250,
  Margin: 12,
  CollapsedHeight: 44,
  CollapsedTop: 4,
  MinTopInset: 8,
  ExpandContentDescription: "Expand navigation rail",
  CollapseContentDescription: "Collapse navigation rail",
} as const;

export interface GlassNavigationRailState {
  expanded: boolean;
  setExpanded: (expanded: boolean) => void;
  progress: number;
}

export function rememberGlassNavigationRailState(
  initialExpanded = false,
): GlassNavigationRailState {
  const [expanded, setExpanded] = useState(initialExpanded);
  return {
    expanded,
    setExpanded,
    progress: expanded ? 1 : 0,
  };
}

export const useGlassNavigationRailState = rememberGlassNavigationRailState;

const GlassRailExpandedContext = createContext(false);

export interface GlassNavigationRailItemProps {
  selected: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  enabled?: boolean;
  className?: string;
}

export function GlassNavigationRailItem({
  selected,
  onClick,
  icon,
  label,
  enabled = true,
  className,
}: GlassNavigationRailItemProps) {
  const expanded = useContext(GlassRailExpandedContext);

  if (expanded) {
    return (
      <button
        type="button"
        role="tab"
        aria-selected={selected}
        disabled={!enabled}
        onClick={() => enabled && onClick()}
        className={cn(
          "mx-3 flex w-[calc(100%-24px)] items-center gap-4 rounded-[16px] px-3.5 py-3.5 text-[16px] transition-colors",
          enabled ? "cursor-pointer" : "opacity-40 cursor-not-allowed",
          selected
            ? "bg-black/[0.08] dark:bg-white/[0.14] font-semibold text-[var(--miuix-primary)]"
            : "text-[var(--miuix-on-surface)]/70 hover:bg-black/[0.04] dark:hover:bg-white/[0.06]",
          className,
        )}
      >
        <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center">
          {icon}
        </span>
        <span className="truncate">{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      disabled={!enabled}
      onClick={() => enabled && onClick()}
      className={cn(
        "flex w-full flex-col items-center justify-center gap-1 py-3 text-[12px] transition-colors",
        enabled ? "cursor-pointer" : "opacity-40 cursor-not-allowed",
        selected
          ? "font-bold text-[var(--miuix-primary)]"
          : "font-normal text-[var(--miuix-on-surface)]/50 hover:text-[var(--miuix-on-surface)]/80",
        className,
      )}
    >
      <span
        className={cn(
          "flex h-9 w-12 items-center justify-center rounded-full py-1 transition-colors",
          selected && "bg-black/[0.08] dark:bg-white/[0.14]",
        )}
      >
        <span className="flex h-[28px] w-[28px] items-center justify-center">{icon}</span>
      </span>
      <span className="max-w-full truncate px-1">{label}</span>
    </button>
  );
}

export interface GlassNavigationRailProps {
  items?: NavigationItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  expandable?: boolean;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  minWidth?: number;
  expandedWidth?: number;
  className?: string;
  children?: React.ReactNode;
}

export function GlassNavigationRail({
  items,
  selectedId,
  onSelect,
  expanded: controlledExpanded,
  defaultExpanded = false,
  onExpandedChange,
  expandable = false,
  header,
  footer,
  minWidth = 80,
  expandedWidth = 240,
  className,
  children,
}: GlassNavigationRailProps) {
  const [uncontrolledExpanded, setUncontrolledExpanded] = useState(defaultExpanded);
  const expanded = controlledExpanded ?? uncontrolledExpanded;
  const animatedWidth = useFolmeSpring(
    expanded ? expandedWidth : minWidth,
    MiuixSpringPresets.NavigationRail,
  );

  const toggle = () => {
    const next = !expanded;
    if (controlledExpanded === undefined) setUncontrolledExpanded(next);
    onExpandedChange?.(next);
  };

  return (
    <GlassRailExpandedContext.Provider value={expanded}>
      <aside
        aria-label="Glass navigation rail"
        style={{ width: animatedWidth }}
        className={cn(
          "miuix-glass flex shrink-0 flex-col justify-between overflow-hidden rounded-[24px] py-6",
          className,
        )}
      >
        <div className="flex w-full flex-col gap-2">
          {expandable ? (
            <div className={cn("px-3 pb-2", expanded ? "flex justify-end" : "flex justify-center")}>
              <button
                type="button"
                onClick={toggle}
                aria-label={expanded ? "Collapse navigation rail" : "Expand navigation rail"}
                className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--miuix-on-surface)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] cursor-pointer"
              >
                <SymbolIcon symbol={Sidebar} size={20} />
              </button>
            </div>
          ) : null}

          {header ? <div className="pb-4">{header}</div> : null}

          <div className="flex w-full flex-col gap-1">
            {children ??
              items?.map((item) => (
                <GlassNavigationRailItem
                  key={item.id}
                  selected={item.id === selectedId}
                  onClick={() => onSelect?.(item.id)}
                  icon={item.icon}
                  label={item.label}
                  enabled={item.enabled}
                />
              ))}
          </div>
        </div>

        {footer ? <div className="pt-4">{footer}</div> : null}
      </aside>
    </GlassRailExpandedContext.Provider>
  );
}
