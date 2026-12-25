import React from "react";
import { cn } from "../utils/cn";

export interface WindowCaptionBarProps {
  title?: string;
  subtitle?: string;
  platform?: "windows" | "macos";
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  onMinimize?: () => void;
  onMaximize?: () => void;
  onClose?: () => void;
  height?: number;
  className?: string;
}

export function WindowCaptionBar({
  title,
  subtitle,
  platform = "windows",
  leading,
  trailing,
  onMinimize,
  onMaximize,
  onClose,
  height = 40,
  className,
}: WindowCaptionBarProps) {
  const macControls = (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="h-3 w-3 rounded-full bg-[#FF5F57] hover:brightness-90 cursor-pointer"
      />
      <button
        type="button"
        aria-label="Minimize"
        onClick={onMinimize}
        className="h-3 w-3 rounded-full bg-[#FEBC2E] hover:brightness-90 cursor-pointer"
      />
      <button
        type="button"
        aria-label="Maximize"
        onClick={onMaximize}
        className="h-3 w-3 rounded-full bg-[#28C840] hover:brightness-90 cursor-pointer"
      />
    </div>
  );

  const winControls = (
    <div className="flex items-center">
      <button
        type="button"
        aria-label="Minimize"
        onClick={onMinimize}
        className="flex h-8 w-10 items-center justify-center rounded-md text-[13px] text-[var(--miuix-on-surface-variant-summary)] hover:bg-black/[0.06] dark:hover:bg-white/[0.08] cursor-pointer"
      >
        ─
      </button>
      <button
        type="button"
        aria-label="Maximize"
        onClick={onMaximize}
        className="flex h-8 w-10 items-center justify-center rounded-md text-[12px] text-[var(--miuix-on-surface-variant-summary)] hover:bg-black/[0.06] dark:hover:bg-white/[0.08] cursor-pointer"
      >
        ▢
      </button>
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="flex h-8 w-10 items-center justify-center rounded-md text-[13px] text-[var(--miuix-on-surface-variant-summary)] hover:bg-[var(--miuix-error)] hover:text-white cursor-pointer"
      >
        ✕
      </button>
    </div>
  );

  return (
    <div
      style={{ height }}
      className={cn(
        "flex w-full items-center justify-between border-b border-[var(--miuix-divider-line)]/60 bg-[var(--miuix-surface)] px-3 select-none",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        {platform === "macos" ? macControls : null}
        {leading}
        {title ? (
          <div className="flex items-baseline gap-2">
            <span className="text-[13px] font-medium text-[var(--miuix-on-surface)]">
              {title}
            </span>
            {subtitle ? (
              <span className="text-[12px] text-[var(--miuix-on-surface-variant-summary)]">
                {subtitle}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
      <div className="flex items-center gap-2">
        {trailing}
        {platform === "windows" ? winControls : null}
      </div>
    </div>
  );
}

export interface DesktopWindowProps {
  captionBar?: React.ReactNode;
  cornerRadius?: number;
  className?: string;
  children: React.ReactNode;
}

export function DesktopWindow({
  captionBar,
  cornerRadius = 16,
  className,
  children,
}: DesktopWindowProps) {
  return (
    <div
      style={{ borderRadius: cornerRadius }}
      className={cn(
        "overflow-hidden border border-[var(--miuix-outline)]/60 bg-[var(--miuix-surface)] shadow-2xl",
        className,
      )}
    >
      {captionBar}
      {children}
    </div>
  );
}
