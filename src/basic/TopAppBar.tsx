import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useFolmeSpring } from "../anim/folmeSpring";
import { cn } from "../utils/cn";

export const TopAppBarDefaults = {
  TitlePadding: 26,
  TitleControlSpacing: 12,
  NavigationIconPadding: 16,
  ActionIconPadding: 16,
  CollapsedHeight: 52,
  SmallTopAppBarCenterHeight: 50,
  LargeTitleBottomPadding: 4,
  SubtitleBottomPadding: 8,
} as const;

export interface TopAppBarScrollState {
  heightOffsetLimit?: number;
  heightOffset?: number;
  contentOffset?: number;
  overscrollOffset?: number;
  readonly visualContentOffset?: number;
  collapsedFraction?: number;
  readonly overlappedFraction?: number;
}

export interface TopAppBarScrollBehavior {
  state?: TopAppBarScrollState;
  isPinned?: boolean;
  canScroll?: () => boolean;
}

export function rememberTopAppBarState(
  initialHeightOffsetLimit = -Number.MAX_VALUE,
  initialHeightOffset = 0,
  initialContentOffset = 0,
): TopAppBarScrollState {
  return {
    heightOffsetLimit: initialHeightOffsetLimit,
    heightOffset: initialHeightOffset,
    contentOffset: initialContentOffset,
    overscrollOffset: 0,
    get visualContentOffset() {
      return (this.contentOffset ?? 0) + (this.overscrollOffset ?? 0);
    },
    get collapsedFraction() {
      const limit = this.heightOffsetLimit ?? 0;
      return limit !== 0 ? (this.heightOffset ?? 0) / limit : 0;
    },
    get overlappedFraction() {
      const limit = this.heightOffsetLimit ?? 0;
      if (limit === 0) return 0;
      const clamped = Math.max(limit, Math.min(0, limit - (this.contentOffset ?? 0)));
      return 1 - clamped / limit;
    },
  };
}

export function MiuixScrollBehavior(options?: {
  state?: TopAppBarScrollState;
  canScroll?: () => boolean;
  isPinned?: boolean;
}): TopAppBarScrollBehavior {
  return {
    state: options?.state ?? rememberTopAppBarState(),
    canScroll: options?.canScroll ?? (() => true),
    isPinned: options?.isPinned ?? false,
  };
}

export interface TopAppBarProps {
  title: string;
  largeTitle?: string;
  subtitle?: string;
  /** Alias for subtitle */
  subTitle?: string;
  expandable?: boolean;
  /** Alias: false pins compact SmallTopAppBar */
  largeTitleMode?: boolean;
  color?: string;
  titleColor?: string;
  largeTitleColor?: string;
  subtitleColor?: string;
  titleBlurRadius?: number;
  titlePadding?: number;
  navigationIconPadding?: number;
  actionIconPadding?: number;
  navigationIcon?: React.ReactNode;
  actions?: React.ReactNode;
  bottomContent?: React.ReactNode;
  defaultWindowInsetsPadding?: boolean;
  scrollBehavior?: TopAppBarScrollBehavior;
  /** Optional horizontal padding override (e.g. 12px for GlassTopAppBar) */
  horizontalPadding?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function TopAppBar({
  title,
  largeTitle,
  subtitle,
  subTitle,
  expandable = true,
  largeTitleMode,
  color = "var(--miuix-surface)",
  titleColor = "var(--miuix-on-surface)",
  largeTitleColor = "var(--miuix-on-surface)",
  subtitleColor = "var(--miuix-on-surface-variant-summary)",
  titleBlurRadius = 0,
  titlePadding = TopAppBarDefaults.TitlePadding,
  navigationIconPadding = TopAppBarDefaults.NavigationIconPadding,
  actionIconPadding = TopAppBarDefaults.ActionIconPadding,
  navigationIcon,
  actions,
  bottomContent,
  defaultWindowInsetsPadding = true,
  scrollBehavior,
  horizontalPadding,
  className,
  style,
}: TopAppBarProps) {
  const isExpandable = (largeTitleMode ?? expandable) && !scrollBehavior?.isPinned;
  const resolvedLargeTitle = largeTitle ?? title;
  const resolvedSubtitle = subtitle ?? subTitle ?? "";
  const largeTitleRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [expansion, setExpansion] = useState(resolvedSubtitle ? 56 : 38);
  const [scrollY, setScrollY] = useState(0);

  const navPadding = horizontalPadding ?? navigationIconPadding;
  const actPadding = horizontalPadding ?? actionIconPadding;

  const bottomPad = resolvedSubtitle
    ? TopAppBarDefaults.SubtitleBottomPadding
    : TopAppBarDefaults.LargeTitleBottomPadding;
  const collapseRange = Math.max(1, expansion - bottomPad);

  useLayoutEffect(() => {
    const el = largeTitleRef.current;
    if (!el || !isExpandable) return;
    const measure = () => {
      if (el.offsetHeight > 0) setExpansion(el.offsetHeight);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isExpandable, resolvedLargeTitle, resolvedSubtitle]);

  const canScroll = scrollBehavior?.canScroll ? scrollBehavior.canScroll() : true;

  useEffect(() => {
    if (typeof window === "undefined" || !canScroll) return;
    const scrollEl =
      (headerRef.current?.closest('[data-miuix-scroll-container="true"]') as HTMLElement | null) ??
      null;
    const getScrollY = () => (scrollEl ? scrollEl.scrollTop : window.scrollY);
    let rafId: number | null = null;
    let settleTimer: number | null = null;
    const update = () => {
      rafId = null;
      const y = getScrollY();
      setScrollY(y);
      if (isExpandable && collapseRange > 0) {
        const frac = y / collapseRange;
        if (frac > 0.01 && frac < 0.99) {
          if (settleTimer !== null) window.clearTimeout(settleTimer);
          settleTimer = window.setTimeout(() => {
            const currentFrac = getScrollY() / collapseRange;
            if (currentFrac > 0.01 && currentFrac < 0.99) {
              const targetTop = currentFrac >= 0.5 ? collapseRange : 0;
              if (scrollEl) {
                scrollEl.scrollTo({ top: targetTop, behavior: "smooth" });
              } else {
                window.scrollTo({ top: targetTop, behavior: "smooth" });
              }
            }
          }, 180);
        } else if (settleTimer !== null) {
          window.clearTimeout(settleTimer);
          settleTimer = null;
        }
      }
    };
    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };
    update();
    const target: EventTarget = scrollEl ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      target.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (settleTimer !== null) window.clearTimeout(settleTimer);
    };
  }, [isExpandable, collapseRange, canScroll]);

