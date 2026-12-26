import React from "react";
import { cn } from "../utils/cn";

export const BadgeDefaults = {
  Size: 6,
  LargeSize: 16,
  HorizontalPadding: 4,
  containerColor: "var(--miuix-error)",
  contentColor: "var(--miuix-on-error)",
} as const;

export interface BadgeProps {
  children?: React.ReactNode;
  content?: React.ReactNode;
  containerColor?: string;
  contentColor?: string;
  /** Optional convenience variant; defaults to Miuix error red */
  variant?: "error" | "primary" | "tertiary" | "neutral";
  className?: string;
}

export function Badge({
  children,
  content,
  containerColor,
  contentColor,
  variant,
  className,
}: BadgeProps) {
  const resolvedContent = children ?? content;
  const hasContent =
    resolvedContent !== undefined && resolvedContent !== null && resolvedContent !== false;
  const minSize = hasContent ? BadgeDefaults.LargeSize : BadgeDefaults.Size;

  const resolvedBg =
    containerColor ??
    (variant === "primary"
      ? "var(--miuix-primary)"
      : variant === "tertiary"
        ? "var(--miuix-tertiary-container)"
        : variant === "neutral"
          ? "var(--miuix-surface-container-high)"
          : BadgeDefaults.containerColor);

  const resolvedFg =
    contentColor ??
    (variant === "primary"
      ? "var(--miuix-on-primary)"
      : variant === "tertiary"
        ? "var(--miuix-on-tertiary-container)"
        : variant === "neutral"
          ? "var(--miuix-on-surface-variant-summary)"
          : BadgeDefaults.contentColor);

  return (
    <span
      style={{
        minWidth: minSize,
        minHeight: minSize,
        backgroundColor: resolvedBg,
        color: resolvedFg,
        paddingLeft: hasContent ? BadgeDefaults.HorizontalPadding : 0,
        paddingRight: hasContent ? BadgeDefaults.HorizontalPadding : 0,
      }}
      className={cn(
        "inline-flex items-center justify-center rounded-full text-[11px] font-normal leading-[16px] whitespace-nowrap",
        className,
      )}
    >
      {hasContent ? resolvedContent : null}
    </span>
  );
}

export interface BadgedBoxProps {
  badge?: React.ReactNode;
  hasContent?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function BadgedBox({
  badge,
  hasContent,
  children,
  className,
}: BadgedBoxProps) {
  const isContentBadge =
    hasContent ??
    (React.isValidElement(badge) &&
      (((badge.props as { children?: React.ReactNode; content?: React.ReactNode }).children !==
        undefined &&
        (badge.props as { children?: React.ReactNode }).children !== null) ||
        ((badge.props as { content?: React.ReactNode }).content !== undefined &&
          (badge.props as { content?: React.ReactNode }).content !== null)));

  const horizOffset = isContentBadge ? 12 : 6;
  const vertOffset = isContentBadge ? 14 : 6;

  return (
    <span className={cn("relative inline-flex items-center justify-center", className)}>
      {children}
      {badge ? (
        <span
          style={{
            insetInlineStart: `calc(100% - ${horizOffset}px)`,
            bottom: `calc(100% - ${vertOffset}px)`,
          }}
          className="pointer-events-none absolute z-10 inline-flex"
        >
          {badge}
        </span>
      ) : null}
    </span>
  );
}
