import React from "react";
import { cn } from "../utils/cn";

export interface BasicComponentColors {
  color: string;
  disabledColor: string;
}

export const BasicComponentDefaults = {
  InsideMargin: "16px",
  titleColor: (): BasicComponentColors => ({
    color: "var(--miuix-on-background)",
    disabledColor: "var(--miuix-disabled-on-secondary-variant)",
  }),
  summaryColor: (): BasicComponentColors => ({
    color: "var(--miuix-on-surface-variant-summary)",
    disabledColor: "var(--miuix-disabled-on-secondary-variant)",
  }),
};

export interface BasicComponentProps {
  title?: string;
  titleColor?: BasicComponentColors;
  summary?: string;
  summaryColor?: BasicComponentColors;
  startAction?: React.ReactNode;
  endActions?: React.ReactNode;
  bottomAction?: React.ReactNode;
  insideMargin?: string | number;
  onClick?: () => void;
  onClickLabel?: string;
  role?: React.AriaRole;
  "aria-checked"?: boolean | "mixed";
  holdDownState?: boolean;
  enabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function BasicComponent({
  title,
  titleColor = BasicComponentDefaults.titleColor(),
  summary,
  summaryColor = BasicComponentDefaults.summaryColor(),
  startAction,
  endActions,
  bottomAction,
  insideMargin = BasicComponentDefaults.InsideMargin,
  onClick,
  onClickLabel,
  role,
  "aria-checked": ariaChecked,
  holdDownState = false,
  enabled = true,
  className,
  style,
  children,
}: BasicComponentProps) {
  const isInteractive = Boolean(onClick);
  const resolvedTitleColor = enabled ? titleColor.color : titleColor.disabledColor;
  const resolvedSummaryColor = enabled ? summaryColor.color : summaryColor.disabledColor;

  return (
    <div
      role={role ?? (isInteractive ? "button" : undefined)}
      aria-label={onClickLabel}
      aria-checked={ariaChecked}
      aria-disabled={isInteractive && !enabled ? true : undefined}
      tabIndex={isInteractive && enabled ? 0 : undefined}
      onClick={() => enabled && onClick?.()}
      onKeyDown={
        isInteractive
          ? (e) => {
              if (enabled && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
      style={{ padding: insideMargin, ...style }}
      className={cn(
        "flex min-h-[56px] w-full flex-col justify-center text-left select-none",
        isInteractive && enabled && "cursor-pointer hover:bg-black/[0.025] active:bg-black/[0.04] dark:hover:bg-white/[0.03] dark:active:bg-white/[0.05]",
        holdDownState && enabled && "bg-black/[0.03] dark:bg-white/[0.04]",
        !enabled && "cursor-not-allowed",
        className,
      )}
    >
      <div className="flex w-full items-center gap-2">
        {startAction ? <div className="flex shrink-0 items-center">{startAction}</div> : null}

        <div className="min-w-0 flex-1">
          {children ?? (
            <>
              {title !== undefined ? (
                <div
                  style={{ color: resolvedTitleColor }}
                  className="text-[17px] font-medium"
                >
                  {title}
                </div>
              ) : null}
              {summary !== undefined ? (
                <div
                  style={{ color: resolvedSummaryColor }}
                  className="text-[14px]"
                >
                  {summary}
                </div>
              ) : null}
            </>
          )}
        </div>

        {endActions ? (
          <div className="flex shrink-0 items-center justify-end">{endActions}</div>
        ) : null}
      </div>

      {bottomAction ? <div className="mt-2 w-full">{bottomAction}</div> : null}
    </div>
  );
}
