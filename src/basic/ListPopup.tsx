import React, { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useFolmeSpring } from "../anim/folmeSpring";
import { DismissStateContext } from "../utils/dismissState";
import { SymbolWeights } from "../icons/symbolDecoder";
import { SymbolIcon } from "../icons/SymbolIcon";
import { Next, Ok } from "../icons/symbols";
import { cn } from "../utils/cn";

export type PopupPositionProviderAlign =
  | "Start"
  | "End"
  | "TopStart"
  | "TopEnd"
  | "BottomStart"
  | "BottomEnd";

export const PopupPositionProvider = {
  Align: {
    Start: "Start" as const,
    End: "End" as const,
    TopStart: "TopStart" as const,
    TopEnd: "TopEnd" as const,
    BottomStart: "BottomStart" as const,
    BottomEnd: "BottomEnd" as const,
  },
};

export interface DropdownColors {
  contentColor: string;
  summaryColor: string;
  containerColor: string;
  selectedContentColor: string;
  selectedSummaryColor: string;
  selectedContainerColor: string;
  selectedIndicatorColor: string;
}

export const DropdownDefaults = {
  dropdownColors: (overrides?: Partial<DropdownColors>): DropdownColors => ({
    contentColor: overrides?.contentColor ?? "var(--miuix-on-surface)",
    summaryColor: overrides?.summaryColor ?? "var(--miuix-on-surface-variant-summary)",
    containerColor: overrides?.containerColor ?? "transparent",
    selectedContentColor: overrides?.selectedContentColor ?? "var(--miuix-on-tertiary-container)",
    selectedSummaryColor: overrides?.selectedSummaryColor ?? "var(--miuix-on-tertiary-container)",
    selectedContainerColor: overrides?.selectedContainerColor ?? "transparent",
    selectedIndicatorColor:
      overrides?.selectedIndicatorColor ?? "var(--miuix-on-tertiary-container)",
  }),
};

export const ListPopupDefaults = {
  MinWidth: 160,
  DropdownPositionProvider: { align: "Start" as PopupPositionProviderAlign },
};

export interface DropdownItem {
  text: string;
  enabled?: boolean;
  selected?: boolean;
  onClick?: () => void;
  icon?: ReactNode;
  summary?: string;
  children?: DropdownItem[];
}

export interface DropdownEntry {
  items: DropdownItem[];
  enabled?: boolean;
}

export interface ListPopupItem {
  label: string;
  summary?: string;
  value?: string;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children?: ListPopupItem[];
}

export function ListPopupColumn({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("flex flex-col", className)}>{children}</div>;
}

export interface DropdownImplProps {
  text: string;
  optionSize: number;
  isSelected: boolean;
  index: number;
  dropdownColors?: DropdownColors;
  enabled?: boolean;
  onSelectedIndexChange: (index: number) => void;
}

export function DropdownImpl({
  text,
  optionSize,
  isSelected,
  index,
  dropdownColors,
  enabled = true,
  onSelectedIndexChange,
}: DropdownImplProps) {
  const colors = dropdownColors ?? DropdownDefaults.dropdownColors();
  const isFirst = index === 0;
  const isLast = index === optionSize - 1;

  return (
    <button
      type="button"
      role="option"
      aria-selected={isSelected}
      disabled={!enabled}
      onClick={() => {
        if (enabled) onSelectedIndexChange(index);
      }}
      style={{
        backgroundColor: isSelected ? colors.selectedContainerColor : colors.containerColor,
        color: isSelected ? colors.selectedContentColor : colors.contentColor,
      }}
      className={cn(
        "flex w-full items-center justify-between gap-4 px-5 text-left transition-colors",
        isFirst ? "pt-4" : "pt-3",
        isLast ? "pb-4" : "pb-3",
        !isSelected && "hover:bg-black/[0.04] dark:hover:bg-white/[0.05]",
        !enabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer",
      )}
    >
      <span className="truncate text-[16px] font-medium">{text}</span>
      {isSelected ? (
        <SymbolIcon
          symbol={Ok}
          size={16}
          weight={SymbolWeights.Max}
          color={colors.selectedIndicatorColor}
        />
      ) : null}
    </button>
  );
}

