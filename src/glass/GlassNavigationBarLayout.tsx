import React from "react";
import { cn } from "../utils/cn";
import { GlassNavigationBarDefaults } from "./GlassNavigationBar";

export interface GlassNavigationBarLayoutProps {
  /** Space in px between the navigation capsule and trailing action. */
  spacing?: number;
  /** Optional independent trailing action (e.g. an icon button). */
  trailingAction?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * Lays out a glass navigation capsule and an independent trailing action
 * (mirrors `GlassNavigationBarLayout.kt`).
 */
export function GlassNavigationBarLayout({
  spacing = GlassNavigationBarDefaults.ActionSpacing,
  trailingAction,
  className,
  style,
  children,
}: GlassNavigationBarLayoutProps) {
  return (
    <div
      className={cn("inline-flex items-center justify-center", className)}
      style={{ gap: spacing, ...style }}
    >
      <div className="min-w-0 flex-1">{children}</div>
      {trailingAction != null ? <div className="shrink-0">{trailingAction}</div> : null}
    </div>
  );
}
