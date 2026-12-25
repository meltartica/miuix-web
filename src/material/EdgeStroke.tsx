import React from "react";
import { cn } from "../utils/cn";

export interface EdgeStrokeBoxProps {
  cornerRadius?: number;
  strokeWidth?: number;
  highlightColor?: string;
  shadowColor?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Renders Miuix's directional specular edge highlight around a surface.
 */
export function EdgeStrokeBox({
  cornerRadius = 20,
  strokeWidth = 1,
  highlightColor = "rgba(255, 255, 255, 0.45)",
  shadowColor = "rgba(255, 255, 255, 0.08)",
  className,
  children,
}: EdgeStrokeBoxProps) {
  return (
    <div
      style={{
        borderRadius: cornerRadius,
        padding: strokeWidth,
        background: `linear-gradient(135deg, ${highlightColor}, ${shadowColor} 55%, ${highlightColor})`,
      }}
      className={cn("overflow-hidden", className)}
    >
      <div
        style={{ borderRadius: Math.max(0, cornerRadius - strokeWidth) }}
        className="h-full w-full overflow-hidden"
      >
        {children}
      </div>
    </div>
  );
}
