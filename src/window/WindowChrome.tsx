// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// Mirrors `miuix-window` (`MiuixWindow.kt`, `MiuixDialogWindow.kt`, `MiuixCaptionBar.kt`,
// `MiuixWindowInfo.kt`, `MiuixWindowProperties.kt`, `MiuixWindowBackgroundType.kt`,
// `WindowDraggableArea.kt`, `WindowResizeEdge.kt`, `basic/CaptionButton*.kt`).

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { cn } from "../utils/cn";

export type MiuixWindowPlatform = "windows" | "macos" | "linux";

export type CaptionButtonsAlign = "Start" | "End";

export const CaptionButtonsAlign = {
  Start: "Start" as const,
  End: "End" as const,
};

export type MiuixWindowBackgroundType =
  | "None"
  | "Mica"
  | "Acrylic"
  | "MicaAlt"
  | "Vibrancy";

export const MiuixWindowBackgroundType = {
  None: "None" as const,
  Mica: "Mica" as const,
  Acrylic: "Acrylic" as const,
  MicaAlt: "MicaAlt" as const,
  Vibrancy: "Vibrancy" as const,
};

export function isWindowBackgroundSupported(type: MiuixWindowBackgroundType): boolean {
  if (type === "None") return true;
  if (typeof CSS === "undefined" || typeof CSS.supports !== "function") return false;
  return (
    CSS.supports("backdrop-filter", "blur(1px)") ||
    CSS.supports("-webkit-backdrop-filter", "blur(1px)")
  );
}

export type WindowResizeEdge =
  | "None"
  | "Left"
  | "Top"
  | "Right"
  | "Bottom"
  | "TopLeft"
  | "TopRight"
  | "BottomLeft"
  | "BottomRight";

export const WindowResizeEdge = {
  None: "None" as const,
  Left: "Left" as const,
  Top: "Top" as const,
  Right: "Right" as const,
  Bottom: "Bottom" as const,
  TopLeft: "TopLeft" as const,
  TopRight: "TopRight" as const,
  BottomLeft: "BottomLeft" as const,
  BottomRight: "BottomRight" as const,
};

/** Upstream `MiuixCaptionButtonWidth = 46.dp` (`MiuixCaptionButton.kt:37`). */
export const MiuixCaptionButtonWidth = 46;

/** Upstream `defaultCaptionBarHeight()` (`MiuixWindowProperties.kt:16-19`). */
export function defaultCaptionBarHeight(platform: MiuixWindowPlatform = "windows"): number {
  return platform === "macos" ? 40 : 32;
}

export interface MiuixWindowInfo {
  readonly captionBarHeight: number;
  readonly captionButtonsAlign: CaptionButtonsAlign;
  readonly captionButtonsFullWidth: number;
}

const DEFAULT_WINDOW_INFO: MiuixWindowInfo = Object.freeze({
  captionBarHeight: 32,
  captionButtonsAlign: "End",
  captionButtonsFullWidth: 0,
});

export const MiuixWindowInfoContext = createContext<MiuixWindowInfo>(DEFAULT_WINDOW_INFO);

export function useMiuixWindowInfo(): MiuixWindowInfo {
  return useContext(MiuixWindowInfoContext);
}

export interface MiuixWindowProperties {
  readonly minWidth: number;
  readonly minHeight: number;
  readonly captionBarHeight: number;
  readonly captionButtonsVisible: boolean;
  readonly captionButtonHeight: number;
  readonly captionButtonIsDarkTheme?: boolean;
  readonly backgroundType: MiuixWindowBackgroundType;
  readonly backgroundIsDarkTheme?: boolean;
  readonly extraDisplayScale: number;
  readonly extraFontScale: number;
  readonly minimizeButtonEnabled: boolean;
  readonly maximizeOrRestoreButtonEnabled: boolean;
  readonly moveable: boolean;
}

