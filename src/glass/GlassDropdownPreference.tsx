import React, { useState, type CSSProperties } from "react";
import { BasicComponent, type BasicComponentColors } from "../basic/BasicComponent";
import { type DropdownEntry } from "../basic/ListPopup";
import { SymbolWeights } from "../icons/symbolDecoder";
import { SymbolIcon } from "../icons/SymbolIcon";
import { CallOutMenu } from "../icons/symbols";
import type { DropdownPreferenceProps } from "../preference/DropdownPreference";
import { cn } from "../utils/cn";
import { GlassDropdownPopup, type GlassDropdownItem } from "./GlassDropdownPopup";

export interface GlassDropdownPreferenceProps extends DropdownPreferenceProps {
  titleColor?: BasicComponentColors;
  summaryColor?: BasicComponentColors;
  entry?: DropdownEntry;
  entries?: DropdownEntry[];
  collapseOnSelection?: boolean;
  insideMargin?: CSSProperties["padding"];
  onExpandedChange?: (expanded: boolean) => void;
  style?: CSSProperties;
}

export function GlassDropdownPreference({
  title,
  titleColor,
  summary,
  summaryColor,
  items = [],
  selectedIndex = 0,
  onSelectedIndexChange,
  entry,
  entries,
  collapseOnSelection,
  startAction,
  bottomAction,
  insideMargin,
  showValue = true,
  onExpandedChange,
  enabled = true,
  className,
  style,
}: GlassDropdownPreferenceProps) {
  const [open, setOpen] = useState(false);

  const setExpanded = (next: boolean) => {
    setOpen(next);
    onExpandedChange?.(next);
  };

  const resolvedEntries = entries ?? (entry ? [entry] : undefined);
  const resolvedCollapse =
    collapseOnSelection ?? (resolvedEntries ? resolvedEntries.length <= 1 : true);

  const normalized = items.map((item) =>
    typeof item === "string" ? { title: item } : item,
  );
  const mappedItems: GlassDropdownItem[] = resolvedEntries
    ? resolvedEntries.flatMap((g) =>
        g.items.map((item) => ({
          label: item.text,
          summary: item.summary,
          selected: item.selected,
          disabled: g.enabled === false || item.enabled === false,
          onClick: item.onClick,
        })),
      )
    : normalized.map((opt, idx) => ({
        label: opt.title,
        summary: opt.summary,
        selected: idx === selectedIndex,
        onClick: () => onSelectedIndexChange?.(idx),
      }));

  const currentLabel = resolvedEntries
    ? mappedItems.find((i) => i.selected)?.label ?? ""
    : normalized[selectedIndex]?.title ?? "";
  const isEnabled = enabled && mappedItems.length > 0;
  const actionColor = isEnabled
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
        enabled={isEnabled}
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

      <GlassDropdownPopup
        open={open}
        onDismissRequest={() => setExpanded(false)}
        collapseOnSelection={resolvedCollapse}
        items={mappedItems}
      />
    </div>
  );
}
