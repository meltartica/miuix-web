import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import {
  Card,
  GlassDialog,
  MiuixIcons,
  SearchBar,
  Slider,
  SmallTitle,
  SnackbarHost,
  SymbolIcon,
  SymbolWeights,
  Text,
  useSnackbarHostState,
  type VariableSymbol,
} from "miuix-web";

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

export function IconPage({
  externalQuery,
  showInlineSearch = false,
}: {
  externalQuery?: string;
  showInlineSearch?: boolean;
}) {
  const [internalQuery, setInternalQuery] = useState("");
  const query = externalQuery !== undefined ? externalQuery : internalQuery;
  const [symbolWeight, setSymbolWeight] = useState<number>(SymbolWeights.Regular);
  const deferredWeight = useDeferredValue(symbolWeight);
  const [selectedSymbol, setSelectedSymbol] = useState<VariableSymbol | null>(null);
  const [dialogWeight, setDialogWeight] = useState<number>(SymbolWeights.Regular);
  const [columns, setColumns] = useState(4);
  const containerRef = useRef<HTMLDivElement>(null);
  const snackbar = useSnackbarHostState();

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
    for (const [key, val] of Object.entries(MiuixIcons)) {
      if (key === "Heavy") continue;
      if (isVariableSymbol(val) && !seen.has(val.name)) {
        seen.add(val.name);
        list.push(val);
      }
    }
    if (MiuixIcons.Heavy) {
      for (const val of Object.values(MiuixIcons.Heavy)) {
        if (isVariableSymbol(val) && !seen.has(val.name)) {
          seen.add(val.name);
          list.push(val);
        }
      }
    }
    return list;
  }, []);

  const sections = useMemo<IconSection[]>(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? allSymbols.filter((s) => s.name.toLowerCase().includes(q))
      : allSymbols;

    const groups = new Map<string, VariableSymbol[]>();
    for (const sym of filtered) {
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
  }, [allSymbols, query]);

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
    <div ref={containerRef} className="pt-1 pb-3">
      {/* Inline SearchBar (only when TopAppBar style is Original) */}
      {showInlineSearch ? (
        <div className="mt-2 mb-3">
          <SearchBar
            query={internalQuery}
            onQueryChange={setInternalQuery}
            placeholder="Search icons"
          />
        </div>
      ) : null}

      {/* Variable Weight (wght) control card */}
      <Card className="mx-3 mb-1 p-4">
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
        dismissText="Copy"
        onDismiss={() => {
          if (selectedSymbol) copyIconName(selectedSymbol.name);
        }}
        confirmText="Close"
      >
        {selectedSymbol ? (
          <div className="w-full pt-2 pb-3 flex flex-col items-center">
            <SymbolIcon
              symbol={selectedSymbol}
              weight={dialogWeight}
              size={56}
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
  const [visible, setVisible] = useState(title === "#" || title === "A");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setVisible(entry.isIntersecting);
        }
      },
      { rootMargin: "450px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const rowCount = Math.ceil(items.length / columns);
  const placeholderHeight = rowCount * 68;

  return (
    <div ref={ref} className={isLast ? "" : "mb-3"}>
      <SmallTitle text={title} />
      <Card className="mx-3 px-1.5 py-2">
        {visible ? (
          <div
            style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
            className="grid"
          >
            {items.map((sym) => (
              <button
                key={sym.name}
                type="button"
                onClick={() => onSelect(sym)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  onCopy(sym.name);
                }}
                className="flex flex-col items-center rounded-[12px] px-1 py-2.5 transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06] cursor-pointer"
                title={`${sym.name} (click to inspect, right-click to copy)`}
              >
                <SymbolIcon
                  symbol={sym}
                  weight={weight}
                  size={28}
                  tint={sym.defaultColor ? undefined : "var(--miuix-on-background)"}
                />
                <span className="mt-1.5 w-full truncate text-center text-[11px] leading-[1.2] text-[var(--miuix-on-surface-variant-actions)]">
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
