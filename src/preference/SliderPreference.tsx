import React, { type CSSProperties } from "react";
import { BasicComponent, type BasicComponentColors } from "../basic/BasicComponent";
import { Slider, type SliderColors, type SliderHapticEffect } from "../basic/Slider";
import { SymbolIcon } from "../icons/SymbolIcon";
import { ChevronForward } from "../icons/symbols";

export interface SliderPreferenceProps {
  title?: string;
  titleColor?: BasicComponentColors;
  summary?: string;
  summaryColor?: BasicComponentColors;
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  valueText?: string;
  valueFormatter?: (value: number) => string;
  startAction?: React.ReactNode;
  endActions?: React.ReactNode;
  bottomAction?: React.ReactNode;
  onValueChangeFinished?: () => void;
  reverseDirection?: boolean;
  sliderHeight?: number;
  sliderColors?: SliderColors;
  hapticEffect?: SliderHapticEffect;
  showKeyPoints?: boolean;
  keyPoints?: number[];
  magnetThreshold?: number;
  insideMargin?: CSSProperties["padding"];
  holdDownState?: boolean;
  enabled?: boolean;
  onClick?: () => void;
  onLongPress?: () => void;
  className?: string;
  style?: CSSProperties;
}

export function SliderPreference({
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
  reverseDirection,
  sliderHeight,
  sliderColors,
  hapticEffect,
  showKeyPoints,
  keyPoints,
  magnetThreshold,
  insideMargin,
  holdDownState = false,
  enabled = true,
  onClick,
  onLongPress,
  className,
  style,
}: SliderPreferenceProps) {
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const startHold = () => {
    if (!onLongPress || !enabled) return;
    timerRef.current = setTimeout(() => {
      onLongPress();
    }, 550);
  };

  const cancelHold = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const resolvedValueText = valueText ?? (valueFormatter ? valueFormatter(value) : String(value));

  return (
    <div
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
    >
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
          <div className="flex items-center gap-2 text-[var(--miuix-on-surface-variant-actions)]">
            <span className="text-[14px] tabular-nums text-[var(--miuix-on-surface-variant-summary)]">
              {resolvedValueText}
            </span>
            {endActions}
            {onClick ? <SymbolIcon symbol={ChevronForward} size={16} /> : null}
          </div>
        }
        bottomAction={
          <div className="space-y-2" onClick={(e) => e.stopPropagation()}>
            {bottomAction}
            <Slider
              value={value}
              onValueChange={onValueChange}
              onValueChangeFinished={onValueChangeFinished}
              min={min}
              max={max}
              step={step}
              height={sliderHeight}
              colors={sliderColors}
              hapticEffect={hapticEffect}
              disabled={!enabled}
              showKeyPoints={showKeyPoints}
              keyPoints={keyPoints}
              magnetThreshold={magnetThreshold}
            />
          </div>
        }
      />
    </div>
  );
}
