import React, { type CSSProperties } from "react";
import { BasicComponent, type BasicComponentColors } from "../basic/BasicComponent";
import { RangeSlider, type SliderColors, type SliderHapticEffect } from "../basic/Slider";
import { SymbolWeights } from "../icons/symbolDecoder";
import { SymbolIcon } from "../icons/SymbolIcon";
import { Next } from "../icons/symbols/Next";

export interface RangeSliderPreferenceProps {
  title: string;
  titleColor?: BasicComponentColors;
  summary?: string;
  summaryColor?: BasicComponentColors;
  value: [number, number];
  onValueChange: (value: [number, number]) => void;
  onValueChangeFinished?: () => void;
  min?: number;
  max?: number;
  step?: number;
  steps?: number;
  valueText?: string;
  valueFormatter?: (value: [number, number]) => string;
  startAction?: React.ReactNode;
  endActions?: React.ReactNode;
  bottomAction?: React.ReactNode;
  sliderColors?: SliderColors;
  showKeyPoints?: boolean;
  keyPoints?: number[];
  hapticEffect?: SliderHapticEffect;
  magnetThreshold?: number;
  insideMargin?: CSSProperties["padding"];
  holdDownState?: boolean;
  enabled?: boolean;
  onClick?: () => void;
  className?: string;
  style?: CSSProperties;
}

export function RangeSliderPreference({
  title,
  titleColor,
  summary,
  summaryColor,
  value,
  onValueChange,
  onValueChangeFinished,
  min = 0,
  max = 1,
  step,
  steps = 0,
  valueText,
  valueFormatter,
  startAction,
  endActions,
  bottomAction,
  sliderColors,
  showKeyPoints = false,
  keyPoints,
  hapticEffect,
  magnetThreshold,
  insideMargin,
  holdDownState = false,
  enabled = true,
  onClick,
  className,
  style,
}: RangeSliderPreferenceProps) {
  const displayValue =
    valueText !== undefined
      ? valueText
      : valueFormatter
        ? valueFormatter(value)
        : undefined;
  const actionColor = enabled
    ? "var(--miuix-on-surface-variant-actions)"
    : "var(--miuix-disabled-on-secondary-variant)";

  return (
    <BasicComponent
      title={title}
      titleColor={titleColor}
      summary={summary}
      summaryColor={summaryColor}
      startAction={startAction}
      insideMargin={insideMargin}
      holdDownState={holdDownState}
      enabled={enabled}
      onClick={onClick}
      className={className}
      style={style}
      endActions={
        displayValue !== undefined || endActions != null || onClick ? (
          <div className="flex items-center" style={{ color: actionColor }}>
            {displayValue !== undefined ? (
              <span className="text-[14px]">{displayValue}</span>
            ) : null}
            {endActions}
            {onClick ? (
              <span className="ms-2 inline-flex h-4 w-2.5 shrink-0 items-center justify-center overflow-visible">
                <SymbolIcon
                  symbol={Next}
                  size={32}
                  weight={SymbolWeights.Light}
                  color={actionColor}
                  className="rtl:-scale-x-100"
                />
              </span>
            ) : null}
          </div>
        ) : undefined
      }
      bottomAction={
        <div className="w-full">
          {bottomAction}
          <RangeSlider
            value={value}
            min={min}
            max={max}
            step={step}
            steps={steps}
            enabled={enabled}
            colors={sliderColors}
            showKeyPoints={showKeyPoints}
            keyPoints={keyPoints}
            hapticEffect={hapticEffect}
            magnetThreshold={magnetThreshold}
            onValueChange={onValueChange}
            onValueChangeFinished={onValueChangeFinished}
          />
        </div>
      }
    />
  );
}
