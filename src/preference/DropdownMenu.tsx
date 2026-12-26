import { haptic } from "../utils/haptics";
import { BasicComponent } from "../basic/BasicComponent";
import React, { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  DropdownArrowEndAction,
  DropdownDefaults,
  type DropdownColors,
  type DropdownEntry,
  type DropdownItem,
} from "../basic/Dropdown";
import { IconButton } from "../basic/IconButton";
import {
  ListPopup,
  type ListPopupItem,
  type PopupPositionProviderAlign,
} from "../basic/ListPopup";
import { cn } from "../utils/cn";

export interface DropdownMenuItem {
  label: string;
  summary?: string;
  icon?: React.ReactNode;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children?: DropdownMenuItem[];
}

export interface DropdownMenuProps {
  items?: DropdownMenuItem[];
  entries?: DropdownEntry[];
  /** Controlled expanded state */
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Initial state when uncontrolled */
  defaultExpanded?: boolean;
  enabled?: boolean;
  title?: string;
  summary?: string;
  label?: string;
  align?: "start" | "end";
  alignment?: PopupPositionProviderAlign;
  dropdownColors?: DropdownColors;
  collapseOnSelection?: boolean;
  minWidth?: number;
  maxHeight?: number;
  enableWindowDim?: boolean;
  renderInRootScaffold?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}

function toListPopupEntries(
  items?: DropdownMenuItem[],
  entries?: DropdownEntry[],
): DropdownEntry[] {
  if (entries) return entries;
  if (!items || items.length === 0) return [];
  const convert = (it: DropdownMenuItem): DropdownItem => ({
    text: it.label,
    summary: it.summary,
    icon: it.icon,
    selected: it.selected,
    enabled: !it.disabled,
    onClick: it.onClick,
    children: it.children?.map(convert),
  });
  return [{ items: items.map(convert), enabled: true }];
}

export function DropdownMenu({
  items,
  entries,
  expanded: controlledExpanded,
  onExpandedChange,
  defaultExpanded = false,
  enabled = true,
  title,
  summary,
  label,
  align,
  alignment,
  dropdownColors,
  collapseOnSelection,
  minWidth = DropdownDefaults.MinWidth,
  maxHeight,
  enableWindowDim = true,
  className,
  style,
  children,
}: DropdownMenuProps) {
  const [internalOpen, setInternalOpen] = useState(defaultExpanded);
  const [holdDown, setHoldDown] = useState(false);
  const open = controlledExpanded ?? internalOpen;
  const setOpen = (next: boolean) => {
    if (next && !open) haptic("context");
    if (next) setHoldDown(true);
    setInternalOpen(next);
    onExpandedChange?.(next);
  };

  const resolvedEntries = useMemo(
    () => toListPopupEntries(items, entries),
    [items, entries],
  );
  const nonEmptyGroups = resolvedEntries.filter((g) => g.items.length > 0);
  const hasItems = nonEmptyGroups.length > 0;
  const isEnabled = enabled && hasItems;
  const resolvedCollapse = collapseOnSelection ?? nonEmptyGroups.length <= 1;

  return (
    <div className={cn("relative", !title && "inline-block", className)} style={style}>
      {title ? <BasicComponent title={title} summary={summary} enabled={isEnabled}
        holdDownState={holdDown} onClick={() => setOpen(!open)}
        aria-expanded={open} aria-haspopup="listbox"
        endActions={<DropdownArrowEndAction enabled={isEnabled} />} /> : <button
        type="button"
        disabled={!isEnabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => isEnabled && setOpen(!open)}
        className={cn(
          "inline-flex items-center gap-2 rounded-[10px] px-3 py-2 text-[14px] font-medium transition-colors",
          isEnabled
            ? "cursor-pointer hover:bg-black/[0.05] dark:hover:bg-white/[0.07]"
            : "cursor-not-allowed opacity-40",
          holdDown && "bg-black/[0.05] dark:bg-white/[0.07]",
        )}
      >
        {children ?? <span>{label ?? "Menu"}</span>}
        <DropdownArrowEndAction enabled={isEnabled} />
      </button>}

      {hasItems ? (
        <ListPopup
          show={open}
          entries={resolvedEntries}
          align={align}
          alignment={alignment}
          dropdownColors={dropdownColors}
          collapseOnSelection={resolvedCollapse}
          minWidth={minWidth}
          maxHeight={maxHeight}
          enableWindowDim={enableWindowDim}
          onDismissRequest={() => setOpen(false)}
          onDismissFinished={() => setHoldDown(false)}
        />
      ) : null}
    </div>
  );
}

