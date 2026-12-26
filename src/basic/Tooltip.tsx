import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cn } from "../utils/cn";

export type TooltipAnchorPosition =
  | "Above"
  | "Below"
  | "Left"
  | "Right"
  | "Start"
  | "End";

export const TooltipAnchorPosition = {
  Above: "Above" as const,
  Below: "Below" as const,
  Left: "Left" as const,
  Right: "Right" as const,
  Start: "Start" as const,
  End: "End" as const,
};

export interface TooltipPositionProvider {
  positioning: TooltipAnchorPosition;
  spacingBetweenTooltipAndAnchor: number;
}

export interface RichTooltipColors {
  containerColor: string;
  contentColor: string;
  titleContentColor: string;
  actionContentColor: string;
}

export const TooltipDefaults = {
  SpacingBetweenTooltipAndAnchor: 8,
  caretSize: { width: 16, height: 8 } as const,
  PlainTooltipMaxWidth: 200,
  PlainTooltipCornerRadius: 12,
  PlainTooltipInsideMargin: "8px 12px",
  plainTooltipContainerColor: "var(--miuix-on-secondary-variant)",
  plainTooltipContentColor: "var(--miuix-secondary-variant)",
  RichTooltipMaxWidth: 320,
  RichTooltipCornerRadius: 16,
  RichTooltipInsideMargin: "16px",
  RichTooltipActionCornerRadius: 8,
  RichTooltipActionInsideMargin: "6px 12px",
  caretShape: () => "caret" as const,
  richTooltipColors: (overrides?: Partial<RichTooltipColors>): RichTooltipColors => ({
    containerColor: overrides?.containerColor ?? "var(--miuix-surface-container)",
    contentColor: overrides?.contentColor ?? "var(--miuix-on-surface-container-variant)",
    titleContentColor: overrides?.titleContentColor ?? "var(--miuix-on-surface-container)",
    actionContentColor: overrides?.actionContentColor ?? "var(--miuix-primary)",
  }),
  rememberTooltipPositionProvider: (
    positioning: TooltipAnchorPosition = TooltipAnchorPosition.Below,
    spacingBetweenTooltipAndAnchor: number = 8,
  ): TooltipPositionProvider => ({
    positioning,
    spacingBetweenTooltipAndAnchor,
  }),
};

export interface TooltipState {
  isVisible: boolean;
  isPersistent: boolean;
  show: (keepOpen?: boolean) => void;
  dismiss: () => void;
  onDispose: () => void;
}

let activeTooltipDismiss: (() => void) | null = null;

export function rememberTooltipState(options?: {
  initialIsVisible?: boolean;
  isPersistent?: boolean;
}): TooltipState {
  const initialIsVisible = options?.initialIsVisible ?? false;
  const isPersistent = options?.isPersistent ?? false;
  const [isVisible, setIsVisible] = useState(initialIsVisible);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const dismiss = useCallback(() => {
    clearTimer();
    setIsVisible(false);
  }, [clearTimer]);

  const show = useCallback((keepOpen = false) => {
    if (activeTooltipDismiss && activeTooltipDismiss !== dismiss) {
      activeTooltipDismiss();
    }
    activeTooltipDismiss = dismiss;
    clearTimer();
    setIsVisible(true);
    if (!isPersistent && !keepOpen) {
      timerRef.current = window.setTimeout(() => {
        setIsVisible(false);
      }, 1500);
    }
  }, [clearTimer, dismiss, isPersistent]);

  const onDispose = useCallback(() => {
    clearTimer();
    if (activeTooltipDismiss === dismiss) {
      activeTooltipDismiss = null;
    }
  }, [clearTimer, dismiss]);

  useEffect(() => onDispose, [onDispose]);

  return useMemo(
    () => ({ isVisible, isPersistent, show, dismiss, onDispose }),
    [isVisible, isPersistent, show, dismiss, onDispose],
  );
}

export const useTooltipState = rememberTooltipState;

const TooltipScopeContext = createContext<{
  positioning: TooltipAnchorPosition;
  dismiss: () => void;
}>({
  positioning: "Below",
  dismiss: () => {},
});

