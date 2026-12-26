import { haptic } from "../utils/haptics";
import React, { useMemo, useState, type CSSProperties } from "react";
import { BasicComponent, type BasicComponentColors } from "../basic/BasicComponent";
import {
  DropdownArrowEndAction,
  type DropdownColors,
  type DropdownEntry,
} from "../basic/Dropdown";
import { ListPopup, type PopupPositionProviderAlign } from "../basic/ListPopup";

export interface DropdownOption {
  label: string;
  summary?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface DropdownPreferenceProps {
  title: string;
  titleColor?: BasicComponentColors;
  summary?: string;
  summaryColor?: BasicComponentColors;
  /** Single-group list of string labels or option objects */
  items?: (string | DropdownOption)[];
  /** Multi-group upstream DropdownEntry list */
  entries?: DropdownEntry[];
  onExpandedChange?: (expanded: boolean) => void;
  selectedIndex?: number;
  onSelectedIndexChange?: (index: number) => void;
  startAction?: React.ReactNode;
  endActions?: React.ReactNode;
  bottomAction?: React.ReactNode;
  insideMargin?: CSSProperties["padding"];
  holdDownState?: boolean;
  enabled?: boolean;
  enableWindowDim?: boolean;
  collapseOnSelection?: boolean;
  dropdownColors?: DropdownColors;
  alignment?: PopupPositionProviderAlign;
  maxHeight?: number;
  renderInRootScaffold?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function DropdownPreference({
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
  enableWindowDim = true,
  collapseOnSelection,
  dropdownColors,
  alignment = "End",
  maxHeight,
  className,
  style,
}: DropdownPreferenceProps) {
  const [open, setExpanded] = useState(false);
  const setOpen = (next: boolean) => {
    if (next && !open) haptic("context");
    setExpanded(next);
    onExpandedChange?.(next);
  };
  const [isHoldDown, setIsHoldDown] = useState(false);

  const normalizedEntries = useMemo<DropdownEntry[]>(() => {
    if (entries) return entries.filter((g) => g.items.length > 0);
    if (!items || items.length === 0) return [];
    return [
      {
        enabled: true,
        items: items.map((opt, idx) => {
          const o: DropdownOption = typeof opt === "string" ? { label: opt } : opt;
          return {
            text: o.label,
            summary: o.summary,
            icon: o.icon,
            selected: idx === selectedIndex,
            enabled: !o.disabled,
            onClick: () => onSelectedIndexChange?.(idx),
          };
        }),
      },
    ];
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
    if (!raw) return "";
    return typeof raw === "string" ? raw : raw.label;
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
        aria-haspopup="listbox"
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

      {hasEntries ? (
        <ListPopup
          show={open}
          entries={normalizedEntries}
          alignment={alignment}
          enableWindowDim={enableWindowDim}
          collapseOnSelection={resolvedCollapse}
          dropdownColors={dropdownColors}
          maxHeight={maxHeight}
          onDismissRequest={() => setOpen(false)}
          onDismissFinished={() => setIsHoldDown(false)}
        />
      ) : null}
    </div>
  );
}

export const OverlayDropdownPreference = DropdownPreference;
export const WindowDropdownPreference = DropdownPreference;