  const barCenterHeight = isExpandable
    ? TopAppBarDefaults.CollapsedHeight
    : TopAppBarDefaults.SmallTopAppBarCenterHeight;
  const collapseFraction = !isExpandable
    ? 1
    : typeof scrollBehavior?.state?.collapsedFraction === "number"
      ? Math.max(0, Math.min(1, scrollBehavior.state.collapsedFraction))
      : collapseRange > 0
        ? Math.max(0, Math.min(1, scrollY / collapseRange))
        : 1;
  const smallBandProgress = useFolmeSpring(!isExpandable && scrollY > 1 ? 1 : 0, {
    damping: 1.0,
    response: 0.25,
  });
  const bandProgress = isExpandable ? collapseFraction : smallBandProgress;

  // Match TopAppBar.kt: collapsedFraction * 3f >= 1f triggers folmeSpring(1.0, 0.3 / 0.15)
  const smallTitleVisible = !isExpandable || collapseFraction * 3 >= 1;
  const springConfig = smallTitleVisible
    ? { damping: 1.0, response: 0.3 }
    : { damping: 1.0, response: 0.15 };

  const smallTitleAlpha = useFolmeSpring(smallTitleVisible ? 1 : 0, springConfig);
  const smallTitleY = useFolmeSpring(smallTitleVisible ? 0 : 20, springConfig);
  const largeTitleFade = Math.min(1, collapseFraction * 1.45);
  const largeTitleAlpha = !isExpandable ? 0 : Math.max(0, 1 - largeTitleFade);
  const largeTitleBlurPx = titleBlurRadius > 0 ? titleBlurRadius * largeTitleFade : 0;
  const smallTitleBlurPx =
    titleBlurRadius > 0 ? titleBlurRadius * 0.5 * Math.max(0, 1 - smallTitleAlpha) : 0;

  const useSurfaceBarBlur = color === "var(--miuix-surface)";
  const headerBottomPad = isExpandable
    ? Math.round(bottomPad * collapseFraction)
    : resolvedSubtitle
      ? 4
      : 2;

