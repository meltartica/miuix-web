import React, { createContext, useContext, useRef, useState } from "react";
import { useSquircleClip } from "../squircle/useSquircle";
import { BadgedBox } from "./Badge";
import { cn } from "../utils/cn";

export type NavigationBarDisplayMode =
  | "IconAndText"
  | "IconOnly"
  | "IconWithSelectedLabel";

export interface NavigationItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: React.ReactNode;
  enabled?: boolean;
}

export interface NavigationBarItemColors {
  unselectedContentColor: string;
  selectedContentColor: string;
}

export const NavigationBarDefaults = {
  ItemHeight: 56,
  IconSize: 26,
  LabelFontSize: 12,
  IconTopPadding: 8,
  BottomPadding: 8,
  SelectedPressedAlpha: 0.5,
  UnselectedPressedAlpha: 0.6,
  UnselectedAlpha: 0.4,
  navigationBarItemColors: (options?: {
    unselectedContentColor?: string;
    selectedContentColor?: string;
  }): NavigationBarItemColors => ({
    unselectedContentColor: options?.unselectedContentColor ?? "var(--miuix-on-surface-container)",
    selectedContentColor: options?.selectedContentColor ?? "var(--miuix-on-surface-container)",
  }),
} as const;

export const FloatingNavigationBarDefaults = {
  HorizontalOutSidePadding: 36,
  ShadowElevation: 1,
  HorizontalPadding: 12,
  ItemSpacing: 12,
  IconSize: 28,
  IconPadding: 10,
  UnselectedAlpha: 0.4,
} as const;

function resolveItemOpacity(selected: boolean, pressed: boolean): number {
  if (pressed) {
    return selected
      ? NavigationBarDefaults.SelectedPressedAlpha
      : NavigationBarDefaults.UnselectedPressedAlpha;
  }
  return selected ? 1 : NavigationBarDefaults.UnselectedAlpha;
}

const NavigationBarModeContext = createContext<NavigationBarDisplayMode>("IconAndText");

export interface NavigationBarItemProps {
  selected: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  enabled?: boolean;
  colors?: NavigationBarItemColors;
  badge?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function NavigationBarItem({
  selected,
  onClick,
  icon,
  label,
  enabled = true,
  colors = NavigationBarDefaults.navigationBarItemColors(),
  badge,
  className,
  style,
}: NavigationBarItemProps) {
  const mode = useContext(NavigationBarModeContext);
  const pointerHandledRef = useRef(false);
  const [pressed, setPressed] = useState(false);
  const isIconOnly = mode === "IconOnly";
  const showText =
    mode === "IconAndText" || (mode === "IconWithSelectedLabel" && selected);
  const baseColor = selected ? colors.selectedContentColor : colors.unselectedContentColor;
  const contentOpacity = resolveItemOpacity(selected, pressed && enabled);

  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      aria-label={isIconOnly ? label : undefined}
      disabled={!enabled}
      onPointerDown={(e) => {
        if (!enabled || e.button !== 0) return;
        setPressed(true);
        pointerHandledRef.current = true;
        onClick();
      }}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onClick={() => {
        if (pointerHandledRef.current) {
          pointerHandledRef.current = false;
          return;
        }
        if (enabled) onClick();
      }}
      style={{ minHeight: NavigationBarDefaults.ItemHeight, ...style }}
      className={cn(
        "relative flex flex-1 flex-col items-center text-[12px] leading-[1.2]",
        isIconOnly ? "justify-center" : "justify-start",
        enabled ? "cursor-pointer" : "cursor-not-allowed",
        selected ? "font-bold" : "font-normal",
        className,
      )}
    >
      <div
        style={{
          paddingTop: isIconOnly ? 0 : NavigationBarDefaults.IconTopPadding,
        }}
        className="flex flex-col items-center"
      >
        <BadgedBox badge={badge}>
          <span
            style={{
              width: NavigationBarDefaults.IconSize,
              height: NavigationBarDefaults.IconSize,
              color: baseColor,
              opacity: contentOpacity,
            }}
            className="flex items-center justify-center transition-opacity duration-150"
          >
            {icon}
          </span>
        </BadgedBox>
        {showText ? (
          <span
            style={{
              color: baseColor,
              opacity: contentOpacity,
            }}
            className="text-center transition-opacity duration-150"
          >
            {label}
          </span>
        ) : null}
      </div>
    </button>
  );
}

