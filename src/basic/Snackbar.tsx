import React, { useCallback, useEffect, useRef, useState } from "react";
import { useSquircleClip } from "../squircle/useSquircle";
import { SymbolIcon } from "../icons/SymbolIcon";
import { Close1 } from "../icons/symbols/Close1";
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

export type SnackbarOptions = Pick<
  SnackbarData,
  "message" | "actionLabel" | "withDismissAction" | "duration"
>;

export interface SnackbarHostState {
  currentSnackbarData: SnackbarData | null;
  entries: readonly SnackbarData[];
  newestSnackbarData: () => SnackbarData | null;
  oldestSnackbarData: () => SnackbarData | null;
  showSnackbar: (
    message: string | SnackbarOptions,
    options?: Omit<SnackbarOptions, "message">,
  ) => Promise<SnackbarResult>;
}

export function useSnackbarHostState(): SnackbarHostState {
  const [entries, setEntries] = useState<SnackbarData[]>([]);
  const pending = useRef<SnackbarData[]>([]);
  const sequence = useRef(0);

  useEffect(
    () => () => {
      for (const data of pending.current) data.dismiss();
    },
    [],
  );

  const showSnackbar = useCallback<SnackbarHostState["showSnackbar"]>(
    (message, options) =>
      new Promise((resolve, reject) => {
        const opts = typeof message === "string" ? { ...options, message } : message;
        const duration = opts.duration ?? "short";
        if (typeof duration === "number" && !(duration > 0 && Number.isFinite(duration))) {
          reject(new RangeError("Snackbar duration must be positive and finite"));
          return;
        }
        const id = ++sequence.current;
        let timer: number | undefined;
        const finish = (result: SnackbarResult) => {
          if (!pending.current.includes(data)) return;
          window.clearTimeout(timer);
          pending.current = pending.current.filter((entry) => entry !== data);
          setEntries(pending.current);
          resolve(result);
        };
        const data: SnackbarData = {
          ...opts,
          duration,
          id,
          dismiss: () => finish("dismissed"),
          performAction: () => finish("actionPerformed"),
        };
        pending.current = [data, ...pending.current];
        setEntries(pending.current);
        if (duration !== "indefinite") {
          timer = window.setTimeout(
            data.dismiss,
            duration === "short" ? 4000 : duration === "long" ? 10000 : duration,
          );
        }
      }),
    [],
  );

  return {
    entries,
    currentSnackbarData: entries[0] ?? null,
    showSnackbar,
    newestSnackbarData: () => pending.current[0] ?? null,
    oldestSnackbarData: () => pending.current.at(-1) ?? null,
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
  const squircle = useSquircleClip<HTMLDivElement>({ cornerRadius });

  return (
    <div
      style={{
        filter: "drop-shadow(0 2px 10px rgba(0, 0, 0, 0.1))",
      }}
    >
      <div
        ref={squircle.ref}
        role="status"
        style={{
          ...squircle.style,
          padding: insideMargin,
          backgroundColor: colors.containerColor,
          color: colors.contentColor,
          ...style,
        }}
        className={cn("flex items-center justify-between min-h-12 gap-3 text-[14px]", className)}
      >
        <span className="line-clamp-2 leading-snug">{resolvedMessage}</span>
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
              className="miuix-sink min-h-[26px] min-w-[26px] font-semibold cursor-pointer"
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
              <SymbolIcon symbol={Close1} size={20} />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function SnackbarRow({
  data,
  visible,
  newest,
  swipe,
  children,
}: {
  data: SnackbarData;
  visible: boolean;
  newest: boolean;
  swipe: boolean;
  children: React.ReactNode;
}) {
  const start = useRef<number | null>(null);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  const shown = visible && entered;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateRows: shown ? "1fr" : "0fr",
        transition: "grid-template-rows 200ms ease-out",
      }}
    >
      <div
        className="min-h-0"
        style={{
          pointerEvents: visible ? "auto" : "none",
          transform: `translate(${offset}px, ${shown || (!newest && entered) ? 0 : "12px"})`,
          opacity: !visible && !newest ? 0 : 1,
          transition: dragging && visible ? "none" : "transform 200ms ease-out, opacity 180ms",
          touchAction: swipe ? "pan-y" : undefined,
        }}
        onPointerDown={(e) => {
          if (
            !swipe ||
            !e.isPrimary ||
            e.button !== 0 ||
            (e.target as Element).closest("button,a,input")
          )
            return;
          start.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
        }}
        onPointerMove={(e) => {
          if (start.current !== null && e.isPrimary) setOffset(e.clientX - start.current);
        }}
        onPointerUp={(e) => {
          if (start.current === null || !e.isPrimary) return;
          const dx = e.clientX - start.current;
          start.current = null;
          setDragging(false);
          if (Math.abs(dx) > e.currentTarget.clientWidth / 2) {
            setOffset(Math.sign(dx) * window.innerWidth);
            data.dismiss();
          } else setOffset(0);
        }}
        onLostPointerCapture={() => {
          if (start.current === null) return;
          start.current = null;
          setDragging(false);
          setOffset(0);
        }}
      >
        <div style={{ padding: SnackbarDefaults.OuterPadding }}>{children}</div>
      </div>
    </div>
  );
}

export function SnackbarHost({
  open,
  state,
  children,
  className,
  canSwipeToDismiss = true,
}: {
  open?: boolean;
  state?: SnackbarHostState;
  children?: React.ReactNode | ((data: SnackbarData) => React.ReactNode);
  className?: string;
  canSwipeToDismiss?: boolean;
}) {
  const entries = state?.entries;
  const [rows, setRows] = useState(entries ?? []);
  useEffect(() => {
    if (!entries) return;
    setRows((previous) => [...entries.filter((entry) => !previous.includes(entry)), ...previous]);
  }, [entries]);
  // Retain exiting rows long enough for their neighbours to close the gap.
  useEffect(() => {
    const exiting = rows.filter((row) => !entries?.includes(row));
    if (!exiting.length) return;
    const timer = window.setTimeout(
      () => setRows((prev) => prev.filter((row) => !exiting.includes(row))),
      210,
    );
    return () => window.clearTimeout(timer);
  }, [rows, entries]);

  if (!state && !open) return null;
  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-3 z-45 flex flex-col-reverse pointer-events-none",
        className,
      )}
    >
      {state ? (
        rows.map((data, i) => (
          <SnackbarRow
            key={data.id}
            data={data}
            visible={state.entries.includes(data)}
            newest={i === 0}
            swipe={canSwipeToDismiss}
          >
            {typeof children === "function" ? children(data) : <Snackbar data={data} />}
          </SnackbarRow>
        ))
      ) : (
        <div className="pointer-events-auto" style={{ padding: SnackbarDefaults.OuterPadding }}>
          {typeof children !== "function" && children}
        </div>
      )}
    </div>
  );
}
