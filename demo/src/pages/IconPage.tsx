import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MiuixIcons } from "miuix-web/icons/all";
import {
  BasicComponent,
  Card,
  GlassDialog,
  GlassSearchOverlay,
  InputField,
  Slider,
  SmallTitle,
  SnackbarHost,
  SymbolIcon,
  SymbolWeights,
  Text,
  useSnackbarHostState,
  type VariableSymbol,
} from "miuix-web";

const SEARCH_SUGGESTIONS = ["Alarm", "Search", "Settings"] as const;

const SYMBOL_PRESET_WEIGHTS: Array<{ label: string; value: number }> = [
  { label: "Light", value: SymbolWeights.Light },
  { label: "Normal", value: SymbolWeights.Normal },
  { label: "Regular", value: SymbolWeights.Regular },
  { label: "Medium", value: SymbolWeights.Medium },
  { label: "Demibold", value: SymbolWeights.Demibold },
];

interface IconSection {
  title: string;
  items: VariableSymbol[];
}

function isVariableSymbol(val: unknown): val is VariableSymbol {
  return Boolean(
    val &&
      typeof val === "object" &&
      "encodedData" in val &&
      "name" in val &&
      "category" in val,
  );
}

function isWordBoundaryMatch(name: string, query: string, firstMatchIndex: number): boolean {
  let idx = firstMatchIndex;
  const lowerName = name.toLowerCase();
  const lowerQuery = query.toLowerCase();
  while (idx > 0) {
    const ch = name[idx];
    const prev = name[idx - 1];
    if ((ch >= "A" && ch <= "Z") || !/[a-zA-Z0-9]/.test(prev)) {
      return true;
    }
    idx = lowerName.indexOf(lowerQuery, idx + 1);
  }
  return false;
}

function filterIcons(symbols: VariableSymbol[], query: string): VariableSymbol[] {
  const trimmed = query.trim();
  if (!trimmed) return [];
  const lowerQuery = trimmed.toLowerCase();
  const exactMatches: VariableSymbol[] = [];
  const prefixMatches: VariableSymbol[] = [];
  const wordMatches: VariableSymbol[] = [];
  const substringMatches: VariableSymbol[] = [];

  for (const sym of symbols) {
    const name = sym.name;
    const matchIndex = name.toLowerCase().indexOf(lowerQuery);
    if (matchIndex < 0) continue;
    if (name.length === trimmed.length) {
      exactMatches.push(sym);
    } else if (matchIndex === 0) {
      prefixMatches.push(sym);
    } else if (isWordBoundaryMatch(name, trimmed, matchIndex)) {
      wordMatches.push(sym);
    } else {
      substringMatches.push(sym);
    }
  }

  return [...exactMatches, ...prefixMatches, ...wordMatches, ...substringMatches];
}

export interface IconPageProps {
  glassTopBar: boolean;
  enableBlur: boolean;
  searchOpen: boolean;
  onSearchOpenChange: (open: boolean) => void;
  overlayContainer?: HTMLElement | null;
  searchTopPadding?: number;
}