export interface IconDropdownMenuProps {
  icon?: React.ReactNode;
  items?: DropdownMenuItem[] | ListPopupItem[];
  entries?: DropdownEntry[];
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  enabled?: boolean;
  backgroundColor?: string;
  cornerRadius?: number;
  minWidth?: number;
  minHeight?: number;
  dropdownColors?: DropdownColors;
  collapseOnSelection?: boolean;
  align?: "start" | "end";
  alignment?: PopupPositionProviderAlign;
  maxHeight?: number;
  enableWindowDim?: boolean;
  renderInRootScaffold?: boolean;
  surface?: React.CSSProperties;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}

function IconDropdownMenuImpl({
  icon,
  items,
  entries,
  expanded: controlledExpanded,
  onExpandedChange,
  enabled = true,
  backgroundColor,
  cornerRadius,
  minWidth,
  minHeight,
  dropdownColors,
  collapseOnSelection,
  defaultCollapseAllGroups = false,
  align,
  alignment,
  maxHeight,
  enableWindowDim = true,
  surface,
  ariaLabel = "More options",
  className,
  style,
  children,
}: IconDropdownMenuProps & { defaultCollapseAllGroups?: boolean }) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [holdDown, setHoldDown] = useState(false);
  const open = controlledExpanded ?? internalOpen;
  const setOpen = (next: boolean) => {
    if (next && !open) haptic("context");
    if (next) setHoldDown(true);
    setInternalOpen(next);
    onExpandedChange?.(next);
  };

  const resolvedEntries = useMemo<DropdownEntry[]>(() => {
    if (entries) return entries;
    if (!items || items.length === 0) return [];
    const convert = (it: DropdownMenuItem | ListPopupItem): DropdownItem => ({
      text: it.label,
      summary: it.summary,
      icon: it.icon,
      selected: it.selected,
      enabled: !it.disabled,
      onClick: it.onClick,
      children: it.children?.map(convert),
    });
    return [{ items: items.map(convert), enabled: true }];
  }, [items, entries]);

  const nonEmptyGroups = resolvedEntries.filter((g) => g.items.length > 0);
  const hasItems = nonEmptyGroups.length > 0;
  const isEnabled = enabled && hasItems;
  const resolvedCollapse =
    collapseOnSelection ?? (defaultCollapseAllGroups ? true : nonEmptyGroups.length <= 1);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isEnabled && open) setOpen(false);
  }, [isEnabled, open]);

  return (
    <div ref={triggerRef} className={cn("relative inline-block", className)} style={style}>
      <IconButton
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        enabled={isEnabled}
        holdDownState={holdDown}
        backgroundColor={backgroundColor}
        cornerRadius={cornerRadius}
        minWidth={minWidth}
        minHeight={minHeight}
        onClick={() => isEnabled && setOpen(!open)}
      >
        {children ?? icon}
      </IconButton>

      {hasItems ? (
        <ListPopup
          show={open}
          entries={resolvedEntries}
          align={align}
          alignment={alignment}
          dropdownColors={dropdownColors}
          collapseOnSelection={resolvedCollapse}
          maxHeight={maxHeight}
          enableWindowDim={enableWindowDim}
          style={surface}
          onDismissRequest={() => setOpen(false)}
          onDismissFinished={() => setHoldDown(false)}
        />
      ) : null}
    </div>
  );
}

export function IconDropdownMenu(props: IconDropdownMenuProps) {
  return <IconDropdownMenuImpl {...props} />;
}

export const OverlayDropdownMenu = DropdownMenu;
export const WindowDropdownMenu = DropdownMenu;
export const OverlayIconDropdownMenu = IconDropdownMenu;
export const WindowIconDropdownMenu = IconDropdownMenu;

export function OverlayIconCascadingDropdownMenu(props: IconDropdownMenuProps) {
  return <IconDropdownMenuImpl {...props} defaultCollapseAllGroups />;
}

export const WindowIconCascadingDropdownMenu = OverlayIconCascadingDropdownMenu;
