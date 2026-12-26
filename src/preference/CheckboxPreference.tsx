import React, { type CSSProperties } from "react";
import { BasicComponent, type BasicComponentColors } from "../basic/BasicComponent";
import { Checkbox, type CheckboxColors, type ToggleableState } from "../basic/Checkbox";
import { StartActionSlot } from "./StartActionSlot";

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
  const isInteractive = Boolean(onCheckedChange);
  const toggle = isInteractive
    ? () => onCheckedChange?.(resolvedState === "off")
    : undefined;
  const isStart = checkboxLocation === "Start" || checkboxLocation === "start";

  // Non-focusable visual indicator; row BasicComponent owns the single ARIA checkbox role.
  const control = (
    <span aria-hidden="true" className="pointer-events-none flex items-center">
      <Checkbox
        state={resolvedState}
        colors={checkboxColors}
        disabled={!enabled}
        tabIndex={-1}
      />
    </span>
  );

  return (
    <BasicComponent
      title={title}
      titleColor={titleColor}
      summary={summary}
      summaryColor={summaryColor}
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
      role={isInteractive ? "checkbox" : undefined}
      aria-checked={
        isInteractive
          ? resolvedState === "indeterminate"
            ? "mixed"
            : resolvedState === "on"
          : undefined
      }
      onClick={toggle}
      className={className}
      style={style}
    />
  );
}
