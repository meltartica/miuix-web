// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// 1:1 port of `miuix-ui/.../basic/Dropdown.kt`.

import React from "react";
import { CallOutMenu } from "../icons/symbols/CallOutMenu";
import { Next } from "../icons/symbols/Next";
import { Ok } from "../icons/symbols/Ok";
import { SymbolWeights } from "../icons/symbolDecoder";
import { SymbolIcon } from "../icons/SymbolIcon";
import { cn } from "../utils/cn";

export interface DropdownColors {
  contentColor: string;
  summaryColor: string;
  containerColor: string;
  selectedContentColor: string;
  selectedSummaryColor: string;
  selectedContainerColor: string;
  selectedIndicatorColor: string;
}

export interface DropdownItem {
  text: string;
  summary?: string;
  icon?: React.ReactNode;
  selected?: boolean;
  enabled?: boolean;
  onClick?: () => void;
  children?: DropdownItem[];
}

export interface DropdownEntry {
  items: DropdownItem[];
  enabled?: boolean;
}

export const DropdownDefaults = {
  MinHeight: 56,
  MinWidth: 200,
  CheckIconSize: 16,
  ArrowSize: { width: 10, height: 16 } as const,
  ChevronSize: { width: 16, height: 32 } as const,
  IconMinSize: 26,
  MaxItemTextWidth: 216,
  InsideHorizontalPadding: 20,
  DialogHorizontalPadding: 28,
  FirstLastVerticalPadding: 20,
  MiddleVerticalPadding: 12,
  IconEndPadding: 12,
  CheckIconStartPadding: 12,
  dropdownColors: (overrides?: Partial<DropdownColors>): DropdownColors => ({
    contentColor: overrides?.contentColor ?? "var(--miuix-on-surface-container)",
    summaryColor: overrides?.summaryColor ?? "var(--miuix-on-surface-variant-summary)",
    containerColor: overrides?.containerColor ?? "var(--miuix-surface-container)",
    selectedContentColor: overrides?.selectedContentColor ?? "var(--miuix-primary)",
    selectedSummaryColor: overrides?.selectedSummaryColor ?? "var(--miuix-primary)",
    selectedContainerColor: overrides?.selectedContainerColor ?? "var(--miuix-surface-container)",
    selectedIndicatorColor: overrides?.selectedIndicatorColor ?? "var(--miuix-primary)",
  }),
  dialogDropdownColors: (overrides?: Partial<DropdownColors>): DropdownColors => ({
    contentColor: overrides?.contentColor ?? "var(--miuix-on-surface-container)",
    summaryColor: overrides?.summaryColor ?? "var(--miuix-on-surface-variant-summary)",
    containerColor: overrides?.containerColor ?? "var(--miuix-surface-container)",
    selectedContentColor: overrides?.selectedContentColor ?? "var(--miuix-on-tertiary-container)",
    selectedSummaryColor: overrides?.selectedSummaryColor ?? "var(--miuix-on-tertiary-container)",
    selectedContainerColor: overrides?.selectedContainerColor ?? "var(--miuix-tertiary-container)",
    selectedIndicatorColor: overrides?.selectedIndicatorColor ?? "var(--miuix-on-tertiary-container)",
  }),
} as const;

export interface DropdownArrowEndActionProps {
  enabled?: boolean;
  color?: string;
  disabledColor?: string;
  className?: string;
}

/**
 * Exact upstream `DropdownArrowEndAction` (`10×16` container with `CallOutMenu`).
 */
export function DropdownArrowEndAction({
  enabled = true,
  color = "var(--miuix-on-surface-variant-actions)",
  disabledColor = "var(--miuix-disabled-on-secondary-variant)",
  className,
}: DropdownArrowEndActionProps) {
  return (
    <span
      className={cn(
        "flex h-4 w-[10px] shrink-0 items-center justify-center overflow-visible",
        className,
      )}
      style={{ color: enabled ? color : disabledColor }}
    >
      <SymbolIcon symbol={CallOutMenu} size={32} weight={SymbolWeights.Light} style={{ width: 14, maxWidth: "none" }} />
    </span>
  );
}

export interface DropdownImplProps {
  text?: string;
  item?: DropdownItem;
  summary?: string;
  icon?: React.ReactNode;
  isSelected?: boolean;
  selected?: boolean;
  enabled?: boolean;
  dialogMode?: boolean;
  hasSubmenu?: boolean;
  expanded?: boolean;
  isFirst?: boolean;
  isLast?: boolean;
  dropdownColors?: DropdownColors;
  onClick?: () => void;
  className?: string;
}

