import React, { type CSSProperties } from "react";
import { BasicComponent, type BasicComponentColors } from "../basic/BasicComponent";
import { RangeSlider, type SliderColors, type SliderHapticEffect } from "../basic/Slider";
import { SymbolIcon } from "../icons/SymbolIcon";
import { ChevronForward } from "../icons/symbols";

export interface RangeSliderPreferenceProps {
  title?: string;
  titleColor?: BasicComponentColors;
  summary?: string;
  summaryColor?: BasicComponentColors;
  value: [number, number];
  onValueChange: (value: [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  valueText?: string;
  valueFormatter?: (value: [number, number]) => string;
  startAction?: React.ReactNode;
  endActions?: React.ReactNode;
  bottomAction?: React.ReactNode;
  onValueChangeFinished?: () => void;
  sliderHeight?: number;
  sliderColors?: SliderColors;
  hapticEffect?: SliderHapticEffect;
  showKeyPoints?: boolean;
  keyPoints?: number[];
  magnetThreshold?: number;
  insideMargin?: CSSProperties["padding"];
  holdDownState?: boolean;
  onClick?: () => void;
  enabled?: boolean;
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
  min = 0,
  max = 100,
  step = 1,
  valueText,
  valueFormatter,
  startAction,
  endActions,
  bottomAction,
  onValueChangeFinished,
  sliderHeight,
  sliderColors,
  hapticEffect,
  showKeyPoints,
  keyPoints,
  magnetThreshold,
  insideMargin,
  holdDownState = false,
  onClick,
  enabled = true,
  className,
  style,
}: RangeSliderPreferenceProps) {
  const resolvedText =
    valueText ??
    (valueFormatter ? valueFormatter(value) : `${value[0]} – ${value[1]}`);

  return (
    <BasicComponent
      title={title}
      titleColor={titleColor}
      summary={summary}
      summaryColor={summaryColor}
      startAction={startAction}
      insideMargin={insideMargin}
      holdDownState={holdDownState}
      onClick={onClick}
      enabled={enabled}
      className={className}
      style={style}
      endActions={
        <div className="flex items-center gap-2">
          <span className="text-[14px] tabular-nums text-[var(--miuix-on-surface-variant-summary)]">
            {resolvedText}
          </span>
          {endActions}
          {onClick ? <SymbolIcon symbol={ChevronForward} size={16} /> : null}
        </div>
      }
      bottomAction={
        <div className="space-y-2" onClick={(e) => e.stopPropagation()}>
          {bottomAction}
          <RangeSlider
            value={value}
            onValueChange={onValueChange}
            min={min}
            max={max}
            step={step}
            height={sliderHeight}
            disabled={!enabled}
            showKeyPoints={showKeyPoints}
            keyPoints={keyPoints}
          />
        </div>
      }
    />
  );
}