export interface PlainTooltipProps {
  caretShape?: string | null;
  maxWidth?: number;
  cornerRadius?: number;
  containerColor?: string;
  contentColor?: string;
  insideMargin?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function PlainTooltip({
  caretShape = null,
  maxWidth = TooltipDefaults.PlainTooltipMaxWidth,
  cornerRadius = TooltipDefaults.PlainTooltipCornerRadius,
  containerColor = TooltipDefaults.plainTooltipContainerColor,
  contentColor = TooltipDefaults.plainTooltipContentColor,
  insideMargin = TooltipDefaults.PlainTooltipInsideMargin,
  className,
  style,
  children,
}: PlainTooltipProps) {
  const { positioning } = useContext(TooltipScopeContext);
  const showCaret = caretShape != null && (positioning === "Above" || positioning === "Below");

  return (
    <div
      role="tooltip"
      className={cn("relative text-[12px] leading-[1.35] shadow-md", className)}
      style={{
        maxWidth,
        borderRadius: cornerRadius,
        backgroundColor: containerColor,
        color: contentColor,
        padding: insideMargin,
        ...style,
      }}
    >
      {children}
      {showCaret && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute left-1/2 -translate-x-1/2",
            positioning === "Below" ? "-top-[7px]" : "-bottom-[7px] rotate-180",
          )}
          style={{
            width: TooltipDefaults.caretSize.width,
            height: TooltipDefaults.caretSize.height,
            clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
            backgroundColor: containerColor,
          }}
        />
      )}
    </div>
  );
}

export interface RichTooltipProps {
  title?: ReactNode;
  action?: ReactNode;
  caretShape?: string | null;
  maxWidth?: number;
  cornerRadius?: number;
  colors?: RichTooltipColors;
  insideMargin?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  text?: ReactNode;
}

export function RichTooltip({
  title,
  action,
  caretShape = null,
  maxWidth = TooltipDefaults.RichTooltipMaxWidth,
  cornerRadius = TooltipDefaults.RichTooltipCornerRadius,
  colors,
  insideMargin = TooltipDefaults.RichTooltipInsideMargin,
  className,
  style,
  children,
  text,
}: RichTooltipProps) {
  const resolvedColors = colors ?? TooltipDefaults.richTooltipColors();
  const { positioning } = useContext(TooltipScopeContext);
  const showCaret = caretShape != null && (positioning === "Above" || positioning === "Below");

  return (
    <div
      role="dialog"
      className={cn(
        "relative flex flex-col gap-2 text-[14px] leading-[1.4]",
        className,
      )}
      style={{
        maxWidth,
        borderRadius: cornerRadius,
        backgroundColor: resolvedColors.containerColor,
        color: resolvedColors.contentColor,
        padding: insideMargin,
        boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
        ...style,
      }}
    >
      {title != null && (
        <div
          className="font-semibold text-[15px]"
          style={{ color: resolvedColors.titleContentColor }}
        >
          {title}
        </div>
      )}
      <div style={{ color: resolvedColors.contentColor }}>{children ?? text}</div>
      {action != null && (
        <div className="flex justify-end" style={{ color: resolvedColors.actionContentColor }}>
          {action}
        </div>
      )}
      {showCaret && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute left-1/2 -translate-x-1/2",
            positioning === "Below" ? "-top-[7px]" : "-bottom-[7px] rotate-180",
          )}
          style={{
            width: TooltipDefaults.caretSize.width,
            height: TooltipDefaults.caretSize.height,
            clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
            backgroundColor: resolvedColors.containerColor,
          }}
        />
      )}
    </div>
  );
}

