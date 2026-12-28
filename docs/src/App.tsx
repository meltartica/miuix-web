import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  BasicComponent,
  Card,
  GlassDialog,
  GlassIconButton,
  GlassMotion,
  GlassNavigationRailDefaults,
  GlassSearchOverlay,
  GlassShadowsCss,
  MiuixTheme,
  RadioButtonPreference,
  resolveGlassEdgeStroke,
  resolveGlassMaterialStyle,
  SnackbarHost,
  SquircleProvider,
  SwitchPreference,
  SymbolIcon,
  useFolmeSpring,
  useGlassSearchBarAlpha,
  useGlassSearchBarTransition,
  useMiuixTheme,
  useSnackbarHostState,
  useSquircleClip,
  VerticalScrollBar,
} from "miuix-web";
import { Menu, Search, Settings } from "miuix-web/icons";
import { extractTocHeadings, type TocHeading } from "./components/MarkdownRenderer";
import {
  ALL_DOCS,
  COMPONENTS_SIDEBAR,
  GUIDE_SIDEBAR,
  type GeneratedDoc,
  type SidebarGroup,
} from "./data/generatedDocs";
import { DocPage } from "./pages/DocPage";
import { HomePage } from "./pages/HomePage";

const SEARCH_SUGGESTIONS = ["Getting Started", "Button", "GlassCard", "SwitchPreference"] as const;
const KEY_COLORS = [
  { label: "Default", value: undefined },
  { label: "Blue", value: "#3482FF" },
  { label: "Green", value: "#36D167" },
  { label: "Purple", value: "#7C4DFF" },
  { label: "Orange", value: "#FF5722" },
];

const TOP_NAV_ITEMS = [
  { id: "home", label: "Home", hash: "#/" },
  { id: "guide", label: "Getting Started", hash: "#/guide/getting-started" },
  { id: "components", label: "Components", hash: "#/components" },
] as const;

function parseHashRoute(hash: string): string {
  return hash.replace(/^#\/?/, "").replace(/\/+$/, "");
}

function useGlassSurfaceStyle(blurEnabled: boolean) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const mat = resolveGlassMaterialStyle(undefined, {
    resolvedDark,
    isDynamicColor,
    alpha: 1,
    defaultPreset: "puredThin",
  });
  const stroke = resolveGlassEdgeStroke("middle", resolvedDark, 1);
  const combinedShadow = [stroke !== "none" ? stroke : undefined, GlassShadowsCss.Float]
    .filter(Boolean)
    .join(", ");
  const indicatorBg = isDynamicColor
    ? `color-mix(in srgb, var(--miuix-primary) ${resolvedDark ? "18%" : "10%"}, transparent)`
    : resolvedDark
      ? "rgba(255, 255, 255, 0.14)"
      : "rgba(0, 0, 0, 0.08)";

  return {
    resolvedDark,
    indicatorBg,
    style: blurEnabled
      ? {
          backgroundColor: mat.backgroundColor,
          backdropFilter: mat.backdropFilter,
          WebkitBackdropFilter: mat.backdropFilter,
          boxShadow: combinedShadow || "none",
        }
      : {
          backgroundColor: "var(--miuix-surface-container)",
          boxShadow: combinedShadow || "none",
        },
  };
}

