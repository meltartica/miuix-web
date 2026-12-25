import React, { useCallback, useEffect, useState } from "react";
import { cn } from "../utils/cn";

export type SnackbarDuration = "short" | "long" | "indefinite" | number;
export type SnackbarResult = "dismissed" | "actionPerformed";

export interface SnackbarColors {
  containerColor: string;
  contentColor: string;
  actionContentColor: string;
  dismissActionContentColor: string;
  actionContainerColor: string;
}

export const SnackbarDefaults = {
  CornerRadius: 16,
  InsideMargin: "12px",
  OuterPadding: "8px 12px 0",
  ActionCornerRadius: 50,
  ActionInsideMargin: "0px 12px",
  snackbarColors: (options?: Partial<SnackbarColors>): SnackbarColors => ({
    containerColor: options?.containerColor ?? "var(--miuix-on-secondary-variant)",
    contentColor: options?.contentColor ?? "var(--miuix-secondary-variant)",
    actionContentColor: options?.actionContentColor ?? "var(--miuix-on-primary)",
    dismissActionContentColor:
      options?.dismissActionContentColor ?? "var(--miuix-on-surface-container-variant)",
    actionContainerColor: options?.actionContainerColor ?? "var(--miuix-primary)",
  }),
} as const;

export interface SnackbarData {
  id: number;
  message: string;
  actionLabel?: string;
  withDismissAction?: boolean;
  duration?: SnackbarDuration;
  dismiss: () => void;
  performAction: () => void;
}

export interface SnackbarHostState {
  currentSnackbarData: SnackbarData | null;
  showSnackbar: (options: {
    message: string;
    actionLabel?: string;
    withDismissAction?: boolean;
    duration?: SnackbarDuration;
  } | string) => Promise<SnackbarResult>;
}

export function useSnackbarHostState(): SnackbarHostState {
  const [current, setCurrent] = useState<{
    data: SnackbarData;
    resolve: (result: SnackbarResult) => void;
  } | null>(null);

  useEffect(() => {
    if (!current) return;
    const dur = current.data.duration ?? "short";
    if (dur === "indefinite") return;
    const ms = dur === "short" ? 4000 : dur === "long" ? 10000 : dur;
    const timer = window.setTimeout(() => {
      current.resolve("dismissed");
      setCurrent(null);
    }, ms);
    return () => window.clearTimeout(timer);
  }, [current]);

  const showSnackbar = useCallback(
    (
      options:
        | {
            message: string;
            actionLabel?: string;
            withDismissAction?: boolean;
            duration?: SnackbarDuration;
          }
        | string,
    ): Promise<SnackbarResult> =>
      new Promise((resolve) => {
        const opts = typeof options === "string" ? { message: options } : options;
        const id = Date.now() + Math.random();
        const data: SnackbarData = {
          id,
          message: opts.message,
          actionLabel: opts.actionLabel,
          withDismissAction: opts.withDismissAction,
          duration: opts.duration ?? "short",
          dismiss: () => {
            resolve("dismissed");
            setCurrent((prev) => (prev?.data.id === id ? null : prev));
          },
          performAction: () => {
            resolve("actionPerformed");
            setCurrent((prev) => (prev?.data.id === id ? null : prev));
          },
        };
        setCurrent({ data, resolve });
      }),
    [],
  );

  return {
    currentSnackbarData: current?.data ?? null,
    showSnackbar,
  };
}

export interface SnackbarProps {
  message?: string;
  data?: SnackbarData;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
  cornerRadius?: number;
  colors?: SnackbarColors;
  insideMargin?: string | number;
  className?: string;
  style?: React.CSSProperties;
}

export function Snackbar({
  message,
  data,
  actionLabel,
  onAction,
  onDismiss,
  cornerRadius = SnackbarDefaults.CornerRadius,
  colors = SnackbarDefaults.snackbarColors(),
  insideMargin = SnackbarDefaults.InsideMargin,
  className,
  style,
}: SnackbarProps) {
  const resolvedMessage = data?.message ?? message ?? "";
  const resolvedActionLabel = data?.actionLabel ?? actionLabel;
  const handleAction = data?.performAction ?? onAction;
  const handleDismiss = data?.withDismissAction ? data.dismiss : onDismiss;

  return (
    <div
      role="status"
      style={{
        borderRadius: cornerRadius,
        padding: insideMargin,
        backgroundColor: colors.containerColor,
        color: colors.contentColor,
        ...style,
      }}
      className={cn(
        "flex items-center justify-between gap-4 text-[14.5px] shadow-xl",
        className,
      )}
    >
      <span className="leading-snug">{resolvedMessage}</span>
      <div className="flex shrink-0 items-center gap-2">
        {resolvedActionLabel ? (
          <button
            type="button"
            onClick={handleAction}
            style={{
              borderRadius: SnackbarDefaults.ActionCornerRadius,
              padding: SnackbarDefaults.ActionInsideMargin,
              backgroundColor: colors.actionContainerColor,
              color: colors.actionContentColor,
            }}
            className="miuix-sink min-h-[28px] font-semibold cursor-pointer"
          >
            {resolvedActionLabel}
          </button>
        ) : null}
        {handleDismiss ? (
          <button
            type="button"
            aria-label="Dismiss"
            onClick={handleDismiss}
            style={{ color: colors.dismissActionContentColor }}
            className="miuix-sink opacity-80 hover:opacity-100 cursor-pointer"
          >
            ✕
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function SnackbarHost({
  open,
  state,
  children,
  className,
}: {
  open?: boolean;
  state?: SnackbarHostState;
  children?: React.ReactNode | ((data: SnackbarData) => React.ReactNode);
  className?: string;
}) {
  const data = state?.currentSnackbarData ?? null;
  const isVisible = state ? Boolean(data) : Boolean(open);
  if (!isVisible) return null;

  return (
    <div
      style={{ padding: SnackbarDefaults.OuterPadding }}
      className={cn("fixed inset-x-0 bottom-24 z-45 mx-auto max-w-md", className)}
    >
      {typeof children === "function"
        ? (data ? children(data) : null)
        : data
          ? <Snackbar data={data} />
          : children}
    </div>
  );
}
