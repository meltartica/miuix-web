import React, { useMemo } from "react";
import {
  symbolToSvgData,
  SymbolWeights,
  type VariableSymbol,
} from "./symbolDecoder";

export interface SymbolIconProps extends Omit<React.SVGProps<SVGSVGElement>, "children" | "color"> {
  symbol: VariableSymbol;
  size?: number;
  weight?: number;
  color?: string | null;
  /** Upstream alias for `color` (`Symbol(..., tint = ...)`). */
  tint?: string | null;
  /** Accessible label; sets `role="img"` and removes `aria-hidden`. */
  contentDescription?: string | null;
  /** Fits and centers glyph inside a square `size × size` box (matches `Modifier.size(size)`). */
  squareBox?: boolean;
}

export function SymbolIcon({
  symbol,
  size = 24,
  weight = symbol?.defaultWeight ?? SymbolWeights.Regular,
  color,
  tint,
  contentDescription,
  squareBox = false,
  style,
  ...rest
}: SymbolIconProps) {
  const svgData = useMemo(
    () => (symbol ? symbolToSvgData(symbol, weight) : null),
    [symbol, weight],
  );

  if (!symbol || !svgData) return null;
  const { d, width, height } = svgData;

  const computedWidth = squareBox
    ? size
    : Number(((size * width) / height).toFixed(2));
  const rawColor = color ?? tint;
  const fill =
    !rawColor || rawColor === "unspecified"
      ? (symbol.defaultColor ?? "currentColor")
      : rawColor;

  const ariaLabel = contentDescription ?? rest["aria-label"];
  const isLabeled = Boolean(ariaLabel || rest["aria-labelledby"]);

  return (
    <svg
      width={computedWidth}
      height={size}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid meet"
      fill={fill}
      role={isLabeled ? "img" : rest.role}
      aria-label={ariaLabel}
      aria-hidden={isLabeled ? undefined : true}
      style={{ flexShrink: 0, ...style }}
      {...rest}
    >
      <path d={d} fillRule="nonzero" />
    </svg>
  );
}
