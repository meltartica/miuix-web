import React, { type CSSProperties } from "react";
import {
  BasicComponent,
  BasicComponentDefaults,
  type BasicComponentColors,
} from "../basic/BasicComponent";
import { RadioButton, type RadioButtonColors } from "../basic/RadioButton";

export type RadioButtonLocation = "Start" | "End" | "start" | "end";

export const RadioButtonLocation = {
  Start: "Start" as const,
  End: "End" as const,
};

export interface RadioButtonPreferenceColors {
  titleColor: BasicComponentColors;
  selectedTitleColor: BasicComponentColors;
  summaryColor: BasicComponentColors;
  selectedSummaryColor: BasicComponentColors;
}

export const RadioButtonPreferenceDefaults = {
  radioButtonPreferenceColors: (
    overrides?: Partial<RadioButtonPreferenceColors>,
  ): RadioButtonPreferenceColors => ({
    titleColor: overrides?.titleColor ?? BasicComponentDefaults.titleColor(),
    selectedTitleColor: overrides?.selectedTitleColor ?? {
      color: "var(--miuix-primary)",
      disabledColor: "var(--miuix-disabled-primary)",
    },
    summaryColor: overrides?.summaryColor ?? BasicComponentDefaults.summaryColor(),
    selectedSummaryColor: overrides?.selectedSummaryColor ?? {
      color: "var(--miuix-primary)",
      disabledColor: "var(--miuix-disabled-primary)",
    },
  }),
};

export interface RadioButtonPreferenceProps {
  title: string;
  summary?: string;
  selected: boolean;
  onClick?: () => void;
  colors?: RadioButtonPreferenceColors;
  radioButtonColors?: RadioButtonColors;
  startAction?: React.ReactNode;
  endActions?: React.ReactNode;
  radioButtonLocation?: RadioButtonLocation;
  bottomAction?: React.ReactNode;
  insideMargin?: CSSProperties["padding"];
  holdDownState?: boolean;
  enabled?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function RadioButtonPreference({
  title,
  summary,
  selected,
  onClick,
  colors,
  radioButtonColors,
  startAction,
  endActions,
  radioButtonLocation = "Start",
  bottomAction,
  insideMargin,
  holdDownState = false,
  enabled = true,
  className,
  style,
}: RadioButtonPreferenceProps) {
  const resolvedColors = colors ?? RadioButtonPreferenceDefaults.radioButtonPreferenceColors();
  const isStart = radioButtonLocation === "Start" || radioButtonLocation === "start";

  const control = (
    <div onClick={(e) => e.stopPropagation()} className="flex items-center">
      <RadioButton
        selected={selected}
        onClick={onClick}
        colors={radioButtonColors}
        disabled={!enabled}
      />
    </div>
  );

  return (
    <BasicComponent
      title={title}
      titleColor={selected ? resolvedColors.selectedTitleColor : resolvedColors.titleColor}
      summary={summary}
      summaryColor={selected ? resolvedColors.selectedSummaryColor : resolvedColors.summaryColor}
      startAction={
        isStart ? (
          <div className="flex items-center gap-3">
            {control}
            {startAction}
          </div>
        ) : (
          startAction
        )
      }
      endActions={
        !isStart ? (
          <div className="flex items-center gap-2">
            {endActions}
            {control}
          </div>
        ) : (
          endActions
        )
      }
      bottomAction={bottomAction}
      insideMargin={insideMargin}
      holdDownState={holdDownState}
      enabled={enabled}
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={className}
      style={style}
    />
  );
}
