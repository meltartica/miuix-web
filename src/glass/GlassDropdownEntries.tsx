import React from "react";
import { GlassPopupDivider, GlassPopupItem, type GlassDropdownItem } from "./GlassDropdownPopup";

export { GlassPopupDivider as GlassMenuDivider };

export interface GlassDropdownEntryGroup {
  items: GlassDropdownItem[];
  enabled?: boolean;
}

export interface GlassDropdownEntriesContentProps {
  entries: GlassDropdownEntryGroup[];
  onItemClick: (entryIndex: number, itemIndex: number) => void;
}

/**
 * Renders grouped dropdown entries separated by dividers (mirrors `GlassDropdownEntries.kt`).
 */
export function GlassDropdownEntriesContent({
  entries,
  onItemClick,
}: GlassDropdownEntriesContentProps) {
  return (
    <>
      {entries.map((entry, entryIndex) => (
        <React.Fragment key={entryIndex}>
          {entry.items.map((item, itemIndex) => (
            <GlassPopupItem
              key={`${entryIndex}-${itemIndex}`}
              text={item.label}
              summary={item.summary}
              onClick={() => onItemClick(entryIndex, itemIndex)}
              disabled={entry.enabled === false || item.disabled}
              selected={item.selected}
              hasSubmenu={Boolean(item.children && item.children.length > 0)}
            />
          ))}
          {entryIndex < entries.length - 1 ? <GlassPopupDivider /> : null}
        </React.Fragment>
      ))}
    </>
  );
}
