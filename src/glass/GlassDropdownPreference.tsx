import { haptic } from "../utils/haptics";
import React, { useRef, useState, type CSSProperties } from "react";
import { useFolmeSpring } from "../anim/folmeSpring";
import { BasicComponent, type BasicComponentColors } from "../basic/BasicComponent";
import { type DropdownEntry } from "../basic/ListPopup";
import { SymbolWeights } from "../icons/symbolDecoder";
import { SymbolIcon } from "../icons/SymbolIcon";
import { CallOutMenu } from "../icons/symbols/CallOutMenu";
import type { GlassMaterialVariant } from "../material/GlassMaterials";
import type { DropdownOption, DropdownPreferenceProps } from "../preference/DropdownPreference";
import { cn } from "../utils/cn";
import { GlassDropdownPopup, type GlassDropdownItem } from "./GlassDropdownPopup";
import { GlassMotion } from "./GlassMotion";

export interface GlassDropdownPreferenceProps extends DropdownPreferenceProps {
  titleColor?: BasicComponentColors;
  summaryColor?: BasicComponentColors;
  entry?: DropdownEntry;
  entries?: DropdownEntry[];
  collapseOnSelection?: boolean;
  insideMargin?: CSSProperties["padding"];
  cornerRadius?: number;
  material?: GlassMaterialVariant;
  stroke?: string | null;
  alpha?: number;
  showValue?: boolean;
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
  cornerRadius,
  material,
  stroke,
  alpha = 1,
  showValue = true,
  onExpandedChange,
  enabled = true,
  className,
  style,
}: GlassDropdownPreferenceProps) {
  const [open, setOpen] = useState(false);
  const [popupMounted, setPopupMounted] = useState(false);
  const valueAnchorRef = useRef<HTMLDivElement>(null);
  const valueAlpha = useFolmeSpring(open ? 0 : 1, GlassMotion.default());

  const setExpanded = (next: boolean) => {
    if (next && !open) haptic("context");
    setOpen(next);
    if (next) setPopupMounted(true);
    onExpandedChange?.(next);
  };

  const nonEmptyEntries = (entries ?? (entry ? [entry] : undefined))?.filter(
    (g) => g.items.length > 0,
  );
  const resolvedCollapse =
    collapseOnSelection ?? (nonEmptyEntries ? nonEmptyEntries.length <= 1 : true);

  const normalized: DropdownOption[] = items.map((item) =>
    typeof item === "string" ? { label: item } : item,
  );
  const mappedItems: GlassDropdownItem[] = nonEmptyEntries
    ? nonEmptyEntries.flatMap((g, groupIdx) => {
        const groupItems: GlassDropdownItem[] = g.items.map((item) => ({
          label: item.text,
          summary: item.summary,
          icon: item.icon,
          selected: item.selected,
          disabled: g.enabled === false || item.enabled === false,
          onClick: item.onClick,
        }));
        return groupIdx < nonEmptyEntries.length - 1
          ? [...groupItems, { label: "", divider: true }]
          : groupItems;
      })
    : normalized.map((opt, idx) => ({
        label: opt.label,
        summary: opt.summary,
        icon: opt.icon,
        disabled: opt.disabled,
        selected: idx === selectedIndex,
        onClick: () => onSelectedIndexChange?.(idx),
      }));

  const currentLabel = nonEmptyEntries
    ? mappedItems
        .filter((i) => !i.divider && i.selected)
        .map((i) => i.label)
        .join("\n")
    : normalized[selectedIndex]?.label ?? "";
  const isEnabled = enabled && mappedItems.length > 0;
  const actionColor = isEnabled
    ? "var(--miuix-on-surface-variant-actions)"
    : "var(--miuix-disabled-on-secondary-variant)";
  const clampedValueAlpha = Math.max(0, Math.min(1, valueAlpha));
  const valueBlurPx = (1 - clampedValueAlpha) * 4;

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
        holdDownState={open || popupMounted}
        onClick={() => setExpanded(!open)}
        endActions={
          <div
            ref={valueAnchorRef}
            style={{
              opacity: clampedValueAlpha < 0.999 ? clampedValueAlpha : undefined,
              filter: valueBlurPx > 0.1 ? `blur(${valueBlurPx.toFixed(1)}px)` : undefined,
            }}
            className="flex items-center gap-2"
          >
            {showValue && currentLabel ? (
              <span
                style={{ color: actionColor }}
                className="whitespace-pre-line text-right text-[14px]"
              >
                {currentLabel}
              </span>
            ) : null}
            <span className="inline-flex h-4 w-2.5 items-center justify-center overflow-visible">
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
        onDismissFinished={() => setPopupMounted(false)}
        valueAnchorRef={valueAnchorRef}
        collapseOnSelection={resolvedCollapse}
        cornerRadius={cornerRadius}
        material={material}
        stroke={stroke}
        alpha={alpha}
        items={mappedItems}
      />
    </div>
  );
}
