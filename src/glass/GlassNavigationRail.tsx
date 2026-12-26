import { GlassNavigationIndicator } from "./GlassNavigationIndicator";
import { GlassMotion } from "./GlassMotion";
import { getNavigationDragTargetSprings, navigationDragTarget, navigationDragWidth, navigationIndicatorBounds, type NavigationDragTarget } from "./NavigationDragTarget";
import { NavigationRailInteraction } from "./NavigationRailInteraction";
import React, { createContext, useContext, useState } from "react";
import { useFolmeSpring } from "../anim/folmeSpring";
import { cubicBezierY } from "../nav/NavEasing";
import { BadgeDefaults, BadgedBox } from "../basic/Badge";
import type { NavigationItem } from "../basic/NavigationBar";
import { SymbolIcon } from "../icons/SymbolIcon";
import { TopNavigation } from "../icons/symbols/TopNavigation";
import { SidebarExpand } from "../icons/symbols/SidebarExpand";
import {
  GlassShadowsCss,
  resolveGlassEdgeStroke,
  resolveGlassMaterialStyle,
  scaleGlassShadow,
  type GlassMaterialVariant,
} from "../material/GlassMaterials";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";

export const GlassNavigationRailDefaults = {
  ExpandedWidth: 250,
  Margin: 12,
  CollapsedHeight: 44,
  CollapsedTop: 4,
  MinTopInset: 8,
  ExpandContentDescription: "Expand navigation rail",
  CollapseContentDescription: "Collapse navigation rail",
  material: (isDark = true): GlassMaterialVariant =>
    isDark ? "PuredThinGlassDark" : "PuredThinGlassLight",
  stroke: (isDark = true, alpha = 1) => resolveGlassEdgeStroke("middle", isDark, alpha),
} as const;

