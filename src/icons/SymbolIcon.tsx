import React, { useMemo } from "react";
import {
  symbolToSvgData,
  SymbolWeights,
  type VariableSymbol,
} from "./symbolDecoder";

export interface SymbolIconProps extends Omit<React.SVGProps<SVGSVGElement>, "children"> {
  symbol: VariableSymbol;
  size?: number;
  weight?: number;
  color?: string;
}

export function SymbolIcon({
  symbol,
  size = 24,
  weight = symbol?.defaultWeight ?? SymbolWeights.Regular,
  color,
  style,
  ...rest
}: SymbolIconProps) {
  const svgData = useMemo(
    () => (symbol ? symbolToSvgData(symbol, weight) : null),
    [symbol, weight],
  );

  if (!symbol || !svgData) return null;
  const { d, width, height } = svgData;

  const computedWidth = Math.round((size * width) / height);
  const fill = color ?? symbol.defaultColor ?? "currentColor";

  return (
    <svg
      width={computedWidth}
      height={size}
      viewBox={`0 0 ${width} ${height}`}
      fill={fill}
      aria-hidden={rest["aria-label"] ? undefined : true}
      style={style}
      {...rest}
    >
      <path d={d} fillRule="nonzero" />
    </svg>
  );
}