export interface TooltipBoxProps {
  positionProvider?: TooltipPositionProvider;
  tooltip?: ReactNode;
  text?: string;
  state?: TooltipState;
  focusable?: boolean;
  enableUserInput?: boolean;
  enabled?: boolean;
  positioning?: TooltipAnchorPosition;
  containerColor?: string;
  contentColor?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function TooltipBox({
  positionProvider,
  tooltip,
  text,
  state: externalState,
  focusable = false,
  enableUserInput = true,
  enabled = true,
  positioning: positioningProp,
  containerColor = TooltipDefaults.plainTooltipContainerColor,
  contentColor = TooltipDefaults.plainTooltipContentColor,
  className,
  style,
  children,
}: TooltipBoxProps) {
  const internalState = rememberTooltipState({ isPersistent: false });
  const state = externalState ?? internalState;
  const wrapperRef = useRef<HTMLSpanElement | null>(null);
  const longPressRef = useRef<number | null>(null);

  const positioning =
    positionProvider?.positioning ?? positioningProp ?? TooltipAnchorPosition.Below;
  const spacing =
    positionProvider?.spacingBetweenTooltipAndAnchor ??
    TooltipDefaults.SpacingBetweenTooltipAndAnchor;

  const interactive = enableUserInput && enabled;

  useEffect(() => {
    if (!state.isVisible || (!focusable && !state.isPersistent)) return;
    const onPointerDown = (e: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        state.dismiss();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") state.dismiss();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [focusable, state]);

  const positionClass = useMemo(() => {
    switch (positioning) {
      case "Above":
        return "left-1/2 -translate-x-1/2 bottom-full";
      case "Left":
      case "Start":
        return "top-1/2 -translate-y-1/2 right-full";
      case "Right":
      case "End":
        return "top-1/2 -translate-y-1/2 left-full";
      case "Below":
      default:
        return "left-1/2 -translate-x-1/2 top-full";
    }
  }, [positioning]);

  const spacingStyle = useMemo<CSSProperties>(() => {
    switch (positioning) {
      case "Above":
        return { marginBottom: spacing };
      case "Left":
      case "Start":
        return { marginRight: spacing };
      case "Right":
      case "End":
        return { marginLeft: spacing };
      case "Below":
      default:
        return { marginTop: spacing };
    }
  }, [positioning, spacing]);

  const renderedTooltip =
    tooltip ??
    (text != null ? (
      <PlainTooltip containerColor={containerColor} contentColor={contentColor}>
        <span>{text}</span>
      </PlainTooltip>
    ) : null);

  return (
    <TooltipScopeContext.Provider value={{ positioning, dismiss: state.dismiss }}>
      <span
        ref={wrapperRef}
        className={cn("relative inline-flex", className)}
        style={style}
        onMouseEnter={() => {
          if (interactive) state.show(true);
        }}
        onMouseLeave={() => {
          if (interactive && !state.isPersistent) state.dismiss();
        }}
        onFocus={() => {
          if (interactive) state.show();
        }}
        onBlur={() => {
          if (interactive && !state.isPersistent) state.dismiss();
        }}
        onTouchStart={() => {
          if (!interactive) return;
          longPressRef.current = window.setTimeout(() => {
            state.show();
          }, 500);
        }}
        onTouchEnd={() => {
          if (longPressRef.current !== null) {
            window.clearTimeout(longPressRef.current);
            longPressRef.current = null;
          }
        }}
      >
        {children}
        {state.isVisible && renderedTooltip && (
          <div
            className={cn(
              "miuix-anim-scale-in absolute z-50 w-max",
              !focusable && "pointer-events-none",
              positionClass,
            )}
            style={spacingStyle}
          >
            {renderedTooltip}
          </div>
        )}
      </span>
    </TooltipScopeContext.Provider>
  );
}

export interface RichTooltipBoxProps {
  text: string;
  state?: TooltipState;
  title?: string;
  actionText?: string;
  onActionClick?: () => void;
  enabled?: boolean;
  positioning?: TooltipAnchorPosition;
  colors?: RichTooltipColors;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function RichTooltipBox({
  text,
  state: externalState,
  title,
  actionText,
  onActionClick,
  enabled = true,
  positioning = TooltipAnchorPosition.Below,
  colors,
  className,
  style,
  children,
}: RichTooltipBoxProps) {
  const internalState = rememberTooltipState({ isPersistent: true });
  const state = externalState ?? internalState;
  const resolvedColors = colors ?? TooltipDefaults.richTooltipColors();

  return (
    <TooltipBox
      positionProvider={TooltipDefaults.rememberTooltipPositionProvider(positioning)}
      state={state}
      focusable
      enableUserInput={enabled}
      className={className}
      style={style}
      tooltip={
        <RichTooltip
          title={title ? <span>{title}</span> : undefined}
          colors={resolvedColors}
          action={
            actionText ? (
              <button
                type="button"
                onClick={() => {
                  onActionClick?.();
                  state.dismiss();
                }}
                className="font-medium cursor-pointer"
                style={{
                  borderRadius: TooltipDefaults.RichTooltipActionCornerRadius,
                  padding: TooltipDefaults.RichTooltipActionInsideMargin,
                  color: resolvedColors.actionContentColor,
                }}
              >
                {actionText}
              </button>
            ) : undefined
          }
        >
          <span>{text}</span>
        </RichTooltip>
      }
    >
      {children}
    </TooltipBox>
  );
}

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  positioning?: TooltipAnchorPosition;
  className?: string;
  style?: CSSProperties;
}

export function Tooltip({
  content,
  children,
  positioning = TooltipAnchorPosition.Above,
  className,
  style,
}: TooltipProps) {
  return (
    <TooltipBox
      positionProvider={TooltipDefaults.rememberTooltipPositionProvider(positioning)}
      className={className}
      style={style}
      tooltip={<PlainTooltip>{content}</PlainTooltip>}
    >
      {children}
    </TooltipBox>
  );
}
