import { type CSSProperties, type ReactNode } from "react";
import { SquircleSurface } from "../squircle/SquircleSurface";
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
    <div
      style={{
        padding: outSidePadding,
        filter:
          shadowElevation > 0
            ? `drop-shadow(0 0 ${shadowElevation * 2.5}px rgba(0, 0, 0, 0.1))`
            : undefined,
      }}
      className="pointer-events-none"
    >
      <SquircleSurface
        color={color}
        cornerRadius={cornerRadius}
        borderColor={showDivider ? "var(--miuix-divider-line)" : undefined}
        borderWidth={showDivider ? 0.75 : 0}
        className={cn(
          "pointer-events-auto inline-flex items-center gap-2 p-2",
          orientation === "vertical" ? "flex-col" : "flex-row",
          className,
        )}
        style={style}
      >
        {children}
      </SquircleSurface>
    </div>
  );
}
