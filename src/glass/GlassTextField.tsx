import React, { type CSSProperties } from "react";
import { TextFieldDefaults, type TextFieldColors } from "../basic/TextField";
import { cn } from "../utils/cn";

export const GlassTextFieldDefaults = {
  CornerRadius: TextFieldDefaults.CornerRadius,
  InsideMargin: TextFieldDefaults.InsideMargin,
  textFieldColors: (overrides?: Partial<TextFieldColors>): TextFieldColors =>
    TextFieldDefaults.textFieldColors({
      backgroundColor: "rgba(255, 255, 255, 0.14)",
      ...overrides,
    }),
};

export interface GlassTextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value: string;
  onValueChange: (value: string) => void;
  label?: string;
  useLabelAsPlaceholder?: boolean;
  colors?: TextFieldColors;
  insideMargin?: string;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  cornerRadius?: number;
  style?: CSSProperties;
}

export function GlassTextField({
  value,
  onValueChange,
  label,
  useLabelAsPlaceholder = false,
  placeholder,
  colors,
  insideMargin = GlassTextFieldDefaults.InsideMargin,
  leadingIcon,
  trailingIcon,
  cornerRadius = GlassTextFieldDefaults.CornerRadius,
  className,
  style,
  ...rest
}: GlassTextFieldProps) {
  const resolvedPlaceholder = useLabelAsPlaceholder && label ? label : placeholder;

  return (
    <div
      style={{
        borderRadius: cornerRadius,
        padding: insideMargin,
        ...(colors?.backgroundColor ? { backgroundColor: colors.backgroundColor } : undefined),
        ...style,
      }}
      className={cn("miuix-glass flex items-center gap-2.5", className)}
    >
      {leadingIcon}
      <input
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        placeholder={resolvedPlaceholder}
        className="w-full bg-transparent text-[16px] text-[var(--miuix-on-surface)] placeholder:text-[var(--miuix-on-surface-variant-actions)] focus:outline-none"
        {...rest}
      />
      {trailingIcon}
    </div>
  );
}
