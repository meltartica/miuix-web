import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { MiuixSpringPresets, useFolmeSpring } from "../anim/folmeSpring";
import { SymbolIcon } from "../icons/SymbolIcon";
import { Sidebar } from "../icons/symbols";
import { cn } from "../utils/cn";
import { BadgedBox } from "./Badge";
import type { NavigationItem } from "./NavigationBar";

export const NavigationRailDefaults = {
  MinWidth: 80,
  ExpandedWidth: 240,
  VerticalPadding: 24,
  HeaderSpacing: 24,
  IconSize: 28,
  IconTextSpacing: 4,
  ItemVerticalPadding: 12,
  LabelFontSize: 12,
  ExpandedLabelFontSize: 16,
  ExpandedItemHorizontalMargin: 12,
  ExpandedItemCornerRadius: 16,
  CollapsedIndicatorVerticalPadding: 4,
  ExpandedItemContentHorizontalPadding: 14,
  ExpandedItemContentVerticalPadding: 14,
  ExpandedItemIconTextSpacing: 16,
  ExpandContentDescription: "Expand navigation rail",
  CollapseContentDescription: "Collapse navigation rail",
} as const;

export const NavigationRailValue = {
  Collapsed: "Collapsed",
  Expanded: "Expanded",
} as const;

export type NavigationRailValue = (typeof NavigationRailValue)[keyof typeof NavigationRailValue];

export interface NavigationRailState {
  readonly currentValue: NavigationRailValue;
  readonly isExpanded: boolean;
  expand: () => void;
  collapse: () => void;
  toggle: () => void;
}

export function rememberNavigationRailState(
  initialValue: NavigationRailValue = NavigationRailValue.Collapsed,
): NavigationRailState {
  const [value, setValue] = useState<NavigationRailValue>(initialValue);
  const expand = useCallback(() => setValue(NavigationRailValue.Expanded), []);
  const collapse = useCallback(() => setValue(NavigationRailValue.Collapsed), []);
  const toggle = useCallback(
    () =>
      setValue((prev) =>
        prev === NavigationRailValue.Expanded
          ? NavigationRailValue.Collapsed
          : NavigationRailValue.Expanded,
      ),
    [],
  );

  return useMemo(
    () => ({
      currentValue: value,
      isExpanded: value === NavigationRailValue.Expanded,
      expand,
      collapse,
      toggle,
    }),
    [value, expand, collapse, toggle],
  );
}

const RailExpandedContext = createContext(false);

