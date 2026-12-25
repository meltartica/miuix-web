import React, { type CSSProperties } from "react";
import { BasicComponent, type BasicComponentColors } from "../basic/BasicComponent";
import { Switch, type SwitchColors } from "../basic/Switch";

export interface SwitchPreferenceProps {
  title: string;
  titleColor?: BasicComponentColors;
  summary?: string;
  summaryColor?: BasicComponentColors;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  startAction?: React.ReactNode;
  endActions?: React.ReactNode;
  bottomAction?: React.ReactNode;
  switchColors?: SwitchColors;
  insideMargin?: CSSProperties["padding"];
  holdDownState?: boolean;
  badge?: React.ReactNode;
  enabled?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function SwitchPreference({
  title,
  titleColor,
  summary,
  summaryColor,
  checked,
  onCheckedChange,
  startAction,
  endActions,
  bottomAction,
  switchColors,
  insideMargin,
  holdDownState = false,
  enabled = true,
  className,
  style,
}: SwitchPreferenceProps) {
  return (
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
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className={className}
      style={style}
      endActions={
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          {endActions}
          <Switch
            checked={checked}
            onCheckedChange={onCheckedChange}
            colors={switchColors}
            disabled={!enabled}
          />
        </div>
      }
    />
  );
}
