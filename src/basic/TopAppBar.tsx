import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useFolmeSpring } from "../anim/folmeSpring";
import { ProgressiveBlur } from "../blur/Backdrop";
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
  progressiveBlur?: boolean;
  /** Show the progressive Glass band on transparent bars. */
  showBlurBand?: boolean;
  isContentScrolled?: boolean;
  bandOverhang?: number;
  titleAlpha?: () => number;
  /** Start edge of a centered navigation capsule, in CSS pixels. */
  centerObstructionStart?: number;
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
  progressiveBlur = true,
  showBlurBand = true,
  isContentScrolled,
  bandOverhang = 10,
  titleAlpha,
  centerObstructionStart,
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
  const bottomContentRef = useRef<HTMLDivElement>(null);
  const [expansion, setExpansion] = useState(resolvedSubtitle ? 56 : 38);
  const [headerHeight, setHeaderHeight] = useState(52);
  const [bottomContentHeight, setBottomContentHeight] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [smallBandProgress, setSmallBandProgress] = useState(
    !isExpandable && (isContentScrolled ?? false) ? 1 : 0,
  );
  const smallBandRef = useRef(smallBandProgress);

  const navPadding = horizontalPadding ?? navigationIconPadding;
  const actPadding = horizontalPadding ?? actionIconPadding;

  const leadingRef = useRef<HTMLDivElement>(null);
  const trailingRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [bounds, setBounds] = useState<{ start: number; width: number }>();

  useLayoutEffect(() => {
    const header = headerRef.current;
    const leading = leadingRef.current;
    const trailing = trailingRef.current;
    const group = titleRef.current;
    if (!header || !leading || !trailing || !group) return;
    const measure = () => {
      const gap = Math.min(titlePadding, TopAppBarDefaults.TitleControlSpacing);
      const start = leading.offsetWidth ? navPadding + leading.offsetWidth + gap : titlePadding;
      const end = trailing.offsetWidth ? actPadding + trailing.offsetWidth + gap : titlePadding;
      const width = header.clientWidth;
      const available = Math.max(0, width - start - end);
      const limit = centerObstructionStart === undefined ? available : centerObstructionStart - gap - start;
      const max = centerObstructionStart !== undefined && limit < 48 ? 0 : Math.min(available, limit);
      const natural = Math.max(...Array.from(group.children, child => child.scrollWidth));
      const centered = centerObstructionStart === undefined && natural <= width - 2 * Math.max(start, end);
      setBounds(centered ? undefined : { start, width: max });
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    for (const el of [header, leading, trailing, group]) observer.observe(el);
    return () => observer.disconnect();
  }, [title, resolvedSubtitle, navPadding, actPadding, titlePadding, centerObstructionStart]);

  const bottomPad = resolvedSubtitle
    ? TopAppBarDefaults.SubtitleBottomPadding
    : TopAppBarDefaults.LargeTitleBottomPadding;
  const collapseRange = Math.max(1, expansion - bottomPad);

  useLayoutEffect(() => {
    const el = largeTitleRef.current;
    if (!el || !isExpandable) return;
    const measure = () => {
      const h = el.scrollHeight || el.offsetHeight;
      if (h > 0) setExpansion(h);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isExpandable, resolvedLargeTitle, resolvedSubtitle, bottomContent]);

  useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const measure = () => {
      if (el.offsetHeight > 0) setHeaderHeight(el.offsetHeight);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [bottomContent]);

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

  useLayoutEffect(() => {
    const el = bottomContentRef.current;
    if (!el || !bottomContent) {
      setBottomContentHeight(0);
      return;
    }
    const measure = () => setBottomContentHeight(el.offsetHeight);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [bottomContent]);

  // Match GlassMotion.headerBandFade() = tween(100ms, LinearEasing) for non-expandable bars.
  const smallScrolled = isContentScrolled ?? scrollY > 1;
  useEffect(() => {
    if (isExpandable || typeof window === "undefined") return;
    const target = smallScrolled ? 1 : 0;
    const startVal = smallBandRef.current;
    if (Math.abs(startVal - target) < 0.001) {
      smallBandRef.current = target;
      setSmallBandProgress(target);
      return;
    }
    let startTime: number | null = null;
    let rafId = 0;
    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const t = Math.min(1, (now - startTime) / 100);
      const next = startVal + (target - startVal) * t;
      smallBandRef.current = next;
      setSmallBandProgress(next);
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isExpandable, smallScrolled]);

  const barCenterHeight = isExpandable || color === "transparent"
    ? TopAppBarDefaults.CollapsedHeight
    : TopAppBarDefaults.SmallTopAppBarCenterHeight;
  const collapseFraction = !isExpandable
    ? 1
    : scrollBehavior?.state &&
        typeof scrollBehavior.state.heightOffsetLimit === "number" &&
        scrollBehavior.state.heightOffsetLimit < 0 &&
        typeof scrollBehavior.state.collapsedFraction === "number"
      ? Math.max(0, Math.min(1, scrollBehavior.state.collapsedFraction))
      : collapseRange > 0
        ? Math.max(0, Math.min(1, scrollY / collapseRange))
        : 1;
  const bandProgress = isExpandable ? collapseFraction : smallBandProgress;

  // Match TopAppBar.kt: collapsedFraction * 3f >= 1f triggers folmeSpring(1.0, 0.3 / 0.15)
  const smallTitleVisible = !isExpandable || collapseFraction * 3 >= 1;
  const springConfig = smallTitleVisible
    ? { damping: 1.0, response: 0.3 }
    : { damping: 1.0, response: 0.15 };

  const titleAlphaMult = titleAlpha ? Math.max(0, Math.min(1, titleAlpha())) : 1;
  const smallTitleAlpha = useFolmeSpring(smallTitleVisible ? 1 : 0, springConfig) * titleAlphaMult;
  const smallTitleY = useFolmeSpring(smallTitleVisible ? 0 : 20, springConfig);
  const largeTitleFade = Math.min(1, collapseFraction * 3);
  const largeTitleAlpha = (!isExpandable ? 0 : Math.max(0, 1 - largeTitleFade)) * titleAlphaMult;
  const largeTitleBlurPx = titleBlurRadius > 0 ? titleBlurRadius * largeTitleFade : 0;
  const smallTitleBlurPx =
    titleBlurRadius > 0 ? titleBlurRadius * 0.5 * Math.max(0, 1 - smallTitleAlpha) : 0;

  const useSurfaceBarBlur = color === "var(--miuix-surface)";
  const headerBottomPad = isExpandable
    ? Math.round(bottomPad * collapseFraction)
    : resolvedSubtitle ? 8 : color === "transparent"
      ? 4
      : 2;

  const bandTotalH = Math.max(1, headerHeight + bandOverhang);
  const fadeStartPct =
    bottomContent && bottomContentHeight > 0
      ? Math.min(95, (bottomContentHeight / bandTotalH) * 100)
      : 0;
  const fixedFadePx = bandOverhang + 36;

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
        {showBlurBand && color === "transparent" && bandProgress > 0.001 ? (
          <div
            aria-hidden="true"
            style={{ bottom: -bandOverhang }}
            className="pointer-events-none absolute inset-x-0 top-0 -z-10"
          >
            {/* Never put opacity < 1 on a parent of backdrop-filter (creates a Backdrop Root in Chromium/WebKit).
                Keep each progressive band in the same backdrop as the scrolling content. */}
            {progressiveBlur ? (
              <>
                <ProgressiveBlur
                  direction="top"
                  blurRadius={32 * bandProgress}
                  startFraction={fadeStartPct / 100}
                  curve={0.6}
                  className="size-full"
                />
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
              </>
            ) : (
              /* Upstream TopAppBarFixedFadeBrush: solid 90% surface down to bandOverhang + 36px, then quintic fade. */
              <div
                data-miuix-glass-scrim="true"
                style={{
                  opacity: bandProgress,
                  background: `linear-gradient(to bottom, color-mix(in srgb, var(--miuix-surface) 90%, transparent) 0%, color-mix(in srgb, var(--miuix-surface) 90%, transparent) max(0px, calc(100% - ${fixedFadePx}px)), color-mix(in srgb, var(--miuix-surface) 81%, transparent) max(0px, calc(100% - ${(fixedFadePx * 0.75).toFixed(1)}px)), color-mix(in srgb, var(--miuix-surface) 45%, transparent) max(0px, calc(100% - ${(fixedFadePx * 0.5).toFixed(1)}px)), color-mix(in srgb, var(--miuix-surface) 9%, transparent) max(0px, calc(100% - ${(fixedFadePx * 0.25).toFixed(1)}px)), transparent 100%)`,
                }}
                className="absolute inset-0"
              />
            )}
          </div>
        ) : null}

        <div
          style={{ paddingBottom: headerBottomPad }}
          className={cn(defaultWindowInsetsPadding && "pt-[8px]")}
        >
          <div
            style={{
              height: barCenterHeight,
              paddingInlineStart: navPadding,
              paddingInlineEnd: actPadding,
            }}
            className="relative flex items-center justify-between"
          >
            <div ref={leadingRef} className="z-10 flex shrink-0 items-center">{navigationIcon}</div>

            <div
              ref={titleRef}
              style={{
                height: barCenterHeight,
                opacity: smallTitleAlpha,
                transition: titleAlpha && !isExpandable ? "opacity 300ms cubic-bezier(.4,0,.2,1), filter 300ms cubic-bezier(.4,0,.2,1)" : undefined,
                ...(bounds
                  ? {
                      left: "auto",
                      insetInlineStart: bounds.start,
                      maxWidth: bounds.width,
                      textAlign: "start",
                      transform: `translateY(${smallTitleY}px)`,
                    }
                  : { transform: `translate3d(-50%, ${smallTitleY}px, 0)` }),
                filter: smallTitleBlurPx > 0.1 ? `blur(${smallTitleBlurPx}px)` : undefined,
                pointerEvents: smallTitleAlpha > 0.1 ? "auto" : "none",
              }}
              className="absolute left-1/2 top-0 flex w-max max-w-full flex-col items-center justify-center text-center"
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

            <div ref={trailingRef} className="z-10 flex shrink-0 items-center gap-1">{actions}</div>
          </div>

          {isExpandable && bottomContent ? (
            <div
              style={{
                height: Math.max(0, expansion * (1 - collapseFraction)),
                overflow: "hidden",
              }}
            >
              <div
                ref={largeTitleRef}
                style={{
                  paddingLeft: titlePadding,
                  paddingRight: titlePadding,
                  paddingBottom: resolvedSubtitle
                    ? TopAppBarDefaults.SubtitleBottomPadding
                    : TopAppBarDefaults.LargeTitleBottomPadding,
                  opacity: largeTitleAlpha,
                  filter: largeTitleBlurPx > 0.1 ? `blur(${largeTitleBlurPx}px)` : undefined,
                }}
              >
                <h1
                  style={{ color: largeTitleColor }}
                  className="text-[32px] font-normal leading-[42px]"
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
            </div>
          ) : null}

          {bottomContent ? (
            <div ref={bottomContentRef} className="px-3 pb-2">
              {bottomContent}
            </div>
          ) : null}
        </div>
      </header>

      {isExpandable && !bottomContent ? (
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
          className="relative z-10"
        >
          <h1
            style={{ color: largeTitleColor }}
            className="text-[32px] font-normal leading-[42px]"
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
