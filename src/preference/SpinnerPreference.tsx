import { haptic } from "../utils/haptics";
import React, { useMemo, useState, type CSSProperties } from "react";
import { BasicComponent, type BasicComponentColors } from "../basic/BasicComponent";
import {
  DropdownArrowEndAction,
  type DropdownColors,
  type DropdownEntry,
  type DropdownItem,
} from "../basic/Dropdown";
import { ListPopup, type PopupPositionProviderAlign } from "../basic/ListPopup";
import { OverlayDropdownDialog } from "./DropdownPopup";

export interface SpinnerEntry {
  icon?: React.ReactNode;
  title?: string;
  summary?: string;
  label?: string;
  enabled?: boolean;
  onClick?: () => void;
}

export interface SpinnerPreferenceProps {
  title: string;
  titleColor?: BasicComponentColors;
  summary?: string;
  summaryColor?: BasicComponentColors;
  items?: (string | SpinnerEntry)[];
  entries?: DropdownEntry[];
  onExpandedChange?: (expanded: boolean) => void;
  selectedIndex?: number;
  onSelectedIndexChange?: (index: number) => void;
  startAction?: React.ReactNode;
  bottomAction?: React.ReactNode;
  insideMargin?: CSSProperties["padding"];
  holdDownState?: boolean;
  enabled?: boolean;
  mode?: "Popup" | "Dialog";
  dialogTitle?: string;
  dialogButtonString?: string;
  dismissText?: string;
  dropdownColors?: DropdownColors;
  spinnerColors?: DropdownColors;
  collapseOnSelection?: boolean;
  alignment?: PopupPositionProviderAlign;
  enableWindowDim?: boolean;
  maxHeight?: number;
  renderInRootScaffold?: boolean;
  className?: string;
  style?: CSSProperties;
}

function getEntryTitle(item: string | SpinnerEntry): string {
  return typeof item === "string" ? item : (item.title ?? item.label ?? "");
}

export function SpinnerPreference({
  title,
  titleColor,
  summary,
  summaryColor,
  items,
  entries,
  onExpandedChange,
  selectedIndex = 0,
  onSelectedIndexChange,
  startAction,
  bottomAction,
  insideMargin,
  holdDownState = false,
  enabled = true,
  mode = "Popup",
  dialogTitle,
  dialogButtonString,
  dismissText,
  dropdownColors,
  spinnerColors,
  collapseOnSelection,
  alignment = "End",
  enableWindowDim = true,
  maxHeight,
  className,
  style,
}: SpinnerPreferenceProps) {
  const [open, setExpanded] = useState(false);
  const setOpen = (next: boolean) => {
    if (next && !open) haptic("context");
    setExpanded(next);
    onExpandedChange?.(next);
  };
  const [isHoldDown, setIsHoldDown] = useState(false);
  const resolvedColors = spinnerColors ?? dropdownColors;

  const normalizedEntries = useMemo<DropdownEntry[]>(() => {
    if (entries) return entries.filter((g) => g.items.length > 0);
    if (!items || items.length === 0) return [];
    const mapped: DropdownItem[] = items.map((opt, idx) => {
      const isStr = typeof opt === "string";
      const label = getEntryTitle(opt);
      return {
        text: label,
        summary: isStr ? undefined : opt.summary,
        icon: isStr ? undefined : opt.icon,
        selected: idx === selectedIndex,
        enabled: isStr ? true : opt.enabled !== false,
        onClick: () => {
          // Upstream order: onSelectedIndexChange then item.onClick.
          onSelectedIndexChange?.(idx);
          if (!isStr) opt.onClick?.();
        },
      };
    });
    return [{ items: mapped, enabled: true }];
  }, [entries, items, selectedIndex, onSelectedIndexChange]);

  const hasEntries = normalizedEntries.length > 0;
  const actualEnabled = enabled && hasEntries;
  const resolvedCollapse = collapseOnSelection ?? normalizedEntries.length <= 1;

  const selectedLabel = useMemo(() => {
    if (entries) {
      return normalizedEntries
        .flatMap((g) => g.items)
        .filter((i) => i.selected)
        .map((i) => i.text)
        .join("\n");
    }
    const raw = items?.[selectedIndex];
    return raw ? getEntryTitle(raw) : "";
  }, [entries, normalizedEntries, items, selectedIndex]);

  const actionColor = actualEnabled
    ? "var(--miuix-on-surface-variant-actions)"
    : "var(--miuix-disabled-on-secondary-variant)";

  return (
    <div className="relative">
      <BasicComponent
        title={title}
        titleColor={titleColor}
        summary={summary}
        summaryColor={summaryColor}
        startAction={startAction}
        bottomAction={bottomAction}
        insideMargin={insideMargin}
        holdDownState={holdDownState || isHoldDown}
        enabled={actualEnabled}
        role="combobox"
        aria-haspopup={mode === "Dialog" ? "dialog" : "listbox"}
        aria-expanded={open}
        onClick={() => {
          if (!actualEnabled) return;
          setIsHoldDown(true);
          setOpen(true);
        }}
        className={className}
        style={style}
        endActions={
          <div className="flex min-w-0 items-center gap-2">
            {selectedLabel ? (
              <span
                className="max-w-[160px] truncate whitespace-pre-line text-end text-[14px] leading-[19px]"
                style={{ color: actionColor }}
              >
                {selectedLabel}
              </span>
            ) : null}
            <DropdownArrowEndAction enabled={actualEnabled} />
          </div>
        }
      />

      {hasEntries && mode === "Popup" ? (
        <ListPopup
          show={open}
          entries={normalizedEntries}
          alignment={alignment}
          enableWindowDim={enableWindowDim}
          collapseOnSelection={resolvedCollapse}
          dropdownColors={resolvedColors}
          maxHeight={maxHeight}
          onDismissRequest={() => setOpen(false)}
          onDismissFinished={() => setIsHoldDown(false)}
        />
      ) : null}

      {hasEntries && mode === "Dialog" ? (
        <OverlayDropdownDialog
          show={open}
          title={dialogTitle ?? title}
          entries={normalizedEntries}
          dismissText={dialogButtonString ?? dismissText ?? "Cancel"}
          dropdownColors={resolvedColors}
          onDismissRequest={() => setOpen(false)}
          onDismissFinished={() => setIsHoldDown(false)}
          onItemClick={() => {
            if (resolvedCollapse) setOpen(false);
          }}
        />
      ) : null}
    </div>
  );
}

export const OverlaySpinnerPreference = SpinnerPreference;
export const WindowSpinnerPreference = SpinnerPreference;
