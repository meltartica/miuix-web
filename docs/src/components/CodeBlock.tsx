import React, { useState } from "react";
import { Card, IconButton, Text } from "miuix-web";
import { Copy } from "miuix-web/icons";
import { SymbolIcon } from "miuix-web";

export interface CodeBlockProps {
  code: string;
  label?: string;
  onCopy?: (label?: string) => void;
  className?: string;
}

export function CodeBlock({ code, label, onCopy, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopied(true);
    onCopy?.(label);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <Card className={className}>
      <div className="flex items-center justify-between border-b border-black/[0.06] px-4 py-2 dark:border-white/[0.08]">
        <Text
          text={label ?? "TSX"}
          variant="footnote2"
          fontWeight={600}
          color="var(--miuix-on-surface-variant-actions)"
        />
        <div className="flex items-center gap-1.5">
          {copied ? (
            <Text text="Copied" variant="footnote2" color="var(--miuix-primary)" />
          ) : null}
          <IconButton aria-label="Copy code" onClick={handleCopy}>
            <SymbolIcon symbol={Copy} size={18} color="var(--miuix-on-surface-variant-actions)" />
          </IconButton>
        </div>
      </div>
      <pre className="overflow-x-auto px-4 py-3 text-[13px] leading-[1.55] text-[var(--miuix-on-surface)]">
        <code>{code}</code>
      </pre>
    </Card>
  );
}
