import React from "react";
import { MiuixTextStyles, Text } from "./Text";
import { cn } from "../utils/cn";

export const SmallTitleDefaults = {
  InsideMargin: "8px 28px",
};

export interface SmallTitleProps {
  text?: string;
  children?: React.ReactNode;
  textColor?: string;
  insideMargin?: string | number;
  right?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function SmallTitle({
  text,
  children,
  textColor = "var(--miuix-on-background-variant)",
  insideMargin = SmallTitleDefaults.InsideMargin,
  right,
  className,
  style,
}: SmallTitleProps) {
  return (
    <div
      style={{ padding: insideMargin, ...style }}
      className={cn("flex items-center justify-between", className)}
    >
      <Text
        text={text}
        style={{ ...MiuixTextStyles.subtitle, lineHeight: "19px", letterSpacing: "0.04em" }}
        color={textColor}
      >
        {children}
      </Text>
      {right ? (
        <div
          style={{ color: textColor }}
          className="text-[13px] font-medium"
        >
          {right}
        </div>
      ) : null}
    </div>
  );
}
