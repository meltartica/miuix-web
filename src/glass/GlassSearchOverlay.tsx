import React, { useState, type CSSProperties } from "react";
import { SymbolIcon } from "../icons/SymbolIcon";
import { Search } from "../icons/symbols";
import { cn } from "../utils/cn";

export const GlassSearchOverlayDefaults = {
  BarHeight: 44,
  HorizontalPadding: 12,
  VerticalPadding: 4,
  ProgressiveBlurOverhang: 24,
} as const;

export interface GlassSearchOverlayProps {
  query?: string;
  onQueryChange?: (query: string) => void;
  placeholder?: string;
  label?: string;
  expanded?: boolean;
  onDismissRequest?: () => void;
  onCancel?: () => void;
  children?: React.ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function GlassSearchOverlay({
  query: controlledQuery,
  onQueryChange,
  placeholder,
  label = "Search",
  expanded = true,
  onDismissRequest,
  onCancel,
  children,
  className,
  style,
}: GlassSearchOverlayProps) {
  const [internalQuery, setInternalQuery] = useState("");
  if (!expanded) return null;

  const query = controlledQuery ?? internalQuery;
  const handleQueryChange = onQueryChange ?? setInternalQuery;
  const handleDismiss = onDismissRequest ?? onCancel;
  const resolvedPlaceholder = placeholder ?? label;

  return (
    <div className={cn("space-y-3", className)} style={style}>
      <div className="flex items-center gap-2.5">
        <div
          style={{ minHeight: GlassSearchOverlayDefaults.BarHeight }}
          className="miuix-glass flex flex-1 items-center gap-2.5 rounded-full px-4 py-2"
        >
          <SymbolIcon
            symbol={Search}
            size={18}
            color="var(--miuix-on-surface-variant-summary)"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder={resolvedPlaceholder}
            className="w-full bg-transparent text-[15px] text-[var(--miuix-on-surface)] placeholder:text-[var(--miuix-on-surface-variant-actions)] focus:outline-none"
          />
        </div>
        {handleDismiss ? (
          <button
            type="button"
            onClick={handleDismiss}
            style={{ minHeight: GlassSearchOverlayDefaults.BarHeight }}
            className="miuix-glass rounded-full px-4 py-2 text-[14px] font-medium text-[var(--miuix-primary)] cursor-pointer"
          >
            Cancel
          </button>
        ) : null}
      </div>
      {children}
    </div>
  );
}
