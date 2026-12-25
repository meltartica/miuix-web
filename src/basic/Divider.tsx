import { type CSSProperties } from "react";
import { cn } from "../utils/cn";

export const DividerDefaults = {
  Thickness: 0.75,
  DividerColor: "var(--miuix-divider-line)",
};

export interface DividerProps {
  thickness?: number;
  color?: string;
  inset?: number;
  className?: string;
  style?: CSSProperties;
}

export function HorizontalDivider({
  thickness = DividerDefaults.Thickness,
  color = DividerDefaults.DividerColor,
  inset = 0,
  className,
  style,
}: DividerProps) {
  return (
    <div
      role="separator"
      className={cn("w-full shrink-0", className)}
      style={{
        height: thickness,
        backgroundColor: color,
        ...(inset ? { marginLeft: inset, marginRight: inset, width: "auto" } : undefined),
        ...style,
      }}
    />
  );
}

export function VerticalDivider({
  thickness = DividerDefaults.Thickness,
  color = DividerDefaults.DividerColor,
  className,
  style,
}: Omit<DividerProps, "inset">) {
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      className={cn("self-stretch shrink-0", className)}
      style={{
        width: thickness,
        backgroundColor: color,
        ...style,
      }}
    />
  );
}
