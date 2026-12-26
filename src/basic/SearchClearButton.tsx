// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// 1:1 port of `miuix-ui/.../basic/SearchClearButton.kt`.

import React from "react";
import { cn } from "../utils/cn";

export interface SearchClearButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: number;
  color?: string;
}

/**
 * Upstream `SearchClearButton`: `20dp` translucent circle with an `EvenOdd` cutout cross.
 */
export function SearchClearButton({
  size = 20,
  color = "rgba(128, 128, 128, 0.302)",
  className,
  style,
  "aria-label": ariaLabel = "Clear search",
  ...rest
}: SearchClearButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      style={{ width: size, height: size, ...style }}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full active:opacity-40 transition-opacity",
        className,
      )}
      {...rest}
    >
      <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          fill={color}
          d="M10 1a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM7.17 6.11a.75.75 0 0 0-1.06 1.06L8.94 10l-2.83 2.83a.75.75 0 1 0 1.06 1.06L10 11.06l2.83 2.83a.75.75 0 1 0 1.06-1.06L11.06 10l2.83-2.83a.75.75 0 0 0-1.06-1.06L10 8.94 7.17 6.11Z"
        />
      </svg>
    </button>
  );
}
