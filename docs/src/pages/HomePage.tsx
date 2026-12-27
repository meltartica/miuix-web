import React from "react";
import {
  Button,
  GlassCard,
  SymbolIcon,
  SymbolWeights,
  Text,
} from "miuix-web";
import { Book, Link, Tune, Wallpaper } from "miuix-web/icons";

const UPSTREAM_FEATURES = [
  {
    icon: Tune,
    title: "Easy to Use",
    details: "Similar to Compose Material with low learning curve for quick integration.",
  },
  {
    icon: Wallpaper,
    title: "Xiaomi Aesthetics",
    details: "Authentic Xiaomi HyperOS design language and interactive effects for your apps.",
  },
  {
    icon: Book,
    title: "Rich Components",
    details: "Comprehensive basic and complex components for most application scenarios.",
  },
  {
    icon: Link,
    title: "Cross-Platform",
    details: "One codebase for Android, iOS, Desktop and more via Compose Multiplatform.",
  },
] as const;

export function HomePage({
  onNavigate,
}: {
  onNavigate: (hash: string) => void;
}) {
  return (
    <div className="space-y-8 pb-12">
      {/* 1:1 Upstream Hero */}
      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#3482FF]/12 via-[var(--miuix-surface-container)] to-[#7C4DFF]/12 px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="flex flex-col-reverse items-center justify-between gap-8 md:flex-row">
          <div className="max-w-3xl flex-1 space-y-3 text-center md:text-left">
            <h1 className="text-[44px] leading-[1.08] font-bold tracking-tight text-[var(--miuix-primary)] sm:text-[54px]">
              Miuix
            </h1>
            <p className="text-[28px] leading-[1.2] font-bold tracking-tight text-[var(--miuix-on-surface)] sm:text-[34px]">
              A UI library for React &amp; Tailwind CSS
            </p>
            <Text
              text="Provides components with Xiaomi HyperOS design style"
              variant="body1"
              color="var(--miuix-on-surface-variant-summary)"
              className="block pt-1"
            />
            <div className="flex flex-wrap items-center justify-center gap-3 pt-4 md:justify-start">
              <Button variant="primary" onClick={() => onNavigate("#/guide/getting-started")}>
                Getting Started
              </Button>
              <Button onClick={() => onNavigate("#/components")}>Components</Button>
              <Button
                onClick={() =>
                  window.open(
                    "https://github.com/compose-miuix-ui/miuix",
                    "_blank",
                    "noopener,noreferrer",
                  )
                }
              >
                GitHub
              </Button>
            </div>
          </div>
          <img
            src="./Icon.webp"
            alt="Logo"
            className="size-36 shrink-0 rounded-[32px] shadow-xl sm:size-44 md:size-48"
          />
        </div>
      </section>

      {/* 1:1 Upstream Features with Miuix SymbolIcons */}
      <section>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {UPSTREAM_FEATURES.map((f) => (
            <GlassCard key={f.title} cornerRadius={22} className="p-5">
              <div className="mb-3 inline-flex size-11 items-center justify-center rounded-2xl bg-[var(--miuix-surface-container-high)]">
                <SymbolIcon
                  symbol={f.icon}
                  size={24}
                  weight={SymbolWeights.Medium}
                  color="var(--miuix-primary)"
                />
              </div>
              <Text text={f.title} variant="subtitle" fontWeight={600} className="block" />
              <Text
                text={f.details}
                variant="footnote1"
                color="var(--miuix-on-surface-variant-summary)"
                className="mt-1.5 block"
              />
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 1:1 Upstream Footer */}
      <footer className="border-t border-black/[0.06] pt-6 text-center dark:border-white/[0.08]">
        <Text
          text="Released under the Apache-2.0 License"
          variant="footnote2"
          color="var(--miuix-on-surface-variant-summary)"
          className="block"
        />
        <Text
          text={`Copyright © 2024-${new Date().getFullYear()} compose-miuix-ui`}
          variant="footnote2"
          color="var(--miuix-on-surface-variant-actions)"
          className="mt-1 block"
        />
      </footer>
    </div>
  );
}
