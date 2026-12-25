import React from "react";

export interface ScrimBackdropProps {
  /** Scrim CSS color applied over the backdrop before blur. */
  scrimColor?: string;
  /** Optional inverse scale compensation while the host surface scales. */
  scale?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * Applies a scrim to a backdrop container before blur (mirrors `ScrimBackdrop.kt`).
 */
export function ScrimBackdrop({
  scrimColor,
  scale,
  className,
  style,
  children,
}: ScrimBackdropProps) {
  return (
    <div
      className={className}
      style={{
        position: "relative",
        transform: scale !== undefined && scale !== 1 ? `scale(${scale})` : undefined,
        ...style,
      }}
    >
      {children}
      {scrimColor ? (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: scrimColor,
            pointerEvents: "none",
          }}
        />
      ) : null}
    </div>
  );
}
