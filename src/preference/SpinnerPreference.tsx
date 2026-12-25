import React, { useState, type CSSProperties } from "react";
import { BasicComponent, type BasicComponentColors } from "../basic/BasicComponent";
import {
  ListPopup,
  type DropdownColors,
  type DropdownEntry,
  type DropdownItem,
} from "../basic/ListPopup";
import { GlassDialog } from "../glass/GlassDialog";
import { RadioButtonPreference } from "./RadioButtonPreference";
import { SymbolWeights } from "../icons/symbolDecoder";
import { SymbolIcon } from "../icons/SymbolIcon";
import { CallOutMenu } from "../icons/symbols";
import { cn } from "../utils/cn";

export interface SpinnerEntry {
  icon?: React.ReactNode;
  title?: string;
  text?: string;
  summary?: string;
  selected?: boolean;
  enabled?: boolean;
  onClick?: () => void;
}

export interface SpinnerPreferenceProps {
  title: string;
  titleColor?: BasicComponentColors;
  summary?: string;
  summaryColor?: BasicComponentColors;
  items?: Array<string | SpinnerEntry | DropdownItem>;
  selectedIndex?: number;
  onSelectedIndexChange?: (index: number) => void;
  entry?: DropdownEntry;
  entries?: DropdownEntry[];
  collapseOnSelection?: boolean;
  spinnerColors?: DropdownColors;
  mode?: "popup" | "dialog";
  dialogTitle?: string;
  dialogButtonString?: string;
  startAction?: React.ReactNode;
  bottomAction?: React.ReactNode;
  insideMargin?: CSSProperties["padding"];
  maxHeight?: number;
  showValue?: boolean;
  renderInRootScaffold?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  enabled?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function SpinnerPreference({
  title,
  titleColor,
  summary,
  summaryColor,
  items,
  selectedIndex = 0,
  onSelectedIndexChange,
  entry,
  entries,
  collapseOnSelection,
  spinnerColors,
  mode,
  dialogTitle,
  dialogButtonString,
  startAction,
  bottomAction,
  insideMargin,
  maxHeight,
  showValue = true,
  renderInRootScaffold: _renderInRootScaffold,
  onExpandedChange,
  enabled = true,
  className,
  style,
}: SpinnerPreferenceProps) {
  const [open, setOpen] = useState(false);

  const setExpanded = (next: boolean) => {
    setOpen(next);
    onExpandedChange?.(next);
  };

  const resolvedEntries: DropdownEntry[] | undefined =
    entries ?? (entry ? [entry] : undefined);
  const resolvedCollapse =
    collapseOnSelection ?? (resolvedEntries ? resolvedEntries.length <= 1 : true);
  const resolvedMode = mode ?? (dialogButtonString != null ? "dialog" : "popup");

  const normalized: Array<{
    icon?: React.ReactNode;
    title: string;
    summary?: string;
    selected?: boolean;
    disabled?: boolean;
    onClick?: () => void;
  }> = resolvedEntries
    ? resolvedEntries.flatMap((g) =>
        g.items.map((item) => ({
          icon: item.icon,
          title: item.text,
          summary: item.summary,
          selected: item.selected,
          disabled: g.enabled === false || item.enabled === false,
          onClick: item.onClick,
        })),
      )
    : (items ?? []).map((item) => {
        if (typeof item === "string") return { title: item };
        const rec = item as SpinnerEntry;
        return {
          icon: rec.icon,
          title: rec.title ?? rec.text ?? "",
          summary: rec.summary,
          selected: rec.selected,
          disabled: rec.enabled === false,
          onClick: rec.onClick,
        };
      });

  const currentLabel = resolvedEntries
    ? normalized.find((i) => i.selected)?.title ?? ""
    : normalized[selectedIndex]?.title ?? "";
  const actionColor = enabled
    ? "var(--miuix-on-surface-variant-actions)"
    : "var(--miuix-disabled-on-secondary-variant)";

  return (
    <div className={cn("relative", className)} style={style}>
      <BasicComponent
        title={title}
        titleColor={titleColor}
        summary={summary}
        summaryColor={summaryColor}
        startAction={startAction}
        bottomAction={bottomAction}
        insideMargin={insideMargin}
        enabled={enabled}
        holdDownState={open}
        onClick={() => setExpanded(!open)}
        endActions={
          <div className="flex items-center gap-2">
            {showValue && currentLabel ? (
              <span className="text-[14px] text-[var(--miuix-on-surface-variant-summary)]">
                {currentLabel}
              </span>
            ) : null}
            <span className="inline-flex h-4 w-3.5 items-center justify-center overflow-visible">
              <SymbolIcon
                symbol={CallOutMenu}
                size={32}
                weight={SymbolWeights.Light}
                color={actionColor}
                className="shrink-0"
              />
            </span>
          </div>
        }
      />

      {resolvedMode === "popup" ? (
        resolvedEntries ? (
          <ListPopup
            open={open}
            onDismissRequest={() => setExpanded(false)}
            entries={resolvedEntries}
            dropdownColors={spinnerColors}
            collapseOnSelection={resolvedCollapse}
            maxHeight={maxHeight}
          />
        ) : (
          <ListPopup
            open={open}
            onDismissRequest={() => setExpanded(false)}
            dropdownColors={spinnerColors}
            collapseOnSelection={resolvedCollapse}
            maxHeight={maxHeight}
            items={normalized.map((opt, idx) => ({
              label: opt.title,
              summary: opt.summary,
              selected: opt.selected ?? idx === selectedIndex,
              disabled: opt.disabled,
              onClick: () => {
                opt.onClick?.();
                onSelectedIndexChange?.(idx);
              },
            }))}
          />
        )
      ) : (
        <GlassDialog
          show={open}
          onDismissRequest={() => setExpanded(false)}
          title={dialogTitle ?? title}
          dismissText={dialogButtonString ?? "Cancel"}
        >
          <div className="max-h-[50vh] overflow-y-auto rounded-[16px] bg-[var(--miuix-surface-container-high)]/60">
            {normalized.map((opt, idx) => (
              <RadioButtonPreference
                key={`${opt.title}-${idx}`}
                title={opt.title}
                summary={opt.summary}
                startAction={opt.icon}
                enabled={!opt.disabled}
                selected={opt.selected ?? idx === selectedIndex}
                onClick={() => {
                  opt.onClick?.();
                  onSelectedIndexChange?.(idx);
                  if (resolvedCollapse) setExpanded(false);
                }}
              />
            ))}
          </div>
        </GlassDialog>
      )}
    </div>
  );
}

export const OverlaySpinnerPreference = SpinnerPreference;
export const WindowSpinnerPreference = SpinnerPreference;
