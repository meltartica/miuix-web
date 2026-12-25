import React, { type CSSProperties } from "react";
import { BasicComponent, type BasicComponentColors } from "../basic/BasicComponent";
import { Checkbox, type CheckboxColors, type ToggleableState } from "../basic/Checkbox";

export type CheckboxLocation = "Start" | "End" | "start" | "end";

export const CheckboxLocation = {
  Start: "Start" as const,
  End: "End" as const,
};

export interface CheckboxPreferenceProps {
  title: string;
  titleColor?: BasicComponentColors;
  summary?: string;
  summaryColor?: BasicComponentColors;
  checked?: boolean;
  state?: ToggleableState;
  onCheckedChange?: (checked: boolean) => void;
  checkboxColors?: CheckboxColors;
  checkboxLocation?: CheckboxLocation;
  startAction?: React.ReactNode;
  endActions?: React.ReactNode;
  bottomAction?: React.ReactNode;
  insideMargin?: CSSProperties["padding"];
  holdDownState?: boolean;
  enabled?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function CheckboxPreference({
  title,
  titleColor,
  summary,
  summaryColor,
  checked,
  state,
  onCheckedChange,
  checkboxColors,
  checkboxLocation = "Start",
  startAction,
  endActions,
  bottomAction,
  insideMargin,
  holdDownState = false,
  enabled = true,
  className,
  style,
}: CheckboxPreferenceProps) {
  const resolvedState: ToggleableState = state ?? (checked ? "on" : "off");
  const toggle = () => onCheckedChange?.(resolvedState === "off");
  const isStart = checkboxLocation === "Start" || checkboxLocation === "start";

  const control = (
    <div onClick={(e) => e.stopPropagation()} className="flex items-center">
      <Checkbox
        state={resolvedState}
        onClick={toggle}
        colors={checkboxColors}
        disabled={!enabled}
      />
    </div>
  );

  return (
    <BasicComponent
      title={title}
      titleColor={titleColor}
      summary={summary}
      summaryColor={summaryColor}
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
      role="checkbox"
      aria-checked={resolvedState === "indeterminate" ? "mixed" : resolvedState === "on"}
      onClick={toggle}
      className={className}
      style={style}
    />
  );
}
