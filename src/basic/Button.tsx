import React from "react";
import { useSquircleClip } from "../squircle/useSquircle";
import { cn } from "../utils/cn";

export interface ButtonColors {
  color: string;
  disabledColor: string;
  contentColor: string;
  disabledContentColor: string;
}

export interface TextButtonColors {
  color: string;
  disabledColor: string;
  textColor: string;
  disabledTextColor: string;
}

export const ButtonDefaults = {
  MinWidth: 58,
  MinHeight: 40,
  CornerRadius: 16,
  InsideMargin: "13px 16px",
  buttonColors: (options?: Partial<ButtonColors>): ButtonColors => ({
    color: options?.color ?? "var(--miuix-secondary-variant)",
    disabledColor: options?.disabledColor ?? "var(--miuix-disabled-secondary-variant)",
    contentColor: options?.contentColor ?? "var(--miuix-on-secondary-variant)",
    disabledContentColor:
      options?.disabledContentColor ?? "var(--miuix-disabled-on-secondary-variant)",
  }),
  buttonColorsPrimary: (options?: Partial<ButtonColors>): ButtonColors => ({
    color: options?.color ?? "var(--miuix-primary)",
    disabledColor: options?.disabledColor ?? "var(--miuix-disabled-primary-button)",
    contentColor: options?.contentColor ?? "var(--miuix-on-primary)",
    disabledContentColor:
      options?.disabledContentColor ?? "var(--miuix-disabled-on-primary-button)",
  }),
  textButtonColors: (options?: Partial<TextButtonColors>): TextButtonColors => ({
    color: options?.color ?? "var(--miuix-secondary-variant)",
    disabledColor: options?.disabledColor ?? "var(--miuix-disabled-secondary-variant)",
    textColor: options?.textColor ?? "var(--miuix-on-secondary-variant)",
    disabledTextColor:
      options?.disabledTextColor ?? "var(--miuix-disabled-on-secondary-variant)",
  }),
  textButtonColorsPrimary: (options?: Partial<TextButtonColors>): TextButtonColors => ({
    color: options?.color ?? "var(--miuix-primary)",
    disabledColor: options?.disabledColor ?? "var(--miuix-disabled-primary-button)",
    textColor: options?.textColor ?? "var(--miuix-on-primary)",
    disabledTextColor:
      options?.disabledTextColor ?? "var(--miuix-disabled-on-primary-button)",
  }),
} as const;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary" | "danger";
  enabled?: boolean;
  cornerRadius?: number;
  minWidth?: number;
  minHeight?: number;
  colors?: ButtonColors;
  insideMargin?: string | number;
}

export function Button({
  variant = "default",
  enabled,
  disabled,
  cornerRadius = ButtonDefaults.CornerRadius,
  minWidth = ButtonDefaults.MinWidth,
  minHeight = ButtonDefaults.MinHeight,
  colors,
  insideMargin = ButtonDefaults.InsideMargin,
  className,
  children,
  style,
  type = "button",
  ...rest
}: ButtonProps) {
  const isDisabled = disabled ?? (enabled === false);
  const squircle = useSquircleClip<HTMLButtonElement>({ cornerRadius });
  const resolvedColors: ButtonColors =
    colors ??
    (variant === "primary"
      ? ButtonDefaults.buttonColorsPrimary()
      : variant === "danger"
        ? {
            color: "var(--miuix-error)",
            disabledColor: "var(--miuix-disabled-secondary-variant)",
            contentColor: "var(--miuix-on-error)",
            disabledContentColor: "var(--miuix-disabled-on-secondary-variant)",
          }
        : ButtonDefaults.buttonColors());

  return (
    <button
      ref={squircle.ref}
      type={type}
      disabled={isDisabled}
      style={{
        ...squircle.style,
        minWidth,
        minHeight,
        padding: insideMargin,
        backgroundColor: isDisabled ? resolvedColors.disabledColor : resolvedColors.color,
        color: isDisabled ? resolvedColors.disabledContentColor : resolvedColors.contentColor,
        ...style,
      }}
      className={cn(
        "miuix-sink inline-flex items-center justify-center gap-2 text-[17px] font-normal leading-[23px]",
        !isDisabled && (variant === "primary" || variant === "danger" ? "hover:brightness-105" : "hover:brightness-95 dark:hover:brightness-110"),
        isDisabled ? "cursor-not-allowed" : "cursor-pointer",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export interface TextButtonProps
  extends Omit<ButtonProps, "children" | "colors"> {
  text: string;
  colors?: TextButtonColors;
  textStyle?: React.CSSProperties;
}

export function TextButton({ text, colors, textStyle, ...rest }: TextButtonProps) {
  const mappedColors: ButtonColors | undefined = colors
    ? {
        color: colors.color,
        disabledColor: colors.disabledColor,
        contentColor: colors.textColor,
        disabledContentColor: colors.disabledTextColor,
      }
    : undefined;
  return (
    <Button colors={mappedColors} {...rest}>
      <span style={textStyle}>{text}</span>
    </Button>
  );
}
