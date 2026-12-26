import React from "react";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";

export interface TextStyleConfig {
  fontSize?: string | number;
  fontWeight?: React.CSSProperties["fontWeight"];
  fontStyle?: React.CSSProperties["fontStyle"];
  fontFamily?: string;
  letterSpacing?: string | number;
  textDecoration?: React.CSSProperties["textDecoration"];
  textAlign?: React.CSSProperties["textAlign"];
  lineHeight?: string | number;
  color?: string;
}

export const MiuixTextStyles = {
  main: { fontSize: "17px" },
  paragraph: { fontSize: "17px", lineHeight: "1.2em" },
  body1: { fontSize: "16px" },
  body2: { fontSize: "14px" },
  button: { fontSize: "17px" },
  footnote1: { fontSize: "13px" },
  footnote2: { fontSize: "11px" },
  headline1: { fontSize: "17px" },
  headline2: { fontSize: "16px" },
  subtitle: { fontSize: "14px", fontWeight: 700 },
  title1: { fontSize: "32px" },
  title2: { fontSize: "24px" },
  title3: { fontSize: "20px" },
  title4: { fontSize: "18px" },
} as const satisfies Record<string, TextStyleConfig>;

export type MiuixTextVariant = keyof typeof MiuixTextStyles;

export interface TextProps {
  text?: string;
  children?: React.ReactNode;
  as?: "span" | "p" | "div" | "h1" | "h2" | "h3" | "h4" | "label";
  style?: TextStyleConfig;
  variant?: MiuixTextVariant;
  color?: string;
  fontSize?: string | number;
  fontStyle?: React.CSSProperties["fontStyle"];
  fontWeight?: React.CSSProperties["fontWeight"];
  fontFamily?: string;
  letterSpacing?: string | number;
  textDecoration?: React.CSSProperties["textDecoration"];
  textAlign?: React.CSSProperties["textAlign"];
  lineHeight?: string | number;
  overflow?: "clip" | "ellipsis";
  softWrap?: boolean;
  maxLines?: number;
  minLines?: number;
  onTextLayout?: (el: HTMLElement | null) => void;
  className?: string;
}

export function Text({
  text,
  children,
  as: Component = "span",
  style,
  variant = "main",
  color,
  fontSize,
  fontStyle,
  fontWeight,
  fontFamily,
  letterSpacing,
  textDecoration,
  textAlign,
  lineHeight,
  overflow = "clip",
  softWrap = true,
  maxLines,
  minLines = 1,
  onTextLayout,
  className,
}: TextProps) {
  const { textStyles } = useMiuixTheme();
  const baseStyle: TextStyleConfig = style ?? textStyles[variant] ?? MiuixTextStyles[variant];
  const isSingleLineEllipsis = maxLines === 1;
  const isMultiLineClamp = typeof maxLines === "number" && maxLines > 1;

  const computedStyle: React.CSSProperties = {
    color: color ?? baseStyle.color,
    fontSize: fontSize ?? baseStyle.fontSize,
    fontStyle: fontStyle ?? baseStyle.fontStyle,
    fontWeight: fontWeight ?? baseStyle.fontWeight,
    fontFamily: fontFamily ?? baseStyle.fontFamily,
    letterSpacing: letterSpacing ?? baseStyle.letterSpacing,
    textDecoration: textDecoration ?? baseStyle.textDecoration,
    textAlign: textAlign ?? baseStyle.textAlign,
    lineHeight: lineHeight ?? baseStyle.lineHeight,
    minHeight: minLines > 1 ? `${minLines * 1.2}em` : undefined,
    whiteSpace: !softWrap ? "nowrap" : undefined,
    ...(isMultiLineClamp
      ? {
          display: "-webkit-box",
          WebkitLineClamp: maxLines,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }
      : undefined),
  };

  return (
    <Component
      ref={onTextLayout as React.Ref<never>}
      style={computedStyle}
      className={cn(
        "miuix-text",
        variant === "paragraph" && lineHeight == null && baseStyle.lineHeight === 1.2 && "miuix-paragraph",
        Component !== "span" && "block",
        isSingleLineEllipsis && (overflow === "ellipsis" ? "truncate" : "overflow-hidden whitespace-nowrap"),
        overflow === "clip" && !softWrap && "overflow-hidden",
        className,
      )}
    >
      {text ?? children}
    </Component>
  );
}