export function IconPage({
  glassTopBar,
  enableBlur,
  searchOpen,
  onSearchOpenChange,
  overlayContainer,
  searchTopPadding = 0,
}: IconPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [symbolWeight, setSymbolWeight] = useState<number>(SymbolWeights.Regular);
  const deferredWeight = useDeferredValue(symbolWeight);
  const [selectedSymbol, setSelectedSymbol] = useState<VariableSymbol | null>(null);
  const [dialogWeight, setDialogWeight] = useState<number>(SymbolWeights.Regular);
  const [columns, setColumns] = useState(4);
  const containerRef = useRef<HTMLDivElement>(null);
  const originalInputWrapperRef = useRef<HTMLDivElement>(null);
  const snackbar = useSnackbarHostState();

  useEffect(() => {
    if (!searchOpen) return;
    if (!glassTopBar) {
      setSearchQuery("");
      requestAnimationFrame(() => {
        originalInputWrapperRef.current?.querySelector("input")?.focus();
      });
    }
  }, [searchOpen, glassTopBar]);

  useEffect(() => {
    if (!searchOpen || glassTopBar) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchQuery("");
        onSearchOpenChange(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [searchOpen, glassTopBar, onSearchOpenChange]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const update = (width: number) => {
      const cols = Math.max(3, Math.min(8, Math.floor((width - 24) / 80)));
      setColumns(cols);
    };
    update(el.clientWidth);
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        update(entry.contentRect.width);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const allSymbols = useMemo(() => {
    const seen = new Set<string>();
    const list: VariableSymbol[] = [];
    for (const val of Object.values(MiuixIcons)) {
      if (isVariableSymbol(val) && !seen.has(val.name)) {
        seen.add(val.name);
        list.push(val);
      }
    }
    return list;
  }, []);

  const sections = useMemo<IconSection[]>(() => {
    const groups = new Map<string, VariableSymbol[]>();
    for (const sym of allSymbols) {
      const first = sym.name.charAt(0).toUpperCase();
      const title = /^[A-Z]$/.test(first) ? first : "#";
      const arr = groups.get(title);
      if (arr) arr.push(sym);
      else groups.set(title, [sym]);
    }

    return Array.from(groups.entries())
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
      .map(([title, items]) => ({
        title,
        items: items.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0)),
      }));
  }, [allSymbols]);

  const filteredSymbols = useMemo(
    () => filterIcons(allSymbols, searchQuery),
    [allSymbols, searchQuery],
  );

  const handleSearchResultClick = (sym: VariableSymbol) => {
    onSearchOpenChange(false);
    setSearchQuery("");
    const first = sym.name.charAt(0).toUpperCase();
    const sectionTitle = /^[A-Z]$/.test(first) ? first : "#";
    window.setTimeout(() => {
      const root = containerRef.current;
      if (!root) return;
      const sectionEl = root.querySelector<HTMLElement>(
        `[data-icon-section="${CSS.escape(sectionTitle)}"]`,
      );
      if (sectionEl) {
        sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      window.setTimeout(() => {
        const iconEl = root.querySelector<HTMLElement>(
          `[data-icon-name="${CSS.escape(sym.name)}"]`,
        );
        if (iconEl) {
          iconEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 80);
    }, 400);
  };

  const renderSearchResults = (queryText: string) => {
    const isBlank = queryText.trim().length === 0;
    return (
      <div className="py-1">
        {glassTopBar && isBlank
          ? SEARCH_SUGGESTIONS.map((suggestion) => (
              <Card key={suggestion} className="mx-3 my-1">
                <BasicComponent
                  title={suggestion}
                  onClick={() => setSearchQuery(suggestion)}
                />
              </Card>
            ))
          : null}
        {!isBlank
          ? filteredSymbols.map((sym) => (
              <Card key={sym.name} className="mx-3 my-1">
                <BasicComponent
                  title={sym.name}
                  startAction={
                    <SymbolIcon
                      symbol={sym}
                      weight={symbolWeight}
                      size={24}
                      squareBox
                      tint={sym.defaultColor ? undefined : "var(--miuix-on-background)"}
                    />
                  }
                  onClick={() => handleSearchResultClick(sym)}
                />
              </Card>
            ))
          : null}
      </div>
    );
  };

  const openDialog = (sym: VariableSymbol) => {
    setSelectedSymbol(sym);
    setDialogWeight(symbolWeight);
  };

  const copyIconName = (name: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(name).catch(() => {});
    }
    snackbar.showSnackbar(`Copied "${name}"`);
  };

  return (
    <div ref={containerRef} className="pt-3">
      {/* Variable Weight (wght) control card */}
      <Card className="mx-3 p-4">
        <div className="flex items-center justify-between">
          <Text
            text="Variable Weight (wght)"
            variant="body2"
            color="var(--miuix-on-surface)"
          />
          <Text
            text={`${Math.round(symbolWeight)}`}
            variant="body2"
            color="var(--miuix-on-surface-variant-actions)"
          />
        </div>
        <div className="mt-2">
          <Slider
            value={symbolWeight}
            onValueChange={setSymbolWeight}
            min={SymbolWeights.Min}
            max={SymbolWeights.Max}
          />
        </div>
      </Card>

      {/* Alphabetical sections (#, A..Z) */}
      {sections.map((section, idx) => (
        <VisibleIconSection
          key={section.title}
          title={section.title}
          items={section.items}
          columns={columns}
          weight={deferredWeight}
          isLast={idx === sections.length - 1}
          onSelect={openDialog}
          onCopy={copyIconName}
        />
      ))}

      {/* Weight comparison GlassDialog */}
      <GlassDialog
        show={selectedSymbol !== null}
        title={selectedSymbol?.name ?? ""}
        onDismissRequest={() => setSelectedSymbol(null)}
        dismissText="Close"
      >
        {selectedSymbol ? (
          <div className="w-full pt-2 pb-3 flex flex-col items-center">
            <SymbolIcon
              symbol={selectedSymbol}
              weight={dialogWeight}
              size={56}
              squareBox
              tint={selectedSymbol.defaultColor ? undefined : "var(--miuix-on-background)"}
            />
            <Text
              text={`wght = ${Math.round(dialogWeight)} (${selectedSymbol.category})`}
              variant="footnote2"
              color="var(--miuix-on-surface-variant-actions)"
              className="mt-1.5"
            />
            <div className="w-full mt-2 mb-3">
              <Slider
                value={dialogWeight}
                onValueChange={setDialogWeight}
                min={SymbolWeights.Min}
                max={SymbolWeights.Max}
              />
            </div>
            <div className="grid w-full grid-cols-5 gap-1">
              {SYMBOL_PRESET_WEIGHTS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setDialogWeight(preset.value)}
                  className="flex flex-col items-center rounded-[12px] py-1 transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06] cursor-pointer"
                >
                  <SymbolIcon
                    symbol={selectedSymbol}
                    weight={preset.value}
                    size={28}
                    squareBox
                    tint={selectedSymbol.defaultColor ? undefined : "var(--miuix-on-background)"}
                  />
                  <Text
                    text={preset.label}
                    variant="footnote2"
                    color="var(--miuix-on-surface-variant-actions)"
                    className="mt-1 text-center"
                  />
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </GlassDialog>

      <SnackbarHost state={snackbar} />

      {glassTopBar ? (
        <GlassSearchOverlay
          show={searchOpen}
          query={searchQuery}
          onQueryChange={setSearchQuery}
          onDismissRequest={() => onSearchOpenChange(false)}
          blurEnabled={enableBlur}
          container={overlayContainer}
          searchTopPadding={searchTopPadding}
          scrollMaterialThreshold={8}
          label="Search icons"
        >
          {(q) => renderSearchResults(q)}
        </GlassSearchOverlay>
      ) : searchOpen && typeof document !== "undefined" ? (
        createPortal(
          <div
            style={{ paddingTop: searchTopPadding }}
            className={
              overlayContainer
                ? "absolute inset-0 z-[39] flex flex-col bg-[var(--miuix-surface)]"
                : "fixed inset-0 z-[120] flex flex-col bg-[var(--miuix-surface)]"
            }
          >
            <div className="flex w-full items-center px-3 pt-3 pb-1.5">
              <div ref={originalInputWrapperRef} className="min-w-0 flex-1">
                <InputField
                  query={searchQuery}
                  onQueryChange={setSearchQuery}
                  expanded
                  label="Search icons"
                  className="w-full"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  onSearchOpenChange(false);
                }}
                className="ml-1 shrink-0 cursor-pointer px-3 py-2 text-[16px] font-bold text-[var(--miuix-primary)]"
              >
                Cancel
              </button>
            </div>
            <div className="flex-1 overflow-y-auto pb-8">
              <div className="w-full">{renderSearchResults(searchQuery)}</div>
            </div>
          </div>,
          overlayContainer ?? document.body,
        )
      ) : null}
    </div>
  );
}

const VisibleIconSection = React.memo(function VisibleIconSection({
  title,
  items,
  columns,
  weight,
  isLast,
  onSelect,
  onCopy,
}: {
  title: string;
  items: VariableSymbol[];
  columns: number;
  weight: number;
  isLast: boolean;
  onSelect: (sym: VariableSymbol) => void;
  onCopy: (name: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setVisible(entry.isIntersecting && entry.intersectionRatio > 0);
        }
      },
      { rootMargin: "450px 0px", threshold: 0.001 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const rowCount = Math.ceil(items.length / columns);
  const placeholderHeight = rowCount * 69 + (rowCount - 1) * 4;

  return (
    <div ref={ref} data-icon-section={title} className={isLast ? "" : "mb-3"}>
      <SmallTitle text={title} />
      <Card className="mx-3 px-1.5 py-2">
        {visible ? (
          <div
            style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
            className="grid gap-y-1"
          >
            {items.map((sym) => (
              <button
                key={sym.name}
                type="button"
                data-icon-name={sym.name}
                onClick={() => onSelect(sym)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  navigator.vibrate?.(15);
                  onCopy(sym.name);
                }}
                className="flex flex-col items-center rounded-[12px] px-1 py-2.5 transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06] cursor-pointer"
                title={`${sym.name} (click to inspect, right-click to copy)`}
              >
                <SymbolIcon
                  symbol={sym}
                  weight={weight}
                  size={28}
                  squareBox
                  tint={sym.defaultColor ? undefined : "var(--miuix-on-background)"}
                />
                <span className="mt-1.5 w-full truncate text-center text-[11px] leading-[15px] text-[var(--miuix-on-surface-variant-actions)]">
                  {sym.name}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div style={{ height: placeholderHeight }} />
        )}
      </Card>
    </div>
  );
});
