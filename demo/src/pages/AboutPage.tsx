import React, { useLayoutEffect, useRef, useState } from "react";
import { Back, ChevronBackward } from "miuix-web/icons";
import {
  ArrowPreference,
  GlassBottomSheet,
  GlassCard,
  GlassDropdownPreference,
  GlassIconButton,
  GlassTopAppBar,
  IconButton,
  Scaffold,
  SwitchPreference,
  SymbolIcon,
  Text,
  TopAppBar,
  useMiuixTheme,
} from "miuix-web";
import { BgEffectBackground, sampleBgEffect, type BgEffectFrameInfo } from "../components/BgEffectBackground";

export interface AboutPageProps {
  onBack: () => void;
  onOpenLicenses: () => void;
  /** Mirrors appState.topAppBarStyle == 1 */
  glass?: boolean;
  enableBlur?: boolean;
  centerObstructionStart?: number;
  railInset?: number;
  enableScrollEndHaptic?: boolean;
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

export function AboutPage({ onBack, onOpenLicenses, glass = false, enableBlur = true, centerObstructionStart, railInset = 0, enableScrollEndHaptic }: AboutPageProps) {
  const { resolvedDark } = useMiuixTheme();
  const titleRef = useRef<HTMLDivElement>(null);
  const handleFrame = (colors: Float32Array, points: Float32Array, info: BgEffectFrameInfo) => {
    const el = titleRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const surface: [number, number, number] = resolvedDark ? [0, 0, 0] : [0.9686, 0.9686, 0.9686];
    const py = rect.top + rect.height * 0.5;
    const stops: string[] = [];
    const sampleCount = 5;
    for (let i = 0; i < sampleCount; i++) {
      const t = i / (sampleCount - 1);
      const px = rect.left + rect.width * t;
      let [r, g, b] = sampleBgEffect(px, py, colors, points, info, surface);
      if (resolvedDark) {
        // Approximate ColorDodge(0xe6a1a1a1) + LinearLight(0x4de6e6e6) from AboutPage.kt
        const dodge = (v: number) => Math.min(1, v / (1 - 0.631 * 0.902));
        const light = (v: number) => Math.min(1, Math.max(0, v + (2 * 0.902 - 1) * 0.302));
        r = light(dodge(r));
        g = light(dodge(g));
        b = light(dodge(b));
      } else {
        // Approximate ColorBurn(0xcc4a4a4a) + LinearLight(0xff4f4f4f) from AboutPage.kt
        const burn = (v: number) => Math.max(0, 1 - (1 - v) / Math.max(0.15, 0.29));
        const light = (v: number) => Math.min(1, Math.max(0, v + (2 * 0.31 - 1)));
        r = light(burn(r));
        g = light(burn(g));
        b = light(burn(b));
      }
      stops.push(`rgb(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}) ${(t * 100).toFixed(0)}%`);
    }
    el.style.backgroundImage = `linear-gradient(90deg, ${stops.join(", ")})`;
  };
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isOs3Effect, setIsOs3Effect] = useState(true);
  const [dynamicBackground, setDynamicBackground] = useState(true);
  const [isFullScreenBackground, setIsFullScreenBackground] = useState(true);
  const [showTextureSet, setShowTextureSet] = useState(false);

  const logoSpacerRef = useRef<HTMLDivElement>(null);
  const logoHeaderRef = useRef<HTMLDivElement>(null);
  const [logoHeight, setLogoHeight] = useState(313);
  const [headerHeight, setHeaderHeight] = useState(64);