  return (
    <>
      <header
        ref={headerRef}
        style={{
          ...(useSurfaceBarBlur ? undefined : { backgroundColor: color }),
          ...style,
        }}
        className={cn(
          "sticky top-0 z-20 transition-colors",
          useSurfaceBarBlur && "miuix-bar-blur",
          className,
        )}
      >
        {color === "transparent" && bandProgress > 0.001 ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -bottom-[10px] -z-10"
          >
            {/* Never put opacity < 1 on a parent of backdrop-filter (creates a Backdrop Root in Chromium/WebKit).
                Approximate ProgressiveBlur.Top(curve = 0.6f) with 6 stacked full-top bands that step down in radius. */}
            {[
              { blur: 26, end: 25 },
              { blur: 14, end: 40 },
              { blur: 9, end: 60 },
              { blur: 6, end: 76 },
              { blur: 3, end: 88 },
              { blur: 1.5, end: 100 },
            ].map((band, idx) => {
              const mask = `linear-gradient(to bottom, black 0%, black ${Math.max(0, band.end - 22)}%, transparent ${band.end}%)`;
              return (
                <div
                  key={idx}
                  data-miuix-glass-blur="true"
                  style={{
                    backdropFilter: `blur(${(band.blur * bandProgress).toFixed(1)}px)`,
                    WebkitBackdropFilter: `blur(${(band.blur * bandProgress).toFixed(1)}px)`,
                    maskImage: mask,
                    WebkitMaskImage: mask,
                  }}
                  className="absolute inset-0"
                />
              );
            })}
            {/* Scrim brush matching GlassTopAppBar.kt ProgressiveTopAppBarBand */}
            <div
              data-miuix-glass-scrim="true"
              style={{
                opacity: bandProgress,
                background:
                  "linear-gradient(to bottom, color-mix(in srgb, var(--miuix-surface) 56%, transparent) 0%, color-mix(in srgb, var(--miuix-surface) 48%, transparent) 25%, color-mix(in srgb, var(--miuix-surface) 34%, transparent) 50%, color-mix(in srgb, var(--miuix-surface) 16%, transparent) 75%, color-mix(in srgb, var(--miuix-surface) 5%, transparent) 90%, transparent 100%)",
              }}
              className="absolute inset-0"
            />
          </div>
        ) : null}

        <div
          style={{ paddingBottom: headerBottomPad }}
          className={cn("mx-auto max-w-4xl", defaultWindowInsetsPadding && "pt-[7px]")}
        >
          <div
            style={{
              height: barCenterHeight,
              paddingLeft: navPadding,
              paddingRight: actPadding,
            }}
            className="relative flex items-center justify-between"
          >
            <div className="z-10 flex shrink-0 items-center">{navigationIcon}</div>

            <div
              style={{
                height: barCenterHeight,
                opacity: smallTitleAlpha,
                transform: `translate3d(-50%, ${smallTitleY}px, 0)`,
                filter: smallTitleBlurPx > 0.1 ? `blur(${smallTitleBlurPx}px)` : undefined,
                pointerEvents: smallTitleAlpha > 0.1 ? "auto" : "none",
              }}
              className="absolute left-1/2 top-0 flex max-w-[60%] flex-col items-center justify-center text-center"
            >
              <h1
                style={{ color: titleColor }}
                className="w-full truncate text-[20px] font-medium leading-[1.15]"
              >
                {title}
              </h1>
              {resolvedSubtitle ? (
                <p
                  style={{ color: subtitleColor }}
                  className="mt-[1px] w-full truncate text-[14px] leading-[1.15]"
                >
                  {resolvedSubtitle}
                </p>
              ) : null}
            </div>

            <div className="z-10 flex shrink-0 items-center gap-1">{actions}</div>
          </div>

          {bottomContent ? <div className="px-3 pb-2">{bottomContent}</div> : null}
        </div>
      </header>

      {isExpandable ? (
        <div
          ref={largeTitleRef}
          style={{
            backgroundColor: color === "transparent" ? "transparent" : color,
            paddingLeft: titlePadding,
            paddingRight: titlePadding,
            paddingBottom: resolvedSubtitle
              ? TopAppBarDefaults.SubtitleBottomPadding
              : TopAppBarDefaults.LargeTitleBottomPadding,
            opacity: largeTitleAlpha,
            filter: largeTitleBlurPx > 0.1 ? `blur(${largeTitleBlurPx}px)` : undefined,
          }}
          className="mx-auto max-w-4xl"
        >
          <h1
            style={{ color: largeTitleColor }}
            className="text-[32px] font-normal leading-normal"
          >
            {resolvedLargeTitle}
          </h1>
          {resolvedSubtitle ? (
            <p
              style={{ color: subtitleColor }}
              className="mt-[1px] text-[14px] leading-[1.2]"
            >
              {resolvedSubtitle}
            </p>
          ) : null}
        </div>
      ) : null}
    </>
  );
}

export function SmallTopAppBar(
  props: Omit<TopAppBarProps, "expandable" | "largeTitleMode" | "largeTitle" | "largeTitleColor">,
) {
  return <TopAppBar {...props} expandable={false} />;
}