export interface ListPopupProps {
  open?: boolean;
  show?: boolean;
  onDismissRequest?: () => void;
  onDismissFinished?: () => void;
  items?: ListPopupItem[];
  entries?: DropdownEntry[];
  align?: "start" | "end";
  alignment?: PopupPositionProviderAlign;
  enableWindowDim?: boolean;
  maxHeight?: number;
  minWidth?: number;
  renderInRootScaffold?: boolean;
  dropdownColors?: DropdownColors;
  collapseOnSelection?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

const POPUP_SPRING = { damping: 0.82, stiffness: 362.5 } as const;

export function ListPopup({
  open: openProp,
  show: showProp,
  onDismissRequest,
  onDismissFinished,
  items,
  entries,
  align,
  alignment,
  enableWindowDim = true,
  maxHeight,
  minWidth = 200,
  dropdownColors,
  collapseOnSelection = true,
  className,
  style,
  children,
}: ListPopupProps) {
  const isOpen = showProp ?? openProp ?? false;
  const resolvedAlign: "start" | "end" =
    align ??
    (alignment === "Start" || alignment === "TopStart" || alignment === "BottomStart"
      ? "start"
      : alignment === "End" || alignment === "TopEnd" || alignment === "BottomEnd"
        ? "end"
        : "end");

  const ref = useRef<HTMLDivElement>(null);
  const [stack, setStack] = useState<{ title: string; items: ListPopupItem[] }[]>([]);
  const [mounted, setMounted] = useState(isOpen);

  const fraction = useFolmeSpring(isOpen ? 1 : 0, POPUP_SPRING);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
    } else {
      setStack([]);
      const t = setTimeout(() => {
        setMounted(false);
        onDismissFinished?.();
      }, 220);
      return () => clearTimeout(t);
    }
  }, [isOpen, onDismissFinished]);

  useEffect(() => {
    if (!isOpen || !onDismissRequest) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onDismissRequest();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onDismissRequest]);

  const normalizedItems = useMemo<ListPopupItem[]>(() => {
    if (items) return items;
    if (!entries) return [];
    const convert = (d: DropdownItem, groupEnabled: boolean): ListPopupItem => ({
      label: d.text,
      summary: d.summary,
      selected: d.selected,
      disabled: !groupEnabled || d.enabled === false,
      onClick: d.onClick,
      children: d.children?.map((c) => convert(c, groupEnabled)),
    });
    return entries.flatMap((entry) =>
      entry.items.map((item) => convert(item, entry.enabled ?? true)),
    );
  }, [items, entries]);

  if (!isOpen && !mounted) return null;

  const activeItems = stack.length > 0 ? stack[stack.length - 1].items : normalizedItems;
  const activeTitle = stack.length > 0 ? stack[stack.length - 1].title : null;
  const scale = 0.78 + fraction * 0.22;
  const alpha = Math.max(0, Math.min(1, fraction));
  const resolvedColors = dropdownColors ?? DropdownDefaults.dropdownColors();

  return (
    <>
      {enableWindowDim ? (
        <div
          onClick={onDismissRequest}
          style={{
            backgroundColor: "var(--miuix-window-dimming)",
            opacity: alpha,
            transition: isOpen ? "opacity 300ms ease-out" : "opacity 150ms ease-in",
          }}
          className="fixed inset-0 z-[100]"
        />
      ) : (
        <div onClick={onDismissRequest} className="fixed inset-0 z-[100]" />
      )}

      <div
        ref={ref}
        role="listbox"
        style={{
          opacity: alpha,
          transform: `scale(${scale})`,
          transformOrigin: resolvedAlign === "end" ? "top right" : "top left",
          boxShadow: "0 12px 36px rgba(0, 0, 0, 0.16)",
          minWidth,
          maxHeight,
          ...style,
        }}
        className={cn(
          "absolute top-full z-[101] -mt-1 max-w-[288px] overflow-y-auto rounded-[16px] bg-[var(--miuix-surface-container-highest)]",
          resolvedAlign === "end" ? "right-6" : "left-6",
          className,
        )}
      >
        {children && stack.length === 0 ? (
          <DismissStateContext.Provider value={onDismissRequest}>
            {children}
          </DismissStateContext.Provider>
        ) : (
          <>
            {activeTitle ? (
              <button
                type="button"
                onClick={() => setStack((s) => s.slice(0, -1))}
                className="flex w-full items-center gap-2 border-b border-[var(--miuix-divider-line)]/50 px-5 py-3 text-left text-[14px] font-semibold text-[var(--miuix-primary)] hover:bg-black/[0.03] dark:hover:bg-white/[0.04] cursor-pointer"
              >
                <span>‹</span>
                <span>{activeTitle}</span>
              </button>
            ) : null}

            {activeItems.map((item, idx) => {
              const isFirst = idx === 0 && !activeTitle;
              const isLast = idx === activeItems.length - 1;
              const hasSubmenu = Boolean(item.children && item.children.length > 0);
              return (
                <button
                  key={`${item.label}-${idx}`}
                  type="button"
                  role="option"
                  aria-selected={Boolean(item.selected)}
                  disabled={item.disabled}
                  onClick={() => {
                    if (item.disabled) return;
                    if (hasSubmenu) {
                      setStack((s) => [...s, { title: item.label, items: item.children! }]);
                      return;
                    }
                    item.onClick?.();
                    if (collapseOnSelection) {
                      onDismissRequest?.();
                    }
                  }}
                  style={{
                    backgroundColor: item.selected
                      ? resolvedColors.selectedContainerColor
                      : resolvedColors.containerColor,
                    color: item.selected
                      ? resolvedColors.selectedContentColor
                      : resolvedColors.contentColor,
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-4 px-5 text-left",
                    isFirst ? "pt-4" : "pt-3",
                    isLast ? "pb-4" : "pb-3",
                    !item.selected && "hover:bg-black/[0.04] dark:hover:bg-white/[0.05]",
                    item.disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer",
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[16px] font-medium">{item.label}</div>
                    {item.summary ? (
                      <div
                        className="truncate text-[14px]"
                        style={{
                          color: item.selected
                            ? resolvedColors.selectedSummaryColor
                            : resolvedColors.summaryColor,
                        }}
                      >
                        {item.summary}
                      </div>
                    ) : null}
                  </div>
                  {hasSubmenu ? (
                    <SymbolIcon
                      symbol={Next}
                      size={14}
                      weight={SymbolWeights.Light}
                      color="var(--miuix-on-surface-variant-summary)"
                    />
                  ) : item.selected ? (
                    <SymbolIcon
                      symbol={Ok}
                      size={16}
                      weight={SymbolWeights.Max}
                      color={resolvedColors.selectedIndicatorColor}
                    />
                  ) : null}
                </button>
              );
            })}
          </>
        )}
      </div>
    </>
  );
}

export const OverlayListPopup = ListPopup;
export const WindowListPopup = ListPopup;
export const OverlayCascadingListPopup = ListPopup;
export const WindowCascadingListPopup = ListPopup;
