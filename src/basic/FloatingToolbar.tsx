import { type CSSProperties, type ReactNode } from "react";
import { cn } from "../utils/cn";

export const FloatingToolbarDefaults = {
  CornerRadius: 50,
  OutSidePadding: "8px 12px",
  defaultColor: () => "var(--miuix-surface-container)",
};

export interface FloatingToolbarProps {
  children: ReactNode;
  color?: string;
  cornerRadius?: number;
  outSidePadding?: string;
  shadowElevation?: number;
  showDivider?: boolean;
  orientation?: "horizontal" | "vertical";
  className?: string;
  style?: CSSProperties;
}

export function FloatingToolbar({
  children,
  color = FloatingToolbarDefaults.defaultColor(),
  cornerRadius = FloatingToolbarDefaults.CornerRadius,
  outSidePadding = FloatingToolbarDefaults.OutSidePadding,
  shadowElevation = 4,
  showDivider = false,
  orientation = "horizontal",
  className,
  style,
}: FloatingToolbarProps) {
  return (
    <div style={{ padding: outSidePadding }}>
      <div
        className={cn(
          "inline-flex items-center",
          orientation === "vertical" ? "flex-col gap-1" : "flex-row gap-1",
          className,
        )}
        style={{
          backgroundColor: color,
          borderRadius: cornerRadius,
          border: showDivider ? "0.75px solid var(--miuix-divider-line)" : undefined,
          boxShadow:
            shadowElevation > 0
              ? `0 ${shadowElevation}px ${shadowElevation * 2.5}px rgba(0, 0, 0, 0.1)`
              : undefined,
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
}