export interface NavigationRailItemProps {
  selected: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  enabled?: boolean;
  badge?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function NavigationRailItem({
  selected,
  onClick,
  icon,
  label,
  enabled = true,
  badge,
  className,
  style,
}: NavigationRailItemProps) {
  const expanded = useContext(RailExpandedContext);

  if (expanded) {
    return (
      <button
        type="button"
        role="tab"
        aria-selected={selected}
        disabled={!enabled}
        onClick={() => enabled && onClick()}
        style={{
          marginLeft: NavigationRailDefaults.ExpandedItemHorizontalMargin,
          marginRight: NavigationRailDefaults.ExpandedItemHorizontalMargin,
          width: `calc(100% - ${NavigationRailDefaults.ExpandedItemHorizontalMargin * 2}px)`,
          borderRadius: NavigationRailDefaults.ExpandedItemCornerRadius,
          paddingLeft: NavigationRailDefaults.ExpandedItemContentHorizontalPadding,
          paddingRight: NavigationRailDefaults.ExpandedItemContentHorizontalPadding,
          paddingTop: NavigationRailDefaults.ExpandedItemContentVerticalPadding,
          paddingBottom: NavigationRailDefaults.ExpandedItemContentVerticalPadding,
          gap: NavigationRailDefaults.ExpandedItemIconTextSpacing,
          fontSize: NavigationRailDefaults.ExpandedLabelFontSize,
          backgroundColor: selected ? "var(--miuix-surface-container-high)" : undefined,
          color: "var(--miuix-on-surface-container)",
          ...style,
        }}
        className={cn(
          "flex items-center font-medium transition-colors",
          enabled ? "cursor-pointer" : "opacity-40 cursor-not-allowed",
          !selected && "hover:bg-black/[0.04] dark:hover:bg-white/[0.05]",
          className,
        )}
      >
        <BadgedBox badge={badge}>
          <span
            style={{
              width: NavigationRailDefaults.IconSize,
              height: NavigationRailDefaults.IconSize,
            }}
            className="flex shrink-0 items-center justify-center"
          >
            {icon}
          </span>
        </BadgedBox>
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
      style={{
        paddingTop: NavigationRailDefaults.ItemVerticalPadding,
        paddingBottom: NavigationRailDefaults.ItemVerticalPadding,
        gap: NavigationRailDefaults.IconTextSpacing,
        fontSize: NavigationRailDefaults.LabelFontSize,
        color: "var(--miuix-on-surface-container)",
        ...style,
      }}
      className={cn(
        "flex w-full flex-col items-center justify-center font-medium transition-colors",
        enabled ? "cursor-pointer" : "opacity-40 cursor-not-allowed",
        className,
      )}
    >
      <span
        style={{
          borderRadius: NavigationRailDefaults.ExpandedItemCornerRadius,
          paddingLeft: NavigationRailDefaults.ExpandedItemContentHorizontalPadding,
          paddingRight: NavigationRailDefaults.ExpandedItemContentHorizontalPadding,
          paddingTop: NavigationRailDefaults.CollapsedIndicatorVerticalPadding,
          paddingBottom: NavigationRailDefaults.CollapsedIndicatorVerticalPadding,
          backgroundColor: selected ? "var(--miuix-surface-container-high)" : undefined,
        }}
        className="flex items-center justify-center transition-colors"
      >
        <BadgedBox badge={badge}>
          <span
            style={{
              width: NavigationRailDefaults.IconSize,
              height: NavigationRailDefaults.IconSize,
            }}
            className="flex items-center justify-center"
          >
            {icon}
          </span>
        </BadgedBox>
      </span>
      <span className="max-w-full truncate px-1 text-center">{label}</span>
    </button>
  );
}

export interface NavigationRailProps {
  items?: NavigationItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  state?: NavigationRailState;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  expandable?: boolean;
  expandContentDescription?: string;
  collapseContentDescription?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  color?: string;
  showDivider?: boolean;
  defaultWindowInsetsPadding?: boolean;
  minWidth?: number;
  expandedWidth?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function NavigationRail({
  items,
  selectedId,
  onSelect,
  state,
  expanded: controlledExpanded,
  defaultExpanded = false,
  onExpandedChange,
  expandable = false,
  expandContentDescription = NavigationRailDefaults.ExpandContentDescription,
  collapseContentDescription = NavigationRailDefaults.CollapseContentDescription,
  header,
  footer,
  color = "var(--miuix-surface)",
  showDivider = true,
  defaultWindowInsetsPadding = true,
  minWidth = NavigationRailDefaults.MinWidth,
  expandedWidth = NavigationRailDefaults.ExpandedWidth,
  className,
  style,
  children,
}: NavigationRailProps) {
  const [uncontrolledExpanded, setUncontrolledExpanded] = useState(defaultExpanded);
  const expanded = state ? state.isExpanded : (controlledExpanded ?? uncontrolledExpanded);
  const showToggle = Boolean(state) || expandable;
  const effectiveExpandedWidth = Math.max(minWidth, expandedWidth);
  const animatedWidth = useFolmeSpring(
    expanded ? effectiveExpandedWidth : minWidth,
    MiuixSpringPresets.NavigationRail,
  );

  const toggle = () => {
    if (state) {
      state.toggle();
      return;
    }
    const next = !expanded;
    if (controlledExpanded === undefined) setUncontrolledExpanded(next);
    onExpandedChange?.(next);
  };

  return (
    <RailExpandedContext.Provider value={expanded}>
      <aside
        aria-label="Navigation rail"
        data-window-insets={defaultWindowInsetsPadding ? "true" : "false"}
        style={{
          width: animatedWidth,
          backgroundColor: color,
          paddingTop: NavigationRailDefaults.VerticalPadding,
          paddingBottom: NavigationRailDefaults.VerticalPadding,
          ...style,
        }}
        className={cn(
          "flex shrink-0 flex-col justify-between overflow-hidden",
          showDivider && "border-r border-[var(--miuix-divider-line)]",
          className,
        )}
      >
        <div className="flex w-full flex-col">
          {showToggle ? (
            <div
              style={{
                paddingLeft: NavigationRailDefaults.ExpandedItemHorizontalMargin,
                paddingRight: NavigationRailDefaults.ExpandedItemHorizontalMargin,
                marginBottom: NavigationRailDefaults.HeaderSpacing,
              }}
              className="flex justify-start"
            >
              <button
                type="button"
                onClick={toggle}
                aria-label={expanded ? collapseContentDescription : expandContentDescription}
                style={{
                  width:
                    NavigationRailDefaults.IconSize +
                    NavigationRailDefaults.ExpandedItemContentHorizontalPadding * 2,
                  height:
                    NavigationRailDefaults.IconSize +
                    NavigationRailDefaults.ExpandedItemContentVerticalPadding * 2,
                  color: "var(--miuix-on-surface-container)",
                }}
                className="flex cursor-pointer items-center justify-center rounded-full hover:bg-black/[0.05] dark:hover:bg-white/[0.08]"
              >
                <SymbolIcon symbol={Sidebar} size={NavigationRailDefaults.IconSize} />
              </button>
            </div>
          ) : null}

          {header ? (
            <div style={{ marginBottom: NavigationRailDefaults.HeaderSpacing }}>{header}</div>
          ) : null}

          <div className="flex w-full flex-col gap-1">
            {children ??
              items?.map((item) => (
                <NavigationRailItem
                  key={item.id}
                  selected={item.id === selectedId}
                  onClick={() => onSelect?.(item.id)}
                  icon={item.icon}
                  label={item.label}
                  enabled={item.enabled}
                  badge={item.badge}
                />
              ))}
          </div>
        </div>

        {footer ? <div className="pt-4">{footer}</div> : null}
      </aside>
    </RailExpandedContext.Provider>
  );
}
