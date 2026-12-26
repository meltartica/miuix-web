import React, { useEffect, useRef, type CSSProperties } from "react";
import { BasicComponent, type BasicComponentColors } from "../basic/BasicComponent";
import { Slider, type SliderColors, type SliderHapticEffect } from "../basic/Slider";
import { SymbolWeights } from "../icons/symbolDecoder";
import { SymbolIcon } from "../icons/SymbolIcon";
import { Next } from "../icons/symbols/Next";

export interface SliderPreferenceProps {
  title: string;
  titleColor?: BasicComponentColors;
  summary?: string;
  summaryColor?: BasicComponentColors;
  value: number;
  onValueChange: (value: number) => void;
  onValueChangeFinished?: () => void;
  min?: number;
  max?: number;
  step?: number;
  steps?: number;
  valueText?: string;
  valueFormatter?: (value: number) => string;
  startAction?: React.ReactNode;
  endActions?: React.ReactNode;
  bottomAction?: React.ReactNode;
  sliderColors?: SliderColors;
  reverseDirection?: boolean;
  showKeyPoints?: boolean;
  keyPoints?: number[];
  hapticEffect?: SliderHapticEffect;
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
  reverseDirection = false,
  showKeyPoints = false,
  keyPoints,
  hapticEffect,
  magnetThreshold,
  insideMargin,
  holdDownState = false,
  enabled = true,
  onClick,
  onLongPress,
  className,
  style,
}: SliderPreferenceProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const draggingSliderRef = useRef(false);

  const clearLongPress = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => clearLongPress, []);

  const handlePointerDown = () => {
    if (!onLongPress || !enabled || draggingSliderRef.current) return;
    clearLongPress();
    timerRef.current = setTimeout(() => {
      if (!draggingSliderRef.current) onLongPress();
    }, 550);
  };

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
    <div
      onPointerDown={handlePointerDown}
      onPointerUp={clearLongPress}
      onPointerCancel={clearLongPress}
      onPointerLeave={clearLongPress}
      onPointerMove={clearLongPress}
      className={className}
      style={style}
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
          <div
            className="w-full"
            onPointerDown={(e) => {
              draggingSliderRef.current = true;
              clearLongPress();
              e.stopPropagation();
            }}
            onPointerUp={() => {
              draggingSliderRef.current = false;
            }}
            onPointerCancel={() => {
              draggingSliderRef.current = false;
            }}
          >
            {bottomAction}
            <Slider
              value={value}
              min={min}
              max={max}
              step={step}
              steps={steps}
              enabled={enabled}
              colors={sliderColors}
              reverseDirection={reverseDirection}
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
    </div>
  );
}
