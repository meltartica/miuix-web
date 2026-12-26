// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// Mirrors `DropdownEntriesContent.kt`, `OverlayDropdownPopup.kt`, `WindowDropdownPopup.kt`.

import React from "react";
import { VerticalScrollBar } from "../basic/ScrollBar";
import { TextButton } from "../basic/Button";
import { Dialog } from "../basic/Dialog";
import { HorizontalDivider } from "../basic/Divider";
import {
  DropdownDefaults,
  DropdownImpl,
  type DropdownColors,
  type DropdownEntry,
  type DropdownItem,
} from "../basic/Dropdown";
import { ListPopup, type ListPopupProps } from "../basic/ListPopup";

export interface DropdownEntriesContentProps {
  entries: DropdownEntry[];
  dialogMode?: boolean;
  dropdownColors?: DropdownColors;
  onItemClick?: (item: DropdownItem, groupIndex: number, itemIndex: number) => void;
}

/**
 * Renders grouped `DropdownEntry[]` with upstream `1.5px` `HorizontalDivider` between groups
 * and popup-global `FirstLastVerticalPadding = 20px` (`MiddleVerticalPadding = 12px`).
 */
export function DropdownEntriesContent({
  entries,
  dialogMode = false,
  dropdownColors,
  onItemClick,
}: DropdownEntriesContentProps) {
  const nonEmpty = entries.filter((g) => g.items.length > 0);
  return (
    <>
      {nonEmpty.map((entry, gIdx) => {
        const groupEnabled = entry.enabled !== false;
        const isFirstGroup = gIdx === 0;
        const isLastGroup = gIdx === nonEmpty.length - 1;
        return (
          <React.Fragment key={gIdx}>
            {gIdx > 0 ? (
              <div className="px-5 py-1">
                <HorizontalDivider thickness={1.5} />
              </div>
            ) : null}
            {entry.items.map((item, iIdx) => {
              const isFirst = isFirstGroup && iIdx === 0;
              const isLast = isLastGroup && iIdx === entry.items.length - 1;
              return (
                <DropdownImpl
                  key={`${item.text}-${iIdx}`}
                  item={{
                    ...item,
                    enabled: groupEnabled && item.enabled !== false,
                  }}
                  dialogMode={dialogMode}
                  dropdownColors={dropdownColors}
                  isFirst={isFirst}
                  isLast={isLast}
                  hasSubmenu={Boolean(item.children && item.children.length > 0)}
                  onClick={() => {
                    onItemClick?.(item, gIdx, iIdx);
                    item.onClick?.();
                  }}
                />
              );
            })}
          </React.Fragment>
        );
      })}
    </>
  );
}

export type OverlayDropdownPopupProps = ListPopupProps;

export function OverlayDropdownPopup(props: OverlayDropdownPopupProps) {
  return <ListPopup {...props} />;
}

export const WindowDropdownPopup = OverlayDropdownPopup;

export interface OverlayDropdownDialogProps {
  show: boolean;
  title?: string;
  entries?: DropdownEntry[];
  items?: DropdownItem[];
  dismissText?: string;
  dropdownColors?: DropdownColors;
  onDismissRequest: () => void;
  onDismissFinished?: () => void;
  onItemClick?: (item: DropdownItem, groupIndex: number, itemIndex: number) => void;
}

/**
 * Solid `Dialog` rendering `DropdownImpl(dialogMode = true)` with `dialogDropdownColors()`,
 * `1.5px` group dividers, scrollable body, and pinned dismiss `TextButton`.
 */
export function OverlayDropdownDialog({
  show,
  title,
  entries,
  items,
  dismissText = "Cancel",
  dropdownColors,
  onDismissRequest,
  onDismissFinished,
  onItemClick,
}: OverlayDropdownDialogProps) {
  const resolvedEntries: DropdownEntry[] =
    entries ?? (items ? [{ items, enabled: true }] : []);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const colors = dropdownColors ?? DropdownDefaults.dialogDropdownColors();

  return (
    <Dialog
      show={show}
      title={title}
      onDismissRequest={onDismissRequest}
      onDismissFinished={onDismissFinished}
      insideMargin={{ width: 0, height: 24 }}
    >
      <div className="relative">
        <div ref={scrollRef} className="max-h-[55dvh] overflow-y-auto overscroll-contain no-scrollbar">
        <DropdownEntriesContent
          entries={resolvedEntries}
          dialogMode
          dropdownColors={colors}
          onItemClick={onItemClick}
        />
        </div>
        <VerticalScrollBar scrollRef={scrollRef} />
      </div>
      <div className="px-6 pt-3">
        <TextButton
          text={dismissText}
          onClick={onDismissRequest}
          minHeight={50}
          className="w-full"
        />
      </div>
    </Dialog>
  );
}

export const WindowDropdownDialog = OverlayDropdownDialog;