export const MiuixWindowPropertiesDefaults = {
  create: (
    platform: MiuixWindowPlatform = "windows",
    overrides?: Partial<MiuixWindowProperties>,
  ): MiuixWindowProperties => {
    const barH = overrides?.captionBarHeight ?? defaultCaptionBarHeight(platform);
    return {
      minWidth: overrides?.minWidth ?? 320,
      minHeight: overrides?.minHeight ?? 200,
      captionBarHeight: barH,
      captionButtonsVisible: overrides?.captionButtonsVisible ?? true,
      captionButtonHeight: Math.min(overrides?.captionButtonHeight ?? barH, barH),
      captionButtonIsDarkTheme: overrides?.captionButtonIsDarkTheme,
      backgroundType: overrides?.backgroundType ?? "None",
      backgroundIsDarkTheme: overrides?.backgroundIsDarkTheme,
      extraDisplayScale: overrides?.extraDisplayScale ?? 1,
      extraFontScale: overrides?.extraFontScale ?? 1,
      minimizeButtonEnabled: overrides?.minimizeButtonEnabled ?? true,
      maximizeOrRestoreButtonEnabled: overrides?.maximizeOrRestoreButtonEnabled ?? true,
      moveable: overrides?.moveable ?? true,
    };
  },
} as const;

export const MiuixWindowPropertiesContext = createContext<MiuixWindowProperties>(
  MiuixWindowPropertiesDefaults.create("windows"),
);

export function useMiuixWindowProperties(): MiuixWindowProperties {
  return useContext(MiuixWindowPropertiesContext);
}

export interface WindowStateValue {
  readonly isActive: boolean;
  readonly isMaximized: boolean;
  readonly isFullscreen: boolean;
  readonly isMinimized: boolean;
  readonly resizable: boolean;
  readonly platform: MiuixWindowPlatform;
  readonly isDialog: boolean;
  readonly toggleMaximize?: () => void;
  readonly minimize?: () => void;
  readonly close?: () => void;
}

const DEFAULT_WINDOW_STATE: WindowStateValue = Object.freeze({
  isActive: true,
  isMaximized: false,
  isFullscreen: false,
  isMinimized: false,
  resizable: true,
  platform: "windows",
  isDialog: false,
});

export const WindowStateContext = createContext<WindowStateValue>(DEFAULT_WINDOW_STATE);

export function useWindowState(): WindowStateValue {
  return useContext(WindowStateContext);
}

export interface WindowComponentFrame {
  readonly insets: {
    readonly top: number;
    readonly right: number;
    readonly bottom: number;
    readonly left: number;
  };
  readonly topCornerRadius: number;
  readonly bottomCornerRadius: number;
}

const DEFAULT_COMPONENT_FRAME: WindowComponentFrame = Object.freeze({
  insets: { top: 0, right: 0, bottom: 0, left: 0 },
  topCornerRadius: 0,
  bottomCornerRadius: 0,
});

export const WindowComponentFrameContext =
  createContext<WindowComponentFrame>(DEFAULT_COMPONENT_FRAME);

export function useWindowComponentFrame(): WindowComponentFrame {
  return useContext(WindowComponentFrameContext);
}

export interface WindowControlsOverlayRect {
  readonly visible: boolean;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/**
 * Reads Chromium PWA `navigator.windowControlsOverlay` geometry when running as an installed
 * desktop web app with `display_override: ["window-controls-overlay"]`.
 */
export function useWindowControlsOverlay(): WindowControlsOverlayRect {
  const [rect, setRect] = useState<WindowControlsOverlayRect>({
    visible: false,
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });

  useEffect(() => {
    if (typeof navigator === "undefined") return;
    const wco = (navigator as unknown as {
      windowControlsOverlay?: {
        visible: boolean;
        getTitlebarAreaRect: () => DOMRect;
        addEventListener: (type: string, fn: () => void) => void;
        removeEventListener: (type: string, fn: () => void) => void;
      };
    }).windowControlsOverlay;
    if (!wco) return;
    const update = () => {
      const r = wco.getTitlebarAreaRect();
      setRect({
        visible: Boolean(wco.visible),
        x: r.x,
        y: r.y,
        width: r.width,
        height: r.height,
      });
    };
    update();
    wco.addEventListener("geometrychange", update);
    return () => wco.removeEventListener("geometrychange", update);
  }, []);

  return rect;
}

const NO_DRAG_STYLE = { WebkitAppRegion: "no-drag" } as React.CSSProperties;
const DRAG_STYLE = { WebkitAppRegion: "drag" } as React.CSSProperties;

export interface MiuixCaptionButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  height?: number;
  isClose?: boolean;
  isDarkTheme?: boolean;
  enabled?: boolean;
}

