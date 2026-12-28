import React from "react";
import { Card, SmallTitle, Text, useMiuixTheme } from "miuix-web";
import { CodeBlock } from "./CodeBlock";
import { LiveDemo } from "./LiveDemos";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3 | 4;
}

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .trim();
}

function slugifyHeading(text: string, counts: Map<string, number>): string {
  const base =
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-") || "section";
  const count = counts.get(base) ?? 0;
  counts.set(base, count + 1);
  return count === 0 ? base : `${base}-${count + 1}`;
}

export function extractTocHeadings(markdown: string): TocHeading[] {
  const lines = markdown.split(/\r?\n/);
  const headings: TocHeading[] = [];
  const counts = new Map<string, number>();
  let inFence = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = trimmed.match(/^(#{2,4})\s+(.+)$/);
    if (!m) continue;
    const level = m[1].length as 2 | 3 | 4;
    const text = stripInlineMarkdown(m[2]);
    headings.push({
      id: slugifyHeading(text, counts),
      text,
      level,
    });
  }
  return headings;
}

function resolveInternalHref(currentRoute: string, rawHref: string): string | null {
  if (/^(https?:|mailto:|#)/.test(rawHref)) return null;
  const [pathPart, hashPart] = rawHref.split("#");
  let resolved = pathPart;
  if (pathPart.startsWith("/")) {
    resolved = pathPart.replace(/^\/+/, "");
  } else {
    const baseParts = currentRoute.includes("/")
      ? currentRoute.split("/").slice(0, -1)
      : currentRoute === "components"
        ? ["components"]
        : [];
    const stack = [...baseParts];
    for (const seg of pathPart.split("/")) {
      if (!seg || seg === ".") continue;
      if (seg === "..") stack.pop();
      else stack.push(seg);
    }
    resolved = stack.join("/");
  }
  resolved = resolved.replace(/\/index\.md$/, "").replace(/\.md$/, "").replace(/\/+$/, "");
  if (resolved === "miuix/dokka/index.html") return null;
  if (!resolved) return "#/";
  return `#/${resolved}${hashPart ? `#${hashPart}` : ""}`;
}

function renderInline(
  text: string,
  currentRoute: string,
  onNavigate: (hash: string) => void,
): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }
    const raw = match[0];
    if (raw.startsWith("**") && raw.endsWith("**")) {
      tokens.push(
        <strong key={key++} className="font-semibold text-[var(--miuix-on-surface)]">
          {raw.slice(2, -2)}
        </strong>,
      );
    } else if (raw.startsWith("`") && raw.endsWith("`")) {
      tokens.push(
        <code
          key={key++}
          className="rounded-md bg-[var(--miuix-surface-container-high)] px-1.5 py-0.5 font-mono text-[12.5px] text-[var(--miuix-primary)]"
        >
          {raw.slice(1, -1)}
        </code>,
      );
    } else if (raw.startsWith("[")) {
      const lm = raw.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (lm) {
        const label = lm[1];
        const href = lm[2];
        const internal = resolveInternalHref(currentRoute, href);
        if (internal) {
          tokens.push(
            <a
              key={key++}
              href={internal}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(internal);
              }}
              className="font-medium text-[var(--miuix-primary)] hover:underline"
            >
              {label}
            </a>,
          );
        } else {
          tokens.push(
            <a
              key={key++}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--miuix-primary)] hover:underline"
            >
              {label}
            </a>,
          );
        }
      } else {
        tokens.push(raw);
      }
    }
    lastIndex = match.index + raw.length;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }
  return tokens;
}

const CALLOUT_STYLES: Record<string, { border: string; label: string; color: string }> = {
  warning: {
    border: "border-l-4 border-l-[#FF9800]",
    label: "WARNING",
    color: "#E68A00",
  },
  tip: {
    border: "border-l-4 border-l-[var(--miuix-primary)]",
    label: "TIP",
    color: "var(--miuix-primary)",
  },
  info: {
    border: "border-l-4 border-l-[#3482FF]",
    label: "INFO",
    color: "#3482FF",
  },
  danger: {
    border: "border-l-4 border-l-[#F44336]",
    label: "DANGER",
    color: "#E53935",
  },
};

export interface MarkdownRendererProps {
  markdown: string;
  route: string;
  isGlassPage?: boolean;
  onNavigate: (hash: string) => void;
  onToast: (msg: string) => void;
}

