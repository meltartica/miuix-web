import React, { type CSSProperties } from "react";
import { BasicComponent, type BasicComponentColors } from "../basic/BasicComponent";
import { SymbolWeights } from "../icons/symbolDecoder";
import { SymbolIcon } from "../icons/SymbolIcon";
import { Next } from "../icons/symbols/Next";

export interface EndActionColors {
  color: string;
  disabledColor: string;
}

export const ArrowPreferenceDefaults = {
  endActionColors: (): EndActionColors => ({
    color: "var(--miuix-on-surface-variant-actions)",
    disabledColor: "var(--miuix-disabled-on-secondary-variant)",
  }),
};

export interface ArrowPreferenceProps {
  title: string;
  titleColor?: BasicComponentColors;
  summary?: string;
  summaryColor?: BasicComponentColors;
  startAction?: React.ReactNode;
  endActions?: React.ReactNode;
  bottomAction?: React.ReactNode;
  insideMargin?: CSSProperties["padding"];
  holdDownState?: boolean;
  enabled?: boolean;
  onClick?: () => void;
  href?: string;
  className?: string;
  style?: CSSProperties;
}

export function ArrowPreference({
  title,
  titleColor,
  summary,
  summaryColor,
  startAction,
  endActions,
  bottomAction,
  insideMargin,
  holdDownState = false,
  enabled = true,
  onClick,
  href,
  className,
  style,
}: ArrowPreferenceProps) {
  const arrowColors = ArrowPreferenceDefaults.endActionColors();
  const arrowColor = enabled ? arrowColors.color : arrowColors.disabledColor;

  const row = (
    <BasicComponent
      title={title}
      titleColor={titleColor}
      summary={summary}
      summaryColor={summaryColor}
      startAction={startAction}
      bottomAction={bottomAction}
      insideMargin={insideMargin}
      holdDownState={holdDownState}
      enabled={enabled}
      onClick={href ? (onClick ?? (() => {})) : onClick}
      className={className}
      style={style}
      endActions={
        <div className="flex min-w-0 items-center">
          {endActions != null ? (
            <div
              className="min-w-0 pe-2 text-[14px]"
              style={{ color: arrowColor }}
            >
              {endActions}
            </div>
          ) : null}
          <span className="inline-flex h-4 w-2.5 shrink-0 items-center justify-center overflow-visible">
            <SymbolIcon
              symbol={Next}
              size={32}
              weight={SymbolWeights.Light}
              color={arrowColor}
              className="rtl:-scale-x-100"
            />
          </span>
        </div>
      }
    />
  );

  if (href && enabled) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className="block">
        {row}
      </a>
    );
  }

  return row;
}