/**
 * Exact Windows/Linux caption button (`46px × captionButtonHeight`, sharp corners,
 * upstream ink `#1F1F1F`/`#FFFFFF`, Close hover `#E53935` / active `#C62828`).
 */
export function MiuixCaptionButton({
  height = 32,
  isClose = false,
  isDarkTheme,
  enabled = true,
  disabled,
  className,
  style,
  children,
  ...rest
}: MiuixCaptionButtonProps) {
  const isDisabled = disabled ?? !enabled;
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const isDark =
    isDarkTheme ??
    (typeof document !== "undefined" &&
      (document.documentElement.classList.contains("dark") ||
        document.documentElement.dataset.miuixTheme === "dark"));

  let bg = "transparent";
  let fg = isDark ? "#FFFFFF" : "#1F1F1F";
  if (!isDisabled) {
    if (isClose) {
      if (pressed) {
        bg = "#C62828";
        fg = "#FFFFFF";
      } else if (hovered) {
        bg = "#E53935";
        fg = "#FFFFFF";
      }
    } else if (pressed) {
      bg = isDark ? "rgba(255, 255, 255, 0.16)" : "rgba(0, 0, 0, 0.12)";
    } else if (hovered) {
      bg = isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.06)";
    }
  } else {
    fg = isDark ? "rgba(255, 255, 255, 0.38)" : "rgba(0, 0, 0, 0.38)";
  }

  return (
    <button
      type="button"
      disabled={isDisabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onPointerDown={() => !isDisabled && setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      style={{
        ...NO_DRAG_STYLE,
        width: MiuixCaptionButtonWidth,
        height,
        backgroundColor: bg,
        color: fg,
        ...style,
      }}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-none transition-colors duration-100",
        isDisabled ? "cursor-default" : "cursor-pointer",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export function MiuixCaptionButtonMinimize({
  strokeWidth = 1,
  ...rest
}: MiuixCaptionButtonProps & { strokeWidth?: number }) {
  return (
    <MiuixCaptionButton aria-label="Minimize" {...rest}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <line x1="3" y1="8" x2="13" y2="8" stroke="currentColor" strokeWidth={strokeWidth} />
      </svg>
    </MiuixCaptionButton>
  );
}

export function MiuixCaptionButtonMaximize({
  maximized = false,
  strokeWidth = 1,
  ...rest
}: MiuixCaptionButtonProps & { maximized?: boolean; strokeWidth?: number }) {
  return (
    <MiuixCaptionButton aria-label={maximized ? "Restore" : "Maximize"} {...rest}>
      {maximized ? (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M5.5 5.5V3.5H12.5V10.5H10.5"
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          <rect
            x="3.5"
            y="5.5"
            width="7"
            height="7"
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="9"
            height="9"
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
        </svg>
      )}
    </MiuixCaptionButton>
  );
}

export function MiuixCaptionButtonClose({
  strokeWidth = 1,
  ...rest
}: MiuixCaptionButtonProps & { strokeWidth?: number }) {
  return (
    <MiuixCaptionButton aria-label="Close" isClose {...rest}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M4 4L12 12M12 4L4 12"
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
      </svg>
    </MiuixCaptionButton>
  );
}

export interface WindowDraggableAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  moveable?: boolean;
  onDoubleClickMaximize?: () => void;
}

/**
 * Draggable titlebar region applying `-webkit-app-region: drag` and double-click maximize.
 */
export function WindowDraggableArea({
  moveable,
  onDoubleClickMaximize,
  onDoubleClick,
  style,
  className,
  children,
  ...rest
}: WindowDraggableAreaProps) {
  const props = useMiuixWindowProperties();
  const winState = useWindowState();
  const canDrag = moveable ?? props.moveable;

  return (
    <div
      style={{
        ...(canDrag ? DRAG_STYLE : NO_DRAG_STYLE),
        ...style,
      }}
      onDoubleClick={(e) => {
        onDoubleClick?.(e);
        if (
          !e.defaultPrevented &&
          !winState.isDialog &&
          winState.resizable &&
          props.maximizeOrRestoreButtonEnabled
        ) {
          (onDoubleClickMaximize ?? winState.toggleMaximize)?.();
        }
      }}
      className={cn("select-none", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface MiuixCaptionBarProps {
  color?: string;
  contentColor?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * Upstream-faithful transparent caption bar slot container reserving `captionButtonsFullWidth`
 * padding from `MiuixWindowInfoContext`. Collapses when `captionBarHeight <= 0`.
 */
export function MiuixCaptionBar({
  color = "transparent",
  contentColor,
  className,
  style,
  children,
}: MiuixCaptionBarProps) {
  const info = useMiuixWindowInfo();
  if (info.captionBarHeight <= 0) return null;

  return (
    <div
      style={{
        height: info.captionBarHeight,
        backgroundColor: color,
        color: contentColor,
        paddingLeft: info.captionButtonsAlign === "Start" ? info.captionButtonsFullWidth : 0,
        paddingRight: info.captionButtonsAlign === "End" ? info.captionButtonsFullWidth : 0,
        ...style,
      }}
      className={cn("flex w-full shrink-0 items-center", className)}
    >
      {children}
    </div>
  );
}

export interface WindowCaptionBarProps {
  title?: string;
  subtitle?: string;
  platform?: MiuixWindowPlatform;
  linuxStyle?: "gnome" | "kde";
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  color?: string;
  showDivider?: boolean;
  height?: number;
  maximized?: boolean;
  isActive?: boolean;
  isDialog?: boolean;
  minimizeButtonEnabled?: boolean;
  maximizeOrRestoreButtonEnabled?: boolean;
  resizable?: boolean;
  captionButtonIsDarkTheme?: boolean;
  captionButtonsAlign?: CaptionButtonsAlign;
  captionButtonsVisible?: boolean;
  draggable?: boolean;
  onMinimize?: () => void;
  onMaximize?: () => void;
  onClose?: () => void;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function WindowCaptionBar({
  title,
  subtitle,
  platform,
  linuxStyle = "kde",
  leading,
  trailing,
  color = "transparent",
  showDivider = false,
  height,
  maximized,
  isActive,
  isDialog,
  minimizeButtonEnabled,
  maximizeOrRestoreButtonEnabled,
  resizable,
  captionButtonIsDarkTheme,
  captionButtonsAlign,
  captionButtonsVisible,
  draggable = true,
  onMinimize,
  onMaximize,
  onClose,
  className,
  style,
  children,
}: WindowCaptionBarProps) {
  const winState = useWindowState();
  const props = useMiuixWindowProperties();
  const [macGroupHovered, setMacGroupHovered] = useState(false);

  const resolvedPlatform = platform ?? winState.platform;
  const resolvedHeight = height ?? defaultCaptionBarHeight(resolvedPlatform);
  const resolvedMaximized = maximized ?? winState.isMaximized;
  const resolvedActive = isActive ?? winState.isActive;
  const resolvedDialog = isDialog ?? winState.isDialog;
  const resolvedResizable = resizable ?? winState.resizable;
  const resolvedMinEnabled = minimizeButtonEnabled ?? props.minimizeButtonEnabled;
  const resolvedMaxEnabled =
    (maximizeOrRestoreButtonEnabled ?? props.maximizeOrRestoreButtonEnabled) &&
    resolvedResizable &&
    !winState.isFullscreen &&
    !resolvedDialog;
  const resolvedVisible = captionButtonsVisible ?? props.captionButtonsVisible;
  const resolvedDarkOverride = captionButtonIsDarkTheme ?? props.captionButtonIsDarkTheme;
  const resolvedAlign: CaptionButtonsAlign =
    captionButtonsAlign ?? (resolvedPlatform === "macos" ? "Start" : "End");
  const strokeWidth = resolvedPlatform === "linux" && linuxStyle === "kde" ? 1.2 : 1;

  const handleMin = onMinimize ?? winState.minimize;
  const handleMax = onMaximize ?? winState.toggleMaximize;
  const handleClose = onClose ?? winState.close;

  if (winState.isFullscreen || resolvedHeight <= 0) return null;

  const macControls = (
    <div
      style={{ ...NO_DRAG_STYLE, paddingLeft: 16, paddingRight: 12, gap: 8 }}
      onMouseEnter={() => setMacGroupHovered(true)}
      onMouseLeave={() => setMacGroupHovered(false)}
      className="flex shrink-0 items-center"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={handleClose}
        style={{
          width: 14,
          height: 14,
          backgroundColor: resolvedActive ? "#FF5F57" : "rgba(142, 142, 147, 0.55)",
          boxShadow: "inset 0 0 0 0.5px rgba(0, 0, 0, 0.14)",
        }}
        className="flex items-center justify-center rounded-full active:brightness-75 cursor-pointer"
      >
        {macGroupHovered ? (
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
            <path d="M2 2L6 6M6 2L2 6" stroke="rgba(0,0,0,0.6)" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        ) : null}
      </button>
      {!resolvedDialog ? (
        <>
          <button
            type="button"
            aria-label="Minimize"
            disabled={!resolvedMinEnabled}
            onClick={handleMin}
            style={{
              width: 14,
              height: 14,
              backgroundColor:
                resolvedActive && resolvedMinEnabled ? "#FEBC2E" : "rgba(142, 142, 147, 0.55)",
              boxShadow: "inset 0 0 0 0.5px rgba(0, 0, 0, 0.14)",
            }}
            className={cn(
              "flex items-center justify-center rounded-full active:brightness-75",
              resolvedMinEnabled ? "cursor-pointer" : "opacity-50 cursor-default",
            )}
          >
            {macGroupHovered && resolvedMinEnabled ? (
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
                <line x1="1.5" y1="4" x2="6.5" y2="4" stroke="rgba(0,0,0,0.6)" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            ) : null}
          </button>
          <button
            type="button"
            aria-label={resolvedMaximized ? "Restore" : "Maximize"}
            disabled={!resolvedMaxEnabled}
            onClick={handleMax}
            style={{
              width: 14,
              height: 14,
              backgroundColor:
                resolvedActive && resolvedMaxEnabled ? "#28C840" : "rgba(142, 142, 147, 0.55)",
              boxShadow: "inset 0 0 0 0.5px rgba(0, 0, 0, 0.14)",
            }}
            className={cn(
              "flex items-center justify-center rounded-full active:brightness-75",
              resolvedMaxEnabled ? "cursor-pointer" : "opacity-50 cursor-default",
            )}
          >
            {macGroupHovered && resolvedMaxEnabled ? (
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
                <path d="M4 1.5V6.5M1.5 4H6.5" stroke="rgba(0,0,0,0.6)" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            ) : null}
          </button>
        </>
      ) : null}
    </div>
  );

  const rectControls = (
    <div className="flex shrink-0 items-center" style={NO_DRAG_STYLE}>
      {!resolvedDialog ? (
        <>
          <MiuixCaptionButtonMinimize
            height={resolvedHeight}
            isDarkTheme={resolvedDarkOverride}
            enabled={resolvedMinEnabled}
            strokeWidth={strokeWidth}
            onClick={handleMin}
          />
          <MiuixCaptionButtonMaximize
            height={resolvedHeight}
            maximized={resolvedMaximized}
            isDarkTheme={resolvedDarkOverride}
            enabled={resolvedMaxEnabled}
            strokeWidth={strokeWidth}
            onClick={handleMax}
          />
        </>
      ) : null}
      <MiuixCaptionButtonClose
        height={resolvedHeight}
        isDarkTheme={resolvedDarkOverride}
        strokeWidth={strokeWidth}
        onClick={handleClose}
      />
    </div>
  );

  const controls = resolvedVisible
    ? resolvedPlatform === "macos"
      ? macControls
      : rectControls
    : null;

  return (
    <WindowDraggableArea
      moveable={draggable}
      onDoubleClickMaximize={handleMax}
      style={{
        height: resolvedHeight,
        backgroundColor: color,
        ...style,
      }}
      className={cn(
        "flex w-full shrink-0 items-center justify-between",
        showDivider && "border-b border-[var(--miuix-divider-line)]/60",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3 pl-3">
        {resolvedAlign === "Start" ? (
          <div className="-ml-3 flex items-center">{controls}</div>
        ) : null}
        {leading ? <div style={NO_DRAG_STYLE}>{leading}</div> : null}
        {children ?? (
          title ? (
            <div className="flex min-w-0 items-baseline gap-2">
              <span className="truncate text-[13px] font-medium text-[var(--miuix-on-surface)]">
                {title}
              </span>
              {subtitle ? (
                <span className="truncate text-[12px] text-[var(--miuix-on-surface-variant-summary)]">
                  {subtitle}
                </span>
              ) : null}
            </div>
          ) : null
        )}
      </div>
      <div className="flex shrink-0 items-center">
        {trailing ? <div style={NO_DRAG_STYLE} className="pr-2">{trailing}</div> : null}
        {resolvedAlign === "End" ? controls : null}
      </div>
    </WindowDraggableArea>
  );
}

const RESIZE_CURSORS: Record<Exclude<WindowResizeEdge, "None">, string> = {
  Left: "ew-resize",
  Right: "ew-resize",
  Top: "ns-resize",
  Bottom: "ns-resize",
  TopLeft: "nwse-resize",
  BottomRight: "nwse-resize",
  TopRight: "nesw-resize",
  BottomLeft: "nesw-resize",
};

function getBackgroundStyle(type: MiuixWindowBackgroundType): React.CSSProperties {
  switch (type) {
    case "Mica":
      return {
        backgroundColor: "color-mix(in srgb, var(--miuix-surface) 82%, transparent)",
        backdropFilter: "blur(40px) saturate(125%)",
        WebkitBackdropFilter: "blur(40px) saturate(125%)",
      };
    case "MicaAlt":
      return {
        backgroundColor: "color-mix(in srgb, var(--miuix-surface-container) 78%, transparent)",
        backdropFilter: "blur(48px) saturate(135%)",
        WebkitBackdropFilter: "blur(48px) saturate(135%)",
      };
    case "Acrylic":
      return {
        backgroundColor: "color-mix(in srgb, var(--miuix-surface) 68%, transparent)",
        backdropFilter: "blur(30px) saturate(150%)",
        WebkitBackdropFilter: "blur(30px) saturate(150%)",
      };
    case "Vibrancy":
      return {
        backgroundColor: "color-mix(in srgb, var(--miuix-surface) 62%, transparent)",
        backdropFilter: "blur(28px) saturate(170%)",
        WebkitBackdropFilter: "blur(28px) saturate(170%)",
      };
    case "None":
    default:
      return {
        backgroundColor: "var(--miuix-surface)",
      };
  }
}

export interface DesktopWindowProps {
  title?: string;
  subtitle?: string;
  platform?: MiuixWindowPlatform;
  captionBar?: React.ReactNode;
  backgroundType?: MiuixWindowBackgroundType;
  cornerRadius?: number;
  isActive?: boolean;
  isMaximized?: boolean;
  isFullscreen?: boolean;
  isMinimized?: boolean;
  resizable?: boolean;
  minWidth?: number;
  minHeight?: number;
  extraDisplayScale?: number;
  extraFontScale?: number;
  properties?: Partial<MiuixWindowProperties>;
  onMaximizeChange?: (maximized: boolean) => void;
  onMinimize?: () => void;
  onClose?: () => void;
  onResizeEdgeChange?: (edge: WindowResizeEdge) => void;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export function DesktopWindow({
  title,
  subtitle,
  platform = "windows",
  captionBar,
  backgroundType = "None",
  cornerRadius,
  isActive = true,
  isMaximized,
  isFullscreen = false,
  isMinimized = false,
  resizable = true,
  minWidth,
  minHeight,
  extraDisplayScale,
  extraFontScale,
  properties,
  onMaximizeChange,
  onMinimize,
  onClose,
  onResizeEdgeChange,
  className,
  style,
  children,
}: DesktopWindowProps) {
  return (
    <WindowFrameImpl
      isDialog={false}
      title={title}
      subtitle={subtitle}
      platform={platform}
      captionBar={captionBar}
      backgroundType={backgroundType}
      cornerRadius={cornerRadius}
      isActive={isActive}
      isMaximized={isMaximized}
      isFullscreen={isFullscreen}
      isMinimized={isMinimized}
      resizable={resizable}
      minWidth={minWidth}
      minHeight={minHeight}
      extraDisplayScale={extraDisplayScale}
      extraFontScale={extraFontScale}
      properties={properties}
      onMaximizeChange={onMaximizeChange}
      onMinimize={onMinimize}
      onClose={onClose}
      onResizeEdgeChange={onResizeEdgeChange}
      className={className}
      style={style}
    >
      {children}
    </WindowFrameImpl>
  );
}

export type MiuixDialogWindowProps = Omit<
  DesktopWindowProps,
  "isMaximized" | "isFullscreen" | "onMaximizeChange" | "onMinimize"
>;

/** Close-only dialog window variant mirroring `MiuixDialogWindow.kt`. */
export function MiuixDialogWindow(props: MiuixDialogWindowProps) {
  return (
    <WindowFrameImpl
      {...props}
      isDialog
      isMaximized={false}
      isFullscreen={false}
    />
  );
}

export const DesktopDialogWindow = MiuixDialogWindow;

function WindowFrameImpl({
  isDialog,
  title,
  subtitle,
  platform = "windows",
  captionBar,
  backgroundType = "None",
  cornerRadius,
  isActive = true,
  isMaximized: controlledMaximized,
  isFullscreen = false,
  isMinimized = false,
  resizable = true,
  minWidth,
  minHeight,
  extraDisplayScale,
  extraFontScale,
  properties,
  onMaximizeChange,
  onMinimize,
  onClose,
  onResizeEdgeChange,
  className,
  style,
  children,
}: DesktopWindowProps & { isDialog: boolean }) {
  const [internalMaximized, setInternalMaximized] = useState(false);
  const resolvedMaximized = controlledMaximized ?? internalMaximized;
  const resolvedProps = useMemo(
    () =>
      MiuixWindowPropertiesDefaults.create(platform, {
        ...properties,
        minWidth: minWidth ?? properties?.minWidth,
        minHeight: minHeight ?? properties?.minHeight,
        backgroundType: backgroundType !== "None" ? backgroundType : properties?.backgroundType,
        extraDisplayScale: extraDisplayScale ?? properties?.extraDisplayScale,
        extraFontScale: extraFontScale ?? properties?.extraFontScale,
      }),
    [platform, properties, minWidth, minHeight, backgroundType, extraDisplayScale, extraFontScale],
  );

  const toggleMaximize = () => {
    if (isDialog) return;
    const next = !resolvedMaximized;
    setInternalMaximized(next);
    onMaximizeChange?.(next);
  };

  const buttonsWidth = !resolvedProps.captionButtonsVisible
    ? 0
    : platform === "macos"
      ? 86
      : isDialog
        ? MiuixCaptionButtonWidth
        : MiuixCaptionButtonWidth * 3;
  const buttonsAlign: CaptionButtonsAlign = platform === "macos" ? "Start" : "End";
  const effectiveBarHeight = isFullscreen ? 0 : resolvedProps.captionBarHeight;
  const defaultRadius = platform === "windows" ? 8 : 12;
  const effectiveRadius = resolvedMaximized || isFullscreen ? 0 : (cornerRadius ?? defaultRadius);

  const infoValue = useMemo<MiuixWindowInfo>(
    () => ({
      captionBarHeight: effectiveBarHeight,
      captionButtonsAlign: buttonsAlign,
      captionButtonsFullWidth: buttonsWidth,
    }),
    [effectiveBarHeight, buttonsAlign, buttonsWidth],
  );

  const stateValue = useMemo<WindowStateValue>(
    () => ({
      isActive,
      isMaximized: resolvedMaximized,
      isFullscreen,
      isMinimized,
      resizable,
      platform,
      isDialog,
      toggleMaximize: isDialog ? undefined : toggleMaximize,
      minimize: isDialog ? undefined : onMinimize,
      close: onClose,
    }),
    [isActive, resolvedMaximized, isFullscreen, isMinimized, resizable, platform, isDialog, onMinimize, onClose],
  );

  const frameValue = useMemo<WindowComponentFrame>(
    () => ({
      insets: { top: effectiveBarHeight, right: 0, bottom: 0, left: 0 },
      topCornerRadius: effectiveRadius,
      bottomCornerRadius: effectiveRadius,
    }),
    [effectiveBarHeight, effectiveRadius],
  );

  const effectiveBgStyle = getBackgroundStyle(resolvedProps.backgroundType);
  const showResizeEdges = resizable && !resolvedMaximized && !isFullscreen && Boolean(onResizeEdgeChange);

  const renderedCaptionBar =
    captionBar !== undefined
      ? captionBar
      : title !== undefined
        ? <WindowCaptionBar title={title} subtitle={subtitle} platform={platform} />
        : null;

  return (
    <MiuixWindowPropertiesContext.Provider value={resolvedProps}>
      <MiuixWindowInfoContext.Provider value={infoValue}>
        <WindowStateContext.Provider value={stateValue}>
          <WindowComponentFrameContext.Provider value={frameValue}>
            <div
              style={{
                borderRadius: effectiveRadius,
                minWidth: resolvedProps.minWidth,
                minHeight: resolvedProps.minHeight,
                ...effectiveBgStyle,
                ...style,
              }}
              className={cn(
                "relative flex flex-col overflow-hidden",
                !resolvedMaximized &&
                  !isFullscreen &&
                  "border border-[var(--miuix-outline)]/60 shadow-2xl",
                className,
              )}
            >
              {renderedCaptionBar}
              {children}
              {showResizeEdges ? (
                <>
                  <div
                    aria-hidden="true"
                    style={{ cursor: RESIZE_CURSORS.Left }}
                    onMouseEnter={() => onResizeEdgeChange?.("Left")}
                    onMouseLeave={() => onResizeEdgeChange?.("None")}
                    className="absolute inset-y-1 left-0 w-1"
                  />
                  <div
                    aria-hidden="true"
                    style={{ cursor: RESIZE_CURSORS.Right }}
                    onMouseEnter={() => onResizeEdgeChange?.("Right")}
                    onMouseLeave={() => onResizeEdgeChange?.("None")}
                    className="absolute inset-y-1 right-0 w-1"
                  />
                  <div
                    aria-hidden="true"
                    style={{ cursor: RESIZE_CURSORS.Top }}
                    onMouseEnter={() => onResizeEdgeChange?.("Top")}
                    onMouseLeave={() => onResizeEdgeChange?.("None")}
                    className="absolute inset-x-1 top-0 h-1"
                  />
                  <div
                    aria-hidden="true"
                    style={{ cursor: RESIZE_CURSORS.Bottom }}
                    onMouseEnter={() => onResizeEdgeChange?.("Bottom")}
                    onMouseLeave={() => onResizeEdgeChange?.("None")}
                    className="absolute inset-x-1 bottom-0 h-1"
                  />
                  <div
                    aria-hidden="true"
                    style={{ cursor: RESIZE_CURSORS.TopLeft }}
                    onMouseEnter={() => onResizeEdgeChange?.("TopLeft")}
                    onMouseLeave={() => onResizeEdgeChange?.("None")}
                    className="absolute left-0 top-0 h-2 w-2"
                  />
                  <div
                    aria-hidden="true"
                    style={{ cursor: RESIZE_CURSORS.TopRight }}
                    onMouseEnter={() => onResizeEdgeChange?.("TopRight")}
                    onMouseLeave={() => onResizeEdgeChange?.("None")}
                    className="absolute right-0 top-0 h-2 w-2"
                  />
                  <div
                    aria-hidden="true"
                    style={{ cursor: RESIZE_CURSORS.BottomLeft }}
                    onMouseEnter={() => onResizeEdgeChange?.("BottomLeft")}
                    onMouseLeave={() => onResizeEdgeChange?.("None")}
                    className="absolute bottom-0 left-0 h-2 w-2"
                  />
                  <div
                    aria-hidden="true"
                    style={{ cursor: RESIZE_CURSORS.BottomRight }}
                    onMouseEnter={() => onResizeEdgeChange?.("BottomRight")}
                    onMouseLeave={() => onResizeEdgeChange?.("None")}
                    className="absolute bottom-0 right-0 h-2 w-2"
                  />
                </>
              ) : null}
            </div>
          </WindowComponentFrameContext.Provider>
        </WindowStateContext.Provider>
      </MiuixWindowInfoContext.Provider>
    </MiuixWindowPropertiesContext.Provider>
  );
}