export interface NavigationBarProps {
  items?: NavigationItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  mode?: NavigationBarDisplayMode;
  showDivider?: boolean;
  defaultWindowInsetsPadding?: boolean;
  color?: string;
  showLabel?: boolean;
  /** `"bottom"` fixes the bar to the viewport bottom; `"inline"` flows inside its container (e.g. docs previews). */
  placement?: "bottom" | "inline";
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function NavigationBar({
  items,
  selectedId,
  onSelect,
  mode = "IconAndText",
  showDivider = true,
  defaultWindowInsetsPadding = true,
  color = "var(--miuix-surface)",
  showLabel = true,
  placement = "bottom",
  className,
  style,
  children,
}: NavigationBarProps) {
  const effectiveMode: NavigationBarDisplayMode = !showLabel ? "IconOnly" : mode;

  return (
    <NavigationBarModeContext.Provider value={effectiveMode}>
      <nav
        aria-label="Navigation"
        data-window-insets={defaultWindowInsetsPadding ? "true" : "false"}
        style={{ backgroundColor: color, ...style }}
        className={cn(
          placement === "inline"
            ? "relative w-full"
            : "fixed inset-x-0 bottom-0 z-30",
          className,
        )}
      >
        {showDivider ? (
          <div className="h-px w-full bg-[var(--miuix-divider-line)]/65" />
        ) : null}
        <div className="flex w-full items-center justify-between">
          {children ??
            items?.map((item) => (
              <NavigationBarItem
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
      </nav>
    </NavigationBarModeContext.Provider>
  );
}

export interface FloatingNavigationBarItemProps {
  selected: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  enabled?: boolean;
  colors?: NavigationBarItemColors;
  badge?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function FloatingNavigationBarItem({
  selected,
  onClick,
  icon,
  label,
  enabled = true,
  colors = NavigationBarDefaults.navigationBarItemColors(),
  badge,
  className,
  style,
}: FloatingNavigationBarItemProps) {
  const pointerHandledRef = useRef(false);
  const [pressed, setPressed] = useState(false);
  const baseColor = selected ? colors.selectedContentColor : colors.unselectedContentColor;
  const contentOpacity = resolveItemOpacity(selected, pressed && enabled);

  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      aria-label={label}
      disabled={!enabled}
      onPointerDown={(e) => {
        if (!enabled || e.button !== 0) return;
        setPressed(true);
        pointerHandledRef.current = true;
        onClick();
      }}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onClick={() => {
        if (pointerHandledRef.current) {
          pointerHandledRef.current = false;
          return;
        }
        if (enabled) onClick();
      }}
      style={style}
      className={cn(
        "relative flex flex-col items-center justify-center rounded-full",
        enabled ? "cursor-pointer" : "cursor-not-allowed",
        className,
      )}
    >
      <div
        style={{
          padding: FloatingNavigationBarDefaults.IconPadding,
        }}
        className="flex items-center justify-center"
      >
        <BadgedBox badge={badge}>
          <span
            style={{
              width: FloatingNavigationBarDefaults.IconSize,
              height: FloatingNavigationBarDefaults.IconSize,
              color: baseColor,
              opacity: contentOpacity,
            }}
            className="flex items-center justify-center transition-opacity duration-150"
          >
            {icon}
          </span>
        </BadgedBox>
      </div>
    </button>
  );
}

export interface FloatingNavigationBarProps extends NavigationBarProps {
  /** Horizontal alignment alias */
  position?: "center" | "start" | "end";
  horizontalAlignment?: "center" | "start" | "end";
  cornerRadius?: number;
  horizontalOutSidePadding?: number;
  shadowElevation?: number;
}

export function FloatingNavigationBar({
  items,
  selectedId,
  onSelect,
  mode = "IconAndText",
  showLabel = true,
  position,
  horizontalAlignment = "center",
  horizontalOutSidePadding = FloatingNavigationBarDefaults.HorizontalOutSidePadding,
  cornerRadius = 9999,
  shadowElevation = FloatingNavigationBarDefaults.ShadowElevation,
  showDivider = false,
  defaultWindowInsetsPadding = true,
  color = "var(--miuix-surface-container)",
  placement = "bottom",
  className,
  style,
  children,
}: FloatingNavigationBarProps) {
  const effectiveMode: NavigationBarDisplayMode = !showLabel ? "IconOnly" : mode;
  const pillSquircle = useSquircleClip<HTMLDivElement>({ cornerRadius });
  const align = position ?? horizontalAlignment;
  const justifyClass =
    align === "start"
      ? "justify-start"
      : align === "end"
        ? "justify-end"
        : "justify-center";

  return (
    <NavigationBarModeContext.Provider value={effectiveMode}>
      <nav
        aria-label="Floating navigation"
        style={{
          paddingLeft: align === "start" ? horizontalOutSidePadding : 0,
          paddingRight: align === "end" ? horizontalOutSidePadding : 0,
          ...(placement === "inline"
            ? undefined
            : { bottom: defaultWindowInsetsPadding ? 14 : 0 }),
        }}
        className={cn(
          placement === "inline"
            ? "pointer-events-none relative flex w-full"
            : "pointer-events-none fixed inset-x-0 z-30 flex",
          justifyClass,
        )}
      >
        <div
          style={{
            filter:
              shadowElevation > 0
                ? "drop-shadow(0 4px 10px rgba(0, 0, 0, 0.2))"
                : undefined,
          }}
          className="pointer-events-auto"
        >
          <div
            ref={pillSquircle.ref}
            style={{
              backgroundColor: color,
              ...pillSquircle.style,
              minHeight: 52,
              paddingLeft: FloatingNavigationBarDefaults.HorizontalPadding,
              paddingRight: FloatingNavigationBarDefaults.HorizontalPadding,
              gap: FloatingNavigationBarDefaults.ItemSpacing,
              boxShadow: showDivider
                ? "inset 0 0 0 0.75px var(--miuix-divider-line)"
                : undefined,
              ...style,
            }}
            className={cn("flex items-center", className)}
          >
            {children ??
              items?.map((item) => (
                <FloatingNavigationBarItem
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
      </nav>
    </NavigationBarModeContext.Provider>
  );
}