  useLayoutEffect(() => {
    const spacer = logoSpacerRef.current;
    const logo = logoHeaderRef.current;
    const host = spacer?.closest<HTMLElement>('[data-miuix-scroll-container="true"]');
    const header = host?.querySelector("header");
    if (!host || !header || !logo || !spacer) return;
    const update = () => {
      const distance = Math.min(spacer.offsetHeight, host.scrollHeight - host.clientHeight);
      setScrollProgress(distance > 0 ? clamp(host.scrollTop / distance, 0, 1) : 0);
    };
    const measure = () => {
      setHeaderHeight(header.offsetHeight);
      setLogoHeight(logo.offsetHeight);
      update();
    };
    measure();
    const observer = new ResizeObserver(measure);
    for (const element of [host, header, logo, spacer]) observer.observe(element);
    host.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      host.removeEventListener("scroll", update);
    };
  }, [glass]);

  const collapsed = scrollProgress === 1;
  const barProps = {
    title: "About",
    expandable: false,
    centerObstructionStart,
    isContentScrolled: scrollProgress > 0,
    progressiveBlur: enableBlur,
    color: "transparent",
    titleColor: scrollProgress >= 0.45 ? "var(--miuix-on-surface)" : "transparent",
    className: "[&_h1]:transition-colors [&_h1]:duration-200",
    style: { backgroundColor: collapsed && !enableBlur ? "var(--miuix-surface)" : "transparent" },
  };

  const iconProgress = clamp((scrollProgress - 0.35) / 0.15, 0, 1);
  const projectNameProgress = clamp((scrollProgress - 0.2) / 0.15, 0, 1);
  const versionCodeProgress = clamp((scrollProgress - 0.05) / 0.15, 0, 1);

  const topBar = glass ? (
    <GlassTopAppBar
      {...barProps}
      navigationIcon={
        <GlassIconButton onClick={onBack} aria-label="Back">
          <SymbolIcon symbol={ChevronBackward} size={28} />
        </GlassIconButton>
      }
    />
  ) : (
    <TopAppBar
      {...barProps}
      showBlurBand={false}
      color={collapsed ? "var(--miuix-surface)" : "transparent"}
      style={undefined}
      navigationIcon={
        <IconButton onClick={onBack} aria-label="Back">
          <SymbolIcon symbol={Back} size={24} />
        </IconButton>
      }
    />
  );

  return (
    <div className="demo-rail-pane" style={{ marginInlineStart: railInset }}>
    <BgEffectBackground
      dynamicBackground={dynamicBackground}
      isOs3Effect={isOs3Effect}
      isFullSize={isFullScreenBackground}
      alpha={1 - scrollProgress}
      logoHeight={logoHeight + 126}
      onFrame={handleFrame}
    >
      {/* Sticky zero-height logo header behind scrolling cards */}
      <div className="pointer-events-none sticky top-0 z-0 h-0 w-full overflow-visible">
        <div
          ref={logoHeaderRef}
          className="flex flex-col items-center"
          style={{ paddingTop: headerHeight + 92 }}
        >
        <div
          style={{
            opacity: 1 - iconProgress,
            transform: `scale(${1 - iconProgress * 0.05})`,
          }}
          className="flex h-[88px] w-[88px] items-center justify-center rounded-[24px] bg-white shadow-sm"
        >
          <img
            src={`${import.meta.env.BASE_URL}ic_launcher.png`}
            alt="Miuix"
            className="h-[74px] w-[74px] object-contain"
          />
        </div>

        <div
          ref={titleRef}
          style={{
            opacity: 1 - projectNameProgress,
            transform: `scale(${1 - projectNameProgress * 0.05})`,
            backgroundImage: "linear-gradient(90deg, #8fb4ff, #b9a3ff)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
          }}
          className="mt-3 mb-[5px] px-2 leading-[1.15]"
        >
          <Text
            text="Miuix for React"
            fontSize={35}
            fontWeight={700}
            color="transparent"
          />
        </div>

        <div
          style={{
            opacity: 1 - versionCodeProgress,
            transform: `scale(${1 - versionCodeProgress * 0.05})`,
          }}
        >
          <Text
            text="v1.1.0 (1590)"
            fontSize={14}
            color="var(--miuix-on-surface-variant-summary)"
          />
        </div>
        </div>
      </div>

      <Scaffold enableMouseDrag scrollMode="container" topBar={topBar} containerColor="transparent" enableScrollEndHaptic={enableScrollEndHaptic}>
        <div className="relative z-10 w-full">
          <div
            ref={logoSpacerRef}
            onClick={() => setShowTextureSet(true)}
            style={{ height: Math.max(200, logoHeight - headerHeight + 126) }}
            className="w-full cursor-pointer"
            aria-label="Open Background Effect Settings"
          />

          <div style={{ minHeight: `calc(100dvh - ${headerHeight}px)` }} className="pb-3">
            <GlassCard className="mx-3">
              <ArrowPreference
                title="View Source"
                endActions={
                  <Text
                    text="GitHub"
                    variant="body2"
                    color="var(--miuix-on-surface-variant-actions)"
                  />
                }
                href="https://github.com/compose-miuix-ui/miuix"
              />
              <ArrowPreference
                title="Join Group"
                endActions={
                  <Text
                    text="Telegram"
                    variant="body2"
                    color="var(--miuix-on-surface-variant-actions)"
                  />
                }
                href="https://t.me/YuKongA13579"
              />
            </GlassCard>

            <GlassCard className="mx-3 mt-3">
              <ArrowPreference
                title="License"
                endActions={
                  <Text
                    text="Apache-2.0"
                    variant="body2"
                    color="var(--miuix-on-surface-variant-actions)"
                  />
                }
                href="https://www.apache.org/licenses/LICENSE-2.0.txt"
              />
              <ArrowPreference
                title="Third Party Licenses"
                onClick={onOpenLicenses}
              />
            </GlassCard>
          </div>
        </div>
      </Scaffold>

      <GlassBottomSheet
        show={showTextureSet}
        title="Background Effect"
        insideMargin={{ width: 0, height: 0 }}
        onDismissRequest={() => setShowTextureSet(false)}
      >
        <div className="pb-4">
          <GlassCard className="mx-3">
            <GlassDropdownPreference
              title="Effect Variant"
              items={["OS2", "OS3"]}
              selectedIndex={isOs3Effect ? 1 : 0}
              onSelectedIndexChange={(idx) => setIsOs3Effect(idx === 1)}
            />
            <SwitchPreference
              title="Dynamic Background"
              checked={dynamicBackground}
              onCheckedChange={setDynamicBackground}
            />
            <SwitchPreference
              title="Full Screen Background"
              checked={isFullScreenBackground}
              onCheckedChange={setIsFullScreenBackground}
            />
          </GlassCard>
        </div>
      </GlassBottomSheet>
    </BgEffectBackground>
    </div>
  );
}
