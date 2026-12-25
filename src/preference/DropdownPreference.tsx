import React, { useState, type CSSProperties } from "react";
import { BasicComponent, type BasicComponentColors } from "../basic/BasicComponent";
import {
  ListPopup,
  type DropdownColors,
  type DropdownEntry,
} from "../basic/ListPopup";
import { SymbolWeights } from "../icons/symbolDecoder";
import { SymbolIcon } from "../icons/SymbolIcon";
import { CallOutMenu } from "../icons/symbols";
import { cn } from "../utils/cn";

export interface DropdownOption {
  title: string;
  summary?: string;
}

export interface DropdownPreferenceProps {
  title: string;
  titleColor?: BasicComponentColors;
  summary?: string;
  summaryColor?: BasicComponentColors;
  items?: Array<string | DropdownOption>;
  selectedIndex?: number;
  onSelectedIndexChange?: (index: number) => void;
  entry?: DropdownEntry;
  entries?: DropdownEntry[];
  collapseOnSelection?: boolean;
  dropdownColors?: DropdownColors;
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

export function DropdownPreference({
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
  dropdownColors,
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
}: DropdownPreferenceProps) {
  const [open, setOpen] = useState(false);

  const setExpanded = (next: boolean) => {
    setOpen(next);
    onExpandedChange?.(next);
  };

  const resolvedEntries: DropdownEntry[] | undefined =
    entries ?? (entry ? [entry] : undefined);
  const resolvedCollapse =
    collapseOnSelection ?? (resolvedEntries ? resolvedEntries.length <= 1 : true);

  const normalized = (items ?? []).map((item) =>
    typeof item === "string" ? { title: item } : item,
  );
  const currentLabel = resolvedEntries
    ? resolvedEntries
        .flatMap((g) => g.items)
        .find((i) => i.selected)?.text ?? ""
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

      {resolvedEntries ? (
        <ListPopup
          open={open}
          onDismissRequest={() => setExpanded(false)}
          entries={resolvedEntries}
          dropdownColors={dropdownColors}
          collapseOnSelection={resolvedCollapse}
          maxHeight={maxHeight}
        />
      ) : (
        <ListPopup
          open={open}
          onDismissRequest={() => setExpanded(false)}
          dropdownColors={dropdownColors}
          collapseOnSelection={resolvedCollapse}
          maxHeight={maxHeight}
          items={normalized.map((opt, idx) => ({
            label: opt.title,
            summary: opt.summary,
            selected: idx === selectedIndex,
            onClick: () => onSelectedIndexChange?.(idx),
          }))}
        />
      )}
    </div>
  );
}

export const OverlayDropdownPreference = DropdownPreference;
export const WindowDropdownPreference = DropdownPreference;