function useRailMorph(expanded: boolean) {
  const [value, setValue] = useState(Number(expanded));
  const current = React.useRef(value);
  React.useEffect(() => {
    const from = current.current;
    const target = Number(expanded);
    if (from === target) return;
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const t = (now - start) / 300;
      current.current = from + (target - from) * cubicBezierY(0.4, 0, 0.2, 1, t);
      setValue(current.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [expanded]);
  return value;
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function RailRow({ index, start, width, top, expanded, secondary, children }: {
  index: number;
  start: number;
  width: number;
  top: number;
  expanded: boolean;
  secondary: boolean;
  children: React.ReactNode;
}) {
  const frequency = (expanded ? 26.75 : 21.5) / (1 + 0.03 * index);
  const progress = useFolmeSpring(Number(expanded), {
    damping: 0.97, response: 2 * Math.PI / frequency, precision: 0.001,
  });
  if (secondary && !expanded && progress === 0) return null;
  return (
    <div className="absolute" style={{
      insetInlineStart: mix(start, 12, progress),
      top: mix(3, top, progress),
      width: `calc(${progress * 100}% + ${mix(width, -24, progress)}px)`,
      height: mix(38, 42, progress),
      pointerEvents: secondary && !expanded ? "none" : undefined,
    }}>
      <RailRowContext.Provider value={{ secondary, progress }}>
        {children}
      </RailRowContext.Provider>
    </div>
  );
}

const RailRowContext = createContext({ secondary: false, progress: 1 });

export interface GlassNavigationRailState {
  expanded: boolean;
  setExpanded: (expanded: boolean) => void;
  progress: number;
}

export function rememberGlassNavigationRailState(
  initialExpanded = true,
): GlassNavigationRailState {
  const [expanded, setExpanded] = useState(initialExpanded);
  const progress = useRailMorph(expanded);
  return {
    expanded,
    setExpanded,
    progress,
  };
}

export const useGlassNavigationRailState = rememberGlassNavigationRailState;

const GlassRailExpandedContext = createContext(true);

export interface GlassNavigationRailItemProps {
  selected: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  badge?: NavigationItem["badge"];
  enabled?: boolean;
  className?: string;
}

export function GlassNavigationRailItem({
  selected,
  onClick,
  icon,
  label,
  badge,
  enabled = true,
  className,
}: GlassNavigationRailItemProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const row = useContext(RailRowContext);
  const progress = row.secondary ? 1 : row.progress;
  const contentAlpha = (enabled ? 1 : 0.4) * (row.secondary ? row.progress : 1);
  const expanded = useContext(GlassRailExpandedContext);
  const indicatorBg = isDynamicColor
    ? `color-mix(in srgb, var(--miuix-primary) ${resolvedDark ? "12%" : "6%"}, transparent)`
    : resolvedDark
      ? "rgba(255, 255, 255, 0.12)"
      : "rgba(0, 0, 0, 0.06)";
  const selectedColor = isDynamicColor ? "var(--miuix-primary)" : "var(--miuix-on-surface)";

  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      disabled={!enabled}
      onClick={onClick}
      style={{
        backgroundColor: selected && expanded ? indicatorBg : undefined,
        color: selected ? selectedColor : "var(--miuix-on-surface)",
      }}
      className={cn(
        "relative flex size-full items-center rounded-full text-[16px] font-normal transition-colors",
        enabled ? expanded ? "cursor-pointer hover:bg-black/[0.04] dark:hover:bg-white/[0.06]" : "cursor-pointer" : "cursor-not-allowed",
        className,
      )}
    >
      <span className="absolute start-3 flex size-7 items-center justify-center transition-opacity"
        style={{ opacity: expanded || row.secondary ? contentAlpha : 0, transitionDuration: row.secondary ? "0ms" : expanded ? "200ms" : "120ms" }}>
        {icon}
      </span>
      <span className="absolute truncate active:opacity-60" style={{
        insetInlineStart: `calc(${50 * (1 - progress)}% + ${48 * progress}px)`,
        transform: `translateX(${-50 * (1 - progress)}%)`,
        maxWidth: `calc(100% - ${60 * progress}px)`,
        opacity: contentAlpha,
      }}>{label}</span>
      {badge != null && (
        <span className="absolute" style={{ insetInlineEnd: `calc(${100 * progress}% + ${mix(12, -40, progress)}px)`, top: 8 }}>
          <BadgedBox badge={badge}><span /></BadgedBox>
        </span>
      )}
    </button>
  );
}

export interface GlassNavigationRailProps {
  items?: NavigationItem[];
  secondaryItems?: NavigationItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  state?: GlassNavigationRailState;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  expandable?: boolean;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  minWidth?: number;
  expandedWidth?: number;
  material?: GlassMaterialVariant;
  stroke?: string | null;
  shadow?: string | null;
  alpha?: number;
  className?: string;
  children?: React.ReactNode;
}

export function GlassNavigationRail({
  items,
  secondaryItems,
  selectedId,
  onSelect,
  state,
  expanded: controlledExpanded,
  defaultExpanded = true,
  onExpandedChange,
  expandable = true,
  header,
  footer,
  expandedWidth = GlassNavigationRailDefaults.ExpandedWidth,
  material,
  stroke,
  shadow,
  alpha = 1,
  className,
  children,
}: GlassNavigationRailProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const [uncontrolledExpanded, setUncontrolledExpanded] = useState(defaultExpanded);
  const expanded = state?.expanded ?? controlledExpanded ?? uncontrolledExpanded;
  const animatedProgress = useRailMorph(state ? false : expanded);
  const progress = state ? state.progress : animatedProgress;
  const radius = 22 - 2 * Math.max(0, Math.min(1, progress));

  const mat = resolveGlassMaterialStyle(material, {
    resolvedDark,
    isDynamicColor,
    alpha,
    defaultPreset: "puredThin",
  });
  const resolvedStroke =
    stroke === null ? undefined : (stroke ?? resolveGlassEdgeStroke("middle", resolvedDark, alpha));
  const resolvedShadow =
    shadow === null ? undefined : scaleGlassShadow(shadow ?? GlassShadowsCss.Float, alpha);
  const combinedShadow = [resolvedStroke !== "none" ? resolvedStroke : undefined, resolvedShadow]
    .filter(Boolean)
    .join(", ");

  const toggle = () => {
    const next = !expanded;
    if (state) state.setExpanded(next);
    else if (controlledExpanded === undefined) setUncontrolledExpanded(next);
    onExpandedChange?.(next);
  };

  const host = React.useRef<HTMLDivElement>(null);
  const panel = React.useRef<HTMLDivElement>(null);
  const press = React.useRef<{ id: number; x: number; y: number; horizontal: boolean; index: number; position: number; grab: number; lastX: number; dragging: boolean; rtl: boolean } | null>(null);
  const [pressed, setPressed] = useState<number>();
  const [drag, setDrag] = useState<NavigationDragTarget>();
  const suppressClick = React.useRef(false);
  const cancelPress = () => {
    press.current = null;
    setPressed(undefined);
    setDrag(undefined);
  };
  const primary = children != null ? React.Children.toArray(children) : (items ?? []).map(renderItem);
  const labels = primary.map(child => React.isValidElement<GlassNavigationRailItemProps>(child) ? child.props.label : "");
  const [sizes, setSizes] = useState({ width: 0, headerHeight: 0, slots: [] as number[] });
  const labelKey = JSON.stringify(labels);
  React.useLayoutEffect(() => {
    const root = host.current;
    if (!root) return;
    const probes = Array.from(root.querySelectorAll<HTMLElement>("[data-rail-label]"));
    const measure = () => setSizes({
      width: root.clientWidth,
      headerHeight: root.querySelector<HTMLElement>("[data-rail-header]")?.offsetHeight ?? 0,
      slots: probes.map(el => el.offsetWidth),
    });
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    probes.forEach(el => observer.observe(el));
    const heading = root.querySelector<HTMLElement>("[data-rail-header]");
    if (heading) observer.observe(heading);
    measure();
    return () => observer.disconnect();
  }, [labelKey, Boolean(header)]);
  React.useLayoutEffect(() => {
    if (!expanded && panel.current) panel.current.scrollTop = 0;
  }, [expanded]);

  const target = Number(expanded);
  const height = useFolmeSpring(target, {
    damping: expanded ? 0.83 : 0.97,
    response: 2 * Math.PI / (expanded ? Math.sqrt(220) : 21.5),
  });
  const rebound = useFolmeSpring(target, { damping: 0.8, response: 2 * Math.PI / Math.sqrt(200) });
  const toggleAlpha = useFolmeSpring(target, { damping: 1, response: 0.3 });
  const leading = expandable ? 52 : 8;
  const slots = primary.map((child, i) => (sizes.slots[i] ?? 0) + 34 +
    (React.isValidElement<GlassNavigationRailItemProps>(child) && child.props.badge != null ? 2 * BadgeDefaults.LargeSize : 0));
  const total = slots.reduce((a, b) => a + b, 0);
  const capsule = Math.min(leading + total + 3, Math.max(192, sizes.width - 162), sizes.width);
  const ratio = Math.max(0, capsule - leading - 3) / (total || 1);
  const widths = slots.map(width => width * ratio);
  const interaction = new NavigationRailInteraction(widths, leading, 3);
  const selected = primary.findIndex(child =>
    React.isValidElement<GlassNavigationRailItemProps>(child) && child.props.selected);
  const active = pressed ?? selected;
  const slotStart = (index: number) => leading + widths.slice(0, index).reduce((a, b) => a + b, 0);
  const left = slotStart(Math.max(active, 0));
  const right = left + (widths[active] ?? 0);
  const previous = React.useRef(left);
  const springs = drag ? getNavigationDragTargetSprings(drag) : {
    leftSpring: GlassMotion.edgeSpring(left <= previous.current),
    rightSpring: GlassMotion.edgeSpring(left > previous.current),
  };
  const animatedLeft = useFolmeSpring(drag?.left ?? left, springs.leftSpring);
  const animatedRight = useFolmeSpring(drag?.right ?? right, springs.rightSpring);
  React.useLayoutEffect(() => { previous.current = animatedLeft; }, [animatedLeft]);
  const bounds = navigationIndicatorBounds(animatedLeft, animatedRight, capsule, leading, 3);

  function advance(event: React.PointerEvent<HTMLDivElement>) {
    const down = press.current;
    if (!down || down.id !== event.pointerId || !widths.length) return;
    const dx = Math.abs(event.clientX - down.x);
    const dy = Math.abs(event.clientY - down.y);
    if (!down.dragging && Math.max(dx, dy) > 8) {
      suppressClick.current = true;
      if (!down.horizontal || dy > dx) return cancelPress();
      down.dragging = true;
    }
    if (!down.horizontal) return;
    const tab = event.currentTarget.querySelectorAll('[role="tab"]')[down.index];
    if (!tab) return cancelPress();
    const scale = widths[down.index] / Math.max(1, tab.getBoundingClientRect().width);
    const delta = (event.clientX - down.lastX) * scale * (down.rtl ? -1 : 1);
    down.lastX = event.clientX;
    down.position += delta;
    const index = interaction.indexAtPosition(down.position);
    if (down.dragging && delta !== 0) {
      setDrag(navigationDragTarget(down.position - down.grab,
        navigationDragWidth(down.position - leading, widths), leading - 3,
        capsule, delta, index !== down.index));
      down.index = index;
      setPressed(index);
    }
    return index;
  }

  const rowTop = (expandable ? 64 : 12) + sizes.headerHeight;
  const dividerTop = rowTop + 46 * primary.length;
  const settled = expanded && height === 1 && progress === 1;
  // Avoid rebuilding the SVG blend surface on every resize. Keep native blur during motion.
  const moving = height !== target || progress !== target || (!expanded && rebound !== 0);
  const movingGlass = moving && mat.isSvgFilter;
  const filter = movingGlass
    ? `blur(${mat.blurPx * Math.min(1, alpha)}px) brightness(${mat.brightness}) saturate(${mat.saturate}%)`
    : mat.backdropFilter;
  let start = leading;
  let lastStart = start;
  let lastWidth = 0;

  function renderItem(item: NavigationItem) {
    return <GlassNavigationRailItem key={item.id} selected={item.id === selectedId}
      onClick={() => onSelect?.(item.id)} icon={item.icon} label={item.label}
      badge={item.badge} enabled={item.enabled} />;
  }

  return (
    <GlassRailExpandedContext.Provider value={expanded}>
      <div ref={host} className={cn("pointer-events-none relative size-full", className)}>
        <div aria-hidden className="invisible absolute flex w-max whitespace-nowrap text-[16px] font-normal">
          {labels.map((label, i) => <span key={i} data-rail-label>{label}</span>)}
        </div>
        <aside
          aria-label="Glass navigation rail"
          data-miuix-glass-blur="true"
          data-miuix-glass-rail="true"
          className="pointer-events-auto absolute top-3 overflow-hidden"
          style={{
            insetInlineStart: mix((sizes.width - capsule) / 2, 12, expanded ? progress : rebound),
            width: mix(capsule, expandedWidth, progress),
            height: `calc(${height * 100}% + ${mix(44, -24, height)}px)`,
            borderRadius: radius,
            backgroundColor: movingGlass ? mat.cssFallbackBg : mat.backgroundColor,
            backdropFilter: filter,
            WebkitBackdropFilter: filter,
            boxShadow: combinedShadow || "none",
          }}
        >
          {header && <div data-rail-header className="absolute w-full pb-2" style={{ top: expandable ? 64 : 12, visibility: settled ? "visible" : "hidden" }}>{header}</div>}
          <div ref={panel} role="tablist" aria-orientation={expanded ? "vertical" : "horizontal"}
            className="absolute inset-0 overflow-x-hidden overscroll-contain touch-pan-y no-scrollbar"
            onPointerDown={event => {
              if (!event.isPrimary || event.button !== 0) return;
              suppressClick.current = false;
              const tab = (event.target as Element).closest<HTMLButtonElement>('[role="tab"]');
              if (!tab || tab.disabled) return;
              const index = Array.from(event.currentTarget.querySelectorAll('[role="tab"]')).indexOf(tab);
              if (index < 0 || index >= widths.length) return;
              const rect = tab.getBoundingClientRect();
              const rtl = getComputedStyle(tab).direction === "rtl";
              const grab = (rtl ? rect.right - event.clientX : event.clientX - rect.left)
                * widths[index] / Math.max(1, rect.width);
              press.current = { id: event.pointerId, x: event.clientX, y: event.clientY,
                horizontal: !expanded, index, grab, position: slotStart(index) + grab,
                lastX: event.clientX, dragging: false, rtl };
              tab.setPointerCapture(event.pointerId);
              if (!expanded) setPressed(index);
            }}
            onPointerMove={advance}
            onPointerCancel={cancelPress}
            onLostPointerCapture={cancelPress}
            onPointerUp={event => {
              if (press.current?.id !== event.pointerId) return;
              const index = advance(event);
              if (index !== undefined) {
                suppressClick.current = true;
                const child = primary[index];
                if (React.isValidElement<GlassNavigationRailItemProps>(child) && child.props.enabled !== false) {
                  child.props.onClick?.();
                }
              }
              cancelPress();
            }}
            onClickCapture={event => {
              if (suppressClick.current && event.detail > 0) event.stopPropagation();
            }}
            style={{ overflowY: settled ? "auto" : "hidden", clipPath: `inset(${(rowTop - 4) * progress}px 0 0)` }}>
            {!expanded && active >= 0 && (
              <GlassNavigationIndicator pressed={pressed !== undefined} height={38}
                className="pointer-events-none absolute"
                style={{
                  insetInlineStart: mix(bounds.start, 12, progress),
                  top: mix(3, rowTop + 46 * active, progress),
                  width: `calc(${progress * 100}% + ${mix(bounds.end - bounds.start, -24, progress)}px)`,
                  height: mix(38, 42, progress),
                }} />
            )}
            {primary.map((child, i) => {
              lastStart = start;
              lastWidth = slots[i] * ratio;
              start += lastWidth;
              return <RailRow key={i} index={i} start={lastStart} width={lastWidth} top={rowTop + 46 * i}
                expanded={expanded} secondary={false}>{child}</RailRow>;
            })}
            {!!secondaryItems?.length && (
              <RailRow index={primary.length} start={lastStart} width={lastWidth} top={dividerTop}
                expanded={expanded} secondary>
                <div className="mx-3 mt-2 h-[0.5px] bg-[var(--miuix-divider-line)]" style={{ opacity: progress }} />
              </RailRow>
            )}
            {secondaryItems?.map((item, i) => (
              <RailRow key={item.id} index={primary.length + 1 + i} start={lastStart} width={lastWidth}
                top={dividerTop + 17 + 46 * i} expanded={expanded} secondary>
                {renderItem(item)}
              </RailRow>
            ))}
            {settled && <div className="absolute w-full pb-3" style={{
              top: dividerTop + (secondaryItems?.length ? 17 + 46 * secondaryItems.length : 0),
            }}>{footer}</div>}
          </div>
          {expandable && (
            <button type="button" onClick={toggle}
              aria-label={expanded ? GlassNavigationRailDefaults.CollapseContentDescription : GlassNavigationRailDefaults.ExpandContentDescription}
              className="absolute grid size-11 cursor-pointer place-items-center rounded-full text-[var(--miuix-on-surface)] hover:bg-black/[0.05] active:scale-95 dark:hover:bg-white/[0.08]"
              style={{ insetInlineStart: mix(6, 16, progress), top: 12 * progress }}>
              <span className="absolute" style={{ opacity: toggleAlpha }}><SymbolIcon symbol={TopNavigation} size={28} /></span>
              <span className="absolute" style={{ opacity: 1 - toggleAlpha }}><SymbolIcon symbol={SidebarExpand} size={28} /></span>
            </button>
          )}
        </aside>
      </div>
    </GlassRailExpandedContext.Provider>
  );
}
