import { type CSSProperties, type ReactNode } from "react";
import { SymbolIcon } from "../icons/SymbolIcon";
import { SymbolWeights, type VariableSymbol } from "../icons/symbolDecoder";
import { cn } from "../utils/cn";

export interface IconProps {
  symbol?: VariableSymbol;
  size?: number;
  weight?: number;
  tint?: string | null;
  contentDescription?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

export function Icon({
  symbol,
  size = 24,
  weight = symbol?.defaultWeight ?? SymbolWeights.Regular,
  tint = "currentColor",
  contentDescription,
  className,
  style,
  children,
}: IconProps) {
  const resolvedTint = tint === "unspecified" || tint === "none" ? null : tint;

  if (symbol) {
    return (
      <SymbolIcon
        symbol={symbol}
        size={size}
        weight={weight}
        color={resolvedTint ?? undefined}
        aria-label={contentDescription}
        className={className}
        style={style}
      />
    );
  }

  return (
    <span
      role={contentDescription ? "img" : undefined}
      aria-label={contentDescription}
      aria-hidden={contentDescription ? undefined : true}
      className={cn("inline-flex shrink-0 items-center justify-center", className)}
      style={{
        width: size,
        height: size,
        ...(resolvedTint ? { color: resolvedTint } : undefined),
        ...style,
      }}
    >
      {children}
    </span>
  );
}
