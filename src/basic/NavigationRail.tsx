import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useFolmeSpring } from "../anim/folmeSpring";
import { SymbolIcon } from "../icons/SymbolIcon";
import { Sidebar } from "../icons/symbols/Sidebar";
import { useSquircleClip } from "../squircle/useSquircle";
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

const RailExpandedContext = createContext({ progress: 0, collapsedWidth: 80, width: 80 });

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
  const { progress, collapsedWidth, width } = useContext(RailExpandedContext);
  const d = NavigationRailDefaults;
  const mix = (a: number, b: number) => a + (b - a) * progress;
  const pill = useSquircleClip<HTMLSpanElement>({ cornerRadius: d.ExpandedItemCornerRadius });
  const iconSize = d.IconSize;
  const margin = d.ExpandedItemHorizontalMargin;
  const inset = d.ExpandedItemContentHorizontalPadding;
  const pad = d.ExpandedItemContentVerticalPadding;
  const scale = mix(d.LabelFontSize / d.ExpandedLabelFontSize, 1);
  const labelHeight = 22 * scale;
  const top = d.ItemVerticalPadding + d.CollapsedIndicatorVerticalPadding;
  const labelTop = top + iconSize + d.CollapsedIndicatorVerticalPadding + d.IconTextSpacing;
  const height = mix(labelTop + labelHeight + d.ItemVerticalPadding, pad * 2 + iconSize);
  const x = mix((collapsedWidth - iconSize) / 2, margin + inset);
  const y = mix(top, (height - iconSize) / 2);
  const vertical = mix(d.CollapsedIndicatorVerticalPadding, pad);
  const labelStart = margin + inset + iconSize + d.ExpandedItemIconTextSpacing;
  const labelWidth = mix(width, Math.max(0, width - labelStart - margin - inset));
  const opacity = enabled ? 1 : 0.4;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      disabled={!enabled}
      onClick={onClick}
      className={cn("group relative w-full font-medium enabled:cursor-pointer", className)}
      style={{ height, color: "var(--miuix-on-surface-container)", ...style }}
    >
      <span
        ref={pill.ref}
        className="absolute transition-colors group-active:bg-current/10"
        style={{
          ...pill.style,
          insetInlineStart: x - inset,
          top: y - vertical,
          width: mix(iconSize + inset * 2, width - margin * 2),
          height: iconSize + vertical * 2,
          backgroundColor: selected ? "var(--miuix-surface-container-high)" : undefined,
        }}
      />
      <span className="absolute flex" style={{ insetInlineStart: x, top: y }}>
        <BadgedBox badge={badge}>
          <span
            className="flex items-center justify-center"
            style={{ width: iconSize, height: iconSize, opacity }}
          >
            {icon}
          </span>
        </BadgedBox>
      </span>
      <span
        className="absolute w-max truncate origin-left rtl:origin-right rtl:[--rail-direction:1]"
        style={{
          fontSize: d.ExpandedLabelFontSize,
          lineHeight: "22px",
          opacity,
          maxWidth: labelWidth / scale,
          top: mix(labelTop + labelHeight / 2, height / 2) - 11,
          insetInlineStart: mix(collapsedWidth / 2, labelStart),
          transform: `scale(${scale}) translateX(calc(var(--rail-direction, -1) * ${(1 - progress) * 50}%))`,
        }}
      >
        {label}
      </span>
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
  const target = expanded ? 1 : 0;
  const animated = useFolmeSpring(target, { damping: 1, response: 0.35, precision: 0.001 });
  const progress = showToggle ? Math.max(0, Math.min(1, animated)) : target;
  const width = minWidth + (effectiveExpandedWidth - minWidth) * progress;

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
    <RailExpandedContext.Provider value={{ progress, width, collapsedWidth: minWidth }}>
      <aside
        aria-label="Navigation rail"
        data-window-insets={defaultWindowInsetsPadding ? "true" : "false"}
        style={{
          width,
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
                paddingInlineStart:
                  ((minWidth - 56) / 2) * (1 - progress) +
                  NavigationRailDefaults.ExpandedItemHorizontalMargin * progress,
                marginBottom: NavigationRailDefaults.HeaderSpacing,
              }}
              className="flex justify-start"
            >
              <button
                type="button"
                aria-expanded={expanded}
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
                className="miuix-sink flex cursor-pointer items-center justify-center rounded-full hover:bg-black/[0.05] dark:hover:bg-white/[0.08]"
              >
                <SymbolIcon symbol={Sidebar} size={NavigationRailDefaults.IconSize} />
              </button>
            </div>
          ) : null}

          {header ? (
            <div style={{ marginBottom: NavigationRailDefaults.HeaderSpacing }}>{header}</div>
          ) : null}

          <div className="flex w-full flex-col">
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
