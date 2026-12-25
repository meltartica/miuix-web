import React from "react";
import { cn } from "../utils/cn";

export interface GlassPopupColumnProps {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * Vertical layout container for glass popup menu items (mirrors `GlassPopupColumn.kt`).
 */
export function GlassPopupColumn({ className, style, children }: GlassPopupColumnProps) {
  return (
    <div className={cn("flex flex-col", className)} style={style}>
      {children}
    </div>
  );
}