/** Image 1: Floating 44px frosted glass pill navbar with text-only items and spring sliding capsule. */
function TopGlassPillNav({
  activeId,
  blurEnabled,
  onSelect,
}: {
  activeId: string;
  blurEnabled: boolean;
  onSelect: (hash: string) => void;
}) {
  const { style, indicatorBg } = useGlassSurfaceStyle(blurEnabled);
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [targetRect, setTargetRect] = useState<{ left: number; width: number } | null>(null);
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const prevIdxRef = useRef<number | null>(null);

  const activeIdx = Math.max(
    0,
    TOP_NAV_ITEMS.findIndex((i) => i.id === activeId),
  );

  useLayoutEffect(() => {
    const measure = () => {
      const btn = itemRefs.current[activeIdx];
      if (!btn) return;
      setTargetRect({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    measure();

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (ro) {
      if (navRef.current) ro.observe(navRef.current);
      for (const el of itemRefs.current) {
        if (el) ro.observe(el);
      }
    }
    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }
    window.addEventListener("resize", measure);
    return () => {
      cancelled = true;
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [activeIdx]);

  const movingRight = prevIdxRef.current === null ? true : activeIdx >= prevIdxRef.current;
  useEffect(() => {
    if (prevIdxRef.current !== null && prevIdxRef.current !== activeIdx) {
      setShouldAnimate(true);
    }
    prevIdxRef.current = activeIdx;
  }, [activeIdx]);

  const leftSpring = useFolmeSpring(
    targetRect?.left ?? 0,
    movingRight ? GlassMotion.navIndicatorTrail() : GlassMotion.navIndicator(),
  );
  const rightSpring = useFolmeSpring(
    targetRect ? targetRect.left + targetRect.width : 0,
    movingRight ? GlassMotion.navIndicator() : GlassMotion.navIndicatorTrail(),
  );

  const pillLeft = shouldAnimate ? leftSpring : (targetRect?.left ?? 0);
  const pillWidth = shouldAnimate
    ? Math.max(0, rightSpring - leftSpring)
    : (targetRect?.width ?? 0);

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      data-miuix-glass-blur={blurEnabled ? "true" : undefined}
      style={{
        height: GlassNavigationRailDefaults.CollapsedHeight,
        paddingLeft: 3,
        paddingRight: 3,
        ...style,
      }}
      className="relative inline-flex max-w-full items-center overflow-x-auto rounded-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {targetRect && pillWidth > 0 ? (
        <span
          aria-hidden="true"
          style={{
            left: pillLeft,
            width: pillWidth,
            height: 38,
            top: 3,
            backgroundColor: indicatorBg,
          }}
          className="pointer-events-none absolute rounded-full"
        />
      ) : null}
      {TOP_NAV_ITEMS.map((item, idx) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => onSelect(item.hash)}
            style={{
              height: 38,
              color: active ? "var(--miuix-on-background)" : "var(--miuix-on-surface-variant-actions)",
            }}
            className={`relative z-10 shrink-0 cursor-pointer rounded-full px-4 text-[14px] whitespace-nowrap transition-colors focus:outline-none ${
              active ? "font-medium" : "font-normal hover:text-[var(--miuix-on-background)]"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

/** Image 2: Separate floating 250px frosted glass sidebar panel with squircle corners, Miuix scrollbar, and capsule active rows. */
function GlassDocSidebar({
  groups,
  activeRoute,
  blurEnabled,
  onNavigate,
  className = "",
}: {
  groups: SidebarGroup[];
  activeRoute: string;
  blurEnabled: boolean;
  onNavigate: (hash: string) => void;
  className?: string;
}) {
  const { style, indicatorBg } = useGlassSurfaceStyle(blurEnabled);
  const squircle = useSquircleClip({ cornerRadius: 28 });
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={squircle.ref}
      data-miuix-glass-blur={blurEnabled ? "true" : undefined}
      style={{
        ...squircle.style,
        borderRadius: 28,
        ...style,
      }}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        ref={scrollRef}
        className="h-full overflow-y-auto px-3 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {groups.map((group, gIdx) => (
          <div key={group.text}>
            {gIdx > 0 ? (
              <div className="mx-3 my-2.5 h-px bg-black/[0.08] dark:bg-white/[0.1]" />
            ) : null}
            <div className="px-3.5 pt-1 pb-1.5 text-[12px] font-semibold tracking-wide text-[var(--miuix-on-surface-variant-actions)]">
              {group.text}
            </div>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active = activeRoute === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => onNavigate(`#/${item.route}`)}
                    style={{
                      height: 40,
                      backgroundColor: active ? indicatorBg : "transparent",
                      color: active
                        ? "var(--miuix-on-background)"
                        : "var(--miuix-on-surface-variant-summary)",
                    }}
                    className={`flex w-full cursor-pointer items-center rounded-full px-3.5 text-left text-[14px] transition-colors focus:outline-none ${
                      active
                        ? "font-medium"
                        : "font-normal hover:bg-black/[0.04] hover:text-[var(--miuix-on-background)] dark:hover:bg-white/[0.06]"
                    }`}
                  >
                    <span className="truncate">{item.text}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <VerticalScrollBar scrollRef={scrollRef} topInset={16} bottomInset={16} />
    </div>
  );
}

/** Right-side "On this page" quick-jump sidebar styled as a floating glass panel matching the left sidebar. */
function OnThisPageSidebar({
  headings,
  blurEnabled,
}: {
  headings: TocHeading[];
  blurEnabled: boolean;
}) {
  const { style, indicatorBg } = useGlassSurfaceStyle(blurEnabled);
  const squircle = useSquircleClip({ cornerRadius: 28 });
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");
  const tocScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveId(headings[0]?.id ?? "");
    if (headings.length === 0) return;

    const onScroll = () => {
      let current = headings[0]?.id ?? "";
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 120) {
          current = h.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [headings]);

  return (
    <div
      ref={squircle.ref}
      data-miuix-glass-blur={blurEnabled ? "true" : undefined}
      style={{
        ...squircle.style,
        borderRadius: 28,
        ...style,
      }}
      className="relative h-full overflow-hidden"
    >
      <div
        ref={tocScrollRef}
        className="h-full overflow-y-auto px-3 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="px-3.5 pt-1 pb-1.5 text-[12px] font-semibold tracking-wide text-[var(--miuix-on-surface-variant-actions)]">
          On this page
        </div>
        <nav aria-label="On this page" className="space-y-0.5">
          {headings.map((h) => {
            const isActive = activeId === h.id;
            const indent = h.level === 2 ? "pl-3.5" : h.level === 3 ? "pl-6" : "pl-9";
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => {
                  const el = document.getElementById(h.id);
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                    setActiveId(h.id);
                  }
                }}
                title={h.text}
                style={{
                  height: 36,
                  backgroundColor: isActive ? indicatorBg : "transparent",
                  color: isActive
                    ? "var(--miuix-on-background)"
                    : "var(--miuix-on-surface-variant-summary)",
                }}
                className={`flex w-full cursor-pointer items-center rounded-full pr-3 text-left text-[13px] leading-[1.35] transition-colors focus:outline-none ${indent} ${
                  isActive
                    ? "font-medium"
                    : "font-normal hover:bg-black/[0.04] hover:text-[var(--miuix-on-background)] dark:hover:bg-white/[0.06]"
                }`}
              >
                <span className="truncate">{h.text}</span>
              </button>
            );
          })}
        </nav>
      </div>
      <VerticalScrollBar scrollRef={tocScrollRef} topInset={16} bottomInset={16} />
    </div>
  );
}

