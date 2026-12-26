// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// Mirrors `miuix-preference/.../preference/internal/StartActionSlot.kt`.

import React from "react";

export interface StartActionSlotProps {
  endSpacing?: number;
  startSpacing?: number;
  children?: React.ReactNode;
}

/**
 * Renders `children` with `startSpacing`/`endSpacing` only when non-empty (no phantom gaps).
 */
export function StartActionSlot({
  endSpacing = 5,
  startSpacing = 0,
  children,
}: StartActionSlotProps) {
  if (children === null || children === undefined || children === false) return null;
  return (
    <div
      style={{
        marginInlineStart: startSpacing || undefined,
        marginInlineEnd: endSpacing || undefined,
      }}
      className="flex shrink-0 items-center"
    >
      {children}
    </div>
  );
}