export function MarkdownRenderer({
  markdown,
  route,
  isGlassPage = false,
  onNavigate,
  onToast,
}: MarkdownRendererProps) {
  const { resolvedDark } = useMiuixTheme();
  const demoBg = resolvedDark
    ? "linear-gradient(135deg, #2E2118, #2A1E1E)"
    : "linear-gradient(135deg, #FFEDD5, #FEE2E2)";
  const lines = markdown.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  const headingCounts = new Map<string, number>();
  let i = 0;
  let k = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Inline demo marker ::: demo <id> :::
    const demoMatch = trimmed.match(/^:::\s*demo\s+([^\s:]+)\s*:::$/);
    if (demoMatch) {
      const demoId = demoMatch[1];
      blocks.push(
        <div
          key={k++}
          style={{ background: demoBg }}
          data-demo-glass={isGlassPage ? "true" : undefined}
          className="my-4 flex min-h-[160px] w-full items-center justify-center overflow-hidden rounded-[14px] border border-black/15 p-5 sm:p-6 dark:border-white/20"
        >
          <div className="w-full max-w-[600px]">
            <LiveDemo id={demoId} onToast={onToast} />
          </div>
        </div>,
      );
      i++;
      continue;
    }

    // Callout block ::: warning [title] ... :::
    const calloutMatch = trimmed.match(/^:::\s*(warning|tip|info|danger)(?:\s+(.*))?$/i);
    if (calloutMatch) {
      const kind = calloutMatch[1].toLowerCase();
      const customTitle = calloutMatch[2]?.trim();
      const bodyLines: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ":::") {
        bodyLines.push(lines[i]);
        i++;
      }
      i++; // skip closing :::
      const meta = CALLOUT_STYLES[kind] ?? CALLOUT_STYLES.info;
      blocks.push(
        <Card key={k++} className={`my-4 p-4 ${meta.border}`}>
          <Text
            text={customTitle || meta.label}
            variant="footnote2"
            fontWeight={700}
            color={meta.color}
            className="mb-1 block tracking-wide"
          />
          <p className="text-[14px] leading-[1.6] text-[var(--miuix-on-surface-variant-summary)]">
            {renderInline(bodyLines.join(" ").trim(), route, onNavigate)}
          </p>
        </Card>,
      );
      continue;
    }

    // Fenced code block ```lang
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim() || "TSX";
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      blocks.push(
        <div key={k++} className="my-3">
          <CodeBlock
            code={codeLines.join("\n")}
            label={lang.toUpperCase()}
            onCopy={() => onToast("Copied code")}
          />
        </div>,
      );
      continue;
    }

    // Headings
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2].trim();
      const headingId =
        level >= 2 ? slugifyHeading(stripInlineMarkdown(text), headingCounts) : undefined;
      if (level === 1) {
        blocks.push(
          <h1
            key={k++}
            className="mt-2 mb-3 text-[30px] leading-[1.2] font-bold tracking-tight text-[var(--miuix-on-surface)]"
          >
            {renderInline(text, route, onNavigate)}
          </h1>,
        );
      } else if (level === 2) {
        blocks.push(
          <div key={k++} id={headingId} className="mt-7 mb-2 scroll-mt-24">
            <SmallTitle text={text} />
          </div>,
        );
      } else if (level === 3) {
        blocks.push(
          <h3
            key={k++}
            id={headingId}
            className="mt-5 mb-2 scroll-mt-24 text-[17px] font-semibold text-[var(--miuix-on-surface)]"
          >
            {renderInline(text, route, onNavigate)}
          </h3>,
        );
      } else {
        blocks.push(
          <h4
            key={k++}
            id={headingId}
            className="mt-4 mb-1.5 scroll-mt-24 text-[15px] font-semibold text-[var(--miuix-on-surface)]"
          >
            {renderInline(text, route, onNavigate)}
          </h4>,
        );
      }
      i++;
      continue;
    }

    // Markdown table
    if (trimmed.startsWith("|") && i + 1 < lines.length && lines[i + 1].trim().startsWith("|")) {
      const headerCells = trimmed
        .slice(1, trimmed.endsWith("|") ? -1 : undefined)
        .split("|")
        .map((c) => c.trim());
      i += 2; // skip header & separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const r = lines[i].trim();
        rows.push(
          r
            .slice(1, r.endsWith("|") ? -1 : undefined)
            .split("|")
            .map((c) => c.trim()),
        );
        i++;
      }
      blocks.push(
        <Card key={k++} className="my-3 overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-black/[0.06] text-[var(--miuix-on-surface-variant-actions)] dark:border-white/[0.08]">
                {headerCells.map((hc, idx) => (
                  <th key={idx} className="px-4 py-3 font-semibold whitespace-nowrap">
                    {renderInline(hc, route, onNavigate)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="border-b border-black/[0.04] last:border-b-0 dark:border-white/[0.06]"
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-4 py-2.5 align-top text-[var(--miuix-on-surface-variant-summary)]"
                    >
                      {renderInline(cell, route, onNavigate)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>,
      );
      continue;
    }

    // Bullet list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={k++} className="my-2.5 space-y-1.5 pl-5 text-[15px] leading-[1.6] text-[var(--miuix-on-surface-variant-summary)] list-disc">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, route, onNavigate)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol key={k++} className="my-2.5 space-y-1.5 pl-5 text-[15px] leading-[1.6] text-[var(--miuix-on-surface-variant-summary)] list-decimal">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, route, onNavigate)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    // Paragraph (gather contiguous non-special lines)
    const paraLines: string[] = [trimmed];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith(":::") &&
      !lines[i].trim().startsWith("|") &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p key={k++} className="my-2.5 text-[15px] leading-[1.65] text-[var(--miuix-on-surface-variant-summary)]">
        {renderInline(paraLines.join(" "), route, onNavigate)}
      </p>,
    );
  }

  return <div className="space-y-1">{blocks}</div>;
}