function DocsShell({
  keyColor,
  onKeyColorChange,
}: {
  keyColor: string | undefined;
  onKeyColorChange: (c: string | undefined) => void;
}) {
  const { mode, setMode, isDynamicColor, resolvedDark } = useMiuixTheme();
  const snackbar = useSnackbarHostState();
  const [hash, setHash] = useState(() => (typeof window !== "undefined" ? window.location.hash : "#/"));
  const [squircleEnabled, setSquircleEnabled] = useState(true);
  const [blurEnabled, setBlurEnabled] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("miuix-no-blur", !blurEnabled);
    return () => document.body.classList.remove("miuix-no-blur");
  }, [blurEnabled]);

  const navigate = (nextHash: string) => {
    window.location.hash = nextHash;
    setHash(nextHash);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const routeKey = parseHashRoute(hash);
  const activeDoc: GeneratedDoc | undefined = routeKey ? ALL_DOCS[routeKey] : undefined;
  const isHome = !routeKey || !activeDoc;
  const isGuide = routeKey.startsWith("guide/");
  const activeNavId = isHome ? "home" : isGuide ? "guide" : "components";
  const sidebarGroups = isGuide ? GUIDE_SIDEBAR : COMPONENTS_SIDEBAR;
  const tocHeadings = useMemo(
    () => (activeDoc ? extractTocHeadings(activeDoc.markdown) : []),
    [activeDoc],
  );

  const allDocList = useMemo(() => Object.values(ALL_DOCS), []);
  const filteredDocs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allDocList.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q) ||
        d.route.toLowerCase().includes(q),
    );
  }, [allDocList, searchQuery]);

  const followSystem = mode === "system" || mode === "MonetSystem";
  const docsSearchAlpha = useGlassSearchBarAlpha(searchOpen);
  const docsSearchTransition = useGlassSearchBarTransition(searchOpen);

  return (
    <SquircleProvider enabled={squircleEnabled}>
      <div className="min-h-dvh bg-[var(--miuix-surface)] text-[var(--miuix-on-surface)]">
        {/* Top bar with Image 1 floating glass pill navbar (fixed so it never shifts at scroll end) */}
        <header
          style={
            docsSearchTransition.active || docsSearchAlpha < 0.999
              ? {
                  opacity: docsSearchAlpha,
                  transform: `scale(${docsSearchTransition.scale})`,
                  filter:
                    docsSearchTransition.blurPx > 0.3
                      ? `blur(${docsSearchTransition.blurPx}px)`
                      : undefined,
                }
              : undefined
          }
          className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 py-3"
        >
          <div className="flex w-full items-center justify-between gap-3 px-2 sm:px-4">
            <div className="pointer-events-auto flex shrink-0 items-center gap-2">
              {!isHome ? (
                <div className="md:hidden">
                  <GlassIconButton
                    size={GlassNavigationRailDefaults.CollapsedHeight}
                    onClick={() => setMobileMenuOpen(true)}
                    aria-label="Menu"
                  >
                    <SymbolIcon symbol={Menu} size={22} />
                  </GlassIconButton>
                </div>
              ) : null}
              <button
                type="button"
                onClick={() => navigate("#/")}
                className="flex cursor-pointer items-center gap-2.5 focus:outline-none"
              >
                <img
                  src="./Icon.webp"
                  alt="Miuix"
                  className="size-8 shrink-0 rounded-lg"
                />
                <span className="hidden text-[18px] font-bold tracking-tight text-[var(--miuix-on-surface)] sm:inline">
                  Miuix
                </span>
              </button>
            </div>

            <div className="pointer-events-auto min-w-0">
              <TopGlassPillNav
                activeId={activeNavId}
                blurEnabled={blurEnabled}
                onSelect={navigate}
              />
            </div>

            <div className="pointer-events-auto flex shrink-0 items-center gap-2">
              <GlassIconButton
                size={GlassNavigationRailDefaults.CollapsedHeight}
                onClick={() => setSearchOpen(true)}
                aria-label="Search docs"
              >
                <SymbolIcon symbol={Search} size={22} />
              </GlassIconButton>
              <GlassIconButton
                size={GlassNavigationRailDefaults.CollapsedHeight}
                onClick={() => setSettingsOpen(true)}
                aria-label="Theme settings"
              >
                <SymbolIcon symbol={Settings} size={22} />
              </GlassIconButton>
            </div>
          </div>
        </header>

        {/* Fixed floating glass sidebars + full-width scrolling content */}
        {!isHome ? (
          <aside className="fixed top-[76px] bottom-3 left-4 z-30 hidden w-[250px] sm:left-6 md:block lg:left-8 xl:w-[272px]">
            <GlassDocSidebar
              groups={sidebarGroups}
              activeRoute={routeKey}
              blurEnabled={blurEnabled}
              onNavigate={navigate}
              className="h-full"
            />
          </aside>
        ) : null}
        {!isHome && tocHeadings.length > 0 ? (
          <aside className="fixed top-[76px] right-4 bottom-3 z-30 hidden w-48 sm:right-6 lg:right-8 lg:block xl:w-56 2xl:w-64">
            <OnThisPageSidebar headings={tocHeadings} blurEnabled={blurEnabled} />
          </aside>
        ) : null}
        <div
          style={docsSearchAlpha < 0.999 ? { opacity: docsSearchAlpha } : undefined}
          className="w-full px-4 pt-[76px] pb-12 sm:px-6 lg:px-8"
        >
          <main
            className={`min-w-0 ${
              !isHome ? "md:ml-[274px] xl:ml-[296px]" : ""
            } ${
              !isHome && tocHeadings.length > 0
                ? "lg:mr-[216px] xl:mr-[248px] 2xl:mr-[280px]"
                : ""
            }`}
          >
            {isHome ? (
              <HomePage onNavigate={navigate} />
            ) : activeDoc ? (
              <DocPage
                doc={activeDoc}
                onNavigate={navigate}
                onToast={(msg) => snackbar.showSnackbar(msg)}
              />
            ) : null}
          </main>
        </div>

        {/* Search Overlay across all 90 pages */}
        <GlassSearchOverlay
          show={searchOpen}
          portal
          query={searchQuery}
          onQueryChange={setSearchQuery}
          onDismissRequest={() => setSearchOpen(false)}
          blurEnabled={blurEnabled}
          searchTopPadding={8}
          scrollMaterialThreshold={8}
          label="Search docs"
        >
          {(q) => (
            <div className="flex flex-col gap-2 px-3 py-1">
              {q.trim().length === 0
                ? SEARCH_SUGGESTIONS.map((s) => (
                    <Card key={s}>
                      <BasicComponent title={s} onClick={() => setSearchQuery(s)} />
                    </Card>
                  ))
                : filteredDocs.map((d) => (
                    <Card key={d.route}>
                      <BasicComponent
                        title={d.title}
                        summary={d.summary}
                        onClick={() => navigate(`#/${d.route}`)}
                      />
                    </Card>
                  ))}
            </div>
          )}
        </GlassSearchOverlay>

        {/* Theme Settings Dialog */}
        <GlassDialog
          show={settingsOpen}
          title="Theme Settings"
          onDismissRequest={() => setSettingsOpen(false)}
          dismissText="Done"
        >
          <div className="space-y-2 py-2">
            <Card>
              <RadioButtonPreference
                title="Light"
                selected={!resolvedDark && !followSystem}
                onClick={() => setMode(isDynamicColor ? "MonetLight" : "light")}
              />
              <RadioButtonPreference
                title="Dark"
                selected={resolvedDark && !followSystem}
                onClick={() => setMode(isDynamicColor ? "MonetDark" : "dark")}
              />
              <RadioButtonPreference
                title="Follow System"
                selected={followSystem}
                onClick={() => setMode(isDynamicColor ? "MonetSystem" : "system")}
              />
            </Card>
            <Card>
              <SwitchPreference
                title="Monet Dynamic Color"
                checked={isDynamicColor}
                onCheckedChange={(checked) =>
                  setMode(
                    checked
                      ? followSystem
                        ? "MonetSystem"
                        : resolvedDark
                          ? "MonetDark"
                          : "MonetLight"
                      : followSystem
                        ? "system"
                        : resolvedDark
                          ? "dark"
                          : "light",
                  )
                }
              />
              {isDynamicColor ? (
                <div className="flex flex-wrap gap-2 px-4 pb-3">
                  {KEY_COLORS.map((c) => (
                    <button
                      key={c.label}
                      type="button"
                      onClick={() => onKeyColorChange(c.value)}
                      className="cursor-pointer rounded-full border border-black/10 px-3 py-1 text-[12px] font-medium dark:border-white/15"
                      style={{
                        backgroundColor:
                          keyColor === c.value ? "var(--miuix-primary)" : "var(--miuix-surface-container-high)",
                        color:
                          keyColor === c.value ? "var(--miuix-on-primary)" : "var(--miuix-on-surface)",
                      }}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              ) : null}
              <SwitchPreference
                title="Squircle Shapes"
                checked={squircleEnabled}
                onCheckedChange={setSquircleEnabled}
              />
              <SwitchPreference
                title="Progressive Blur"
                checked={blurEnabled}
                onCheckedChange={setBlurEnabled}
              />
            </Card>
          </div>
        </GlassDialog>

        {/* Mobile left slide-over floating glass sidebar */}
        {mobileMenuOpen ? (
          <div className="fixed inset-0 z-50 md:hidden">
            <div
              aria-hidden="true"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/40"
            />
            <aside className="relative h-full w-[274px] max-w-[85vw] p-3">
              <GlassDocSidebar
                groups={sidebarGroups}
                activeRoute={routeKey}
                blurEnabled={blurEnabled}
                onNavigate={navigate}
                className="h-full"
              />
            </aside>
          </div>
        ) : null}

        <SnackbarHost state={snackbar} />
      </div>
    </SquircleProvider>
  );
}

export default function App() {
  const [keyColor, setKeyColor] = useState<string | undefined>(undefined);
  return (
    <MiuixTheme defaultMode="system" keyColor={keyColor}>
      <DocsShell keyColor={keyColor} onKeyColorChange={setKeyColor} />
    </MiuixTheme>
  );
}
