import { haptic } from "../utils/haptics";
import React, { type CSSProperties } from "react";
import {
  BasicComponent,
  BasicComponentDefaults,
  type BasicComponentColors,
} from "../basic/BasicComponent";
import { RadioButton, type RadioButtonColors } from "../basic/RadioButton";
import { StartActionSlot } from "./StartActionSlot";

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
      disabledColor: "var(--miuix-disabled-on-secondary-variant)",
    },
    summaryColor: overrides?.summaryColor ?? BasicComponentDefaults.summaryColor(),
    selectedSummaryColor: overrides?.selectedSummaryColor ?? {
      color: "var(--miuix-primary)",
      disabledColor: "var(--miuix-disabled-on-secondary-variant)",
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

  // Non-focusable indicator; row BasicComponent owns the single ARIA radio role.
  const control = (
    <span aria-hidden="true" className="flex items-center">
      <RadioButton
        selected={selected}
        colors={radioButtonColors}
        disabled={!enabled}
        tabIndex={-1}
      />
    </span>
  );

  return (
    <BasicComponent
      title={title}
      titleColor={selected ? resolvedColors.selectedTitleColor : resolvedColors.titleColor}
      summary={summary}
      summaryColor={selected ? resolvedColors.selectedSummaryColor : resolvedColors.summaryColor}
      startAction={
        isStart ? (
          <div className="flex items-center">
            <StartActionSlot endSpacing={5}>{control}</StartActionSlot>
            <StartActionSlot endSpacing={5}>{startAction}</StartActionSlot>
          </div>
        ) : (
          <StartActionSlot endSpacing={5}>{startAction}</StartActionSlot>
        )
      }
      endActions={
        !isStart ? (
          <div className="flex items-center">
            {endActions != null ? <div className="pe-2">{endActions}</div> : null}
            {control}
          </div>
        ) : (
          endActions != null ? <div className="pe-2">{endActions}</div> : undefined
        )
      }
      bottomAction={bottomAction}
      insideMargin={insideMargin}
      holdDownState={holdDownState}
      enabled={enabled}
      role={onClick ? "radio" : undefined}
      aria-checked={onClick ? selected : undefined}
      onClick={onClick && (() => {
        haptic(selected ? "toggleOff" : "toggleOn");
        onClick();
      })}
      className={className}
      style={style}
    />
  );
}