export function DropdownImpl({
  text,
  item,
  summary,
  icon,
  isSelected,
  selected,
  enabled,
  dialogMode = false,
  hasSubmenu = false,
  isFirst = false,
  isLast = false,
  dropdownColors,
  expanded,
  onClick,
  className,
}: DropdownImplProps) {
  const resolvedText = item?.text ?? text ?? "";
  const resolvedSummary = item?.summary ?? summary;
  const resolvedIcon = item?.icon ?? icon;
  const resolvedSelected = item?.selected ?? isSelected ?? selected ?? false;
  const resolvedEnabled = (item?.enabled ?? enabled) !== false;
  const colors =
    dropdownColors ??
    (dialogMode ? DropdownDefaults.dialogDropdownColors() : DropdownDefaults.dropdownColors());

  const hPad = dialogMode
    ? DropdownDefaults.DialogHorizontalPadding
    : DropdownDefaults.InsideHorizontalPadding;
  const pt =
    !dialogMode && isFirst
      ? DropdownDefaults.FirstLastVerticalPadding
      : DropdownDefaults.MiddleVerticalPadding;
  const pb =
    !dialogMode && isLast
      ? DropdownDefaults.FirstLastVerticalPadding
      : DropdownDefaults.MiddleVerticalPadding;

  const textColor = !resolvedEnabled
    ? "var(--miuix-disabled-on-secondary-variant)"
    : resolvedSelected
      ? colors.selectedContentColor
      : colors.contentColor;
  const summaryColor = !resolvedEnabled
    ? "var(--miuix-disabled-on-secondary-variant)"
    : resolvedSelected
      ? colors.selectedSummaryColor
      : colors.summaryColor;
  const indicatorColor = !resolvedEnabled
    ? "var(--miuix-disabled-on-secondary-variant)"
    : colors.selectedIndicatorColor;

  return (
    <button
      type="button"
      role="option"
      aria-selected={resolvedSelected}
      aria-haspopup={hasSubmenu ? "listbox" : undefined}
      aria-expanded={hasSubmenu ? Boolean(expanded) : undefined}
      disabled={!resolvedEnabled}
      onClick={resolvedEnabled ? (onClick ?? item?.onClick) : undefined}
      style={{
        minHeight: dialogMode ? DropdownDefaults.MinHeight : undefined,
        paddingLeft: hPad,
        paddingRight: hPad,
        paddingTop: pt,
        paddingBottom: pb,
        backgroundColor: resolvedSelected ? colors.selectedContainerColor : colors.containerColor,
      }}
      className={cn(
        "flex w-full items-center justify-between text-start text-[16px] leading-tight transition-colors",
        resolvedEnabled
          ? "cursor-pointer hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
          : "cursor-not-allowed",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center">
        {resolvedIcon ? (
          <span
            style={{
              minWidth: DropdownDefaults.IconMinSize,
              marginInlineEnd: DropdownDefaults.IconEndPadding,
              color: textColor,
            }}
            className="flex shrink-0 items-center justify-center"
          >
            {resolvedIcon}
          </span>
        ) : null}
        <div
          style={{ maxWidth: dialogMode ? undefined : DropdownDefaults.MaxItemTextWidth }}
          className="min-w-0 flex-1"
        >
          <div className="truncate font-medium leading-[21px]" style={{ color: textColor }}>
            {resolvedText}
          </div>
          {resolvedSummary ? (
            <div className="truncate text-[14px] leading-[19px]" style={{ color: summaryColor }}>
              {resolvedSummary}
            </div>
          ) : null}
        </div>
      </div>
      <span
        style={{
          marginInlineStart: DropdownDefaults.CheckIconStartPadding,
          width: hasSubmenu ? DropdownDefaults.ChevronSize.width : DropdownDefaults.CheckIconSize,
          height: hasSubmenu ? DropdownDefaults.ChevronSize.height : DropdownDefaults.CheckIconSize,
          color: hasSubmenu ? textColor : indicatorColor,
        }}
        className="flex shrink-0 items-center justify-center"
      >
        {hasSubmenu ? (
          <SymbolIcon
            symbol={Next}
            size={16}
            weight={SymbolWeights.Regular}
            className="rtl:-scale-x-100"
          />
        ) : (
          <SymbolIcon
            symbol={Ok}
            size={16}
            weight={SymbolWeights.Max}
            style={{ opacity: resolvedSelected ? 1 : 0 }}
          />
        )}
      </span>
    </button>
  );
}
