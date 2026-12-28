import { useWindowMatch } from "./useWindowMatch";
import React, { Suspense, useEffect, useState } from "react";
import {
  Link,
  Custom,
  Wallpaper,
  AppSettings,
  Book,
  ChevronBackward,
  DecorationMaintenance,
  Delete,
  Edit,
  HomeScreen,
  More,
  Back,
  Photos,
  Search,
  Tune,
} from "miuix-web/icons";
import { AboutPage } from "./pages/AboutPage";
import { ColorPage } from "./pages/ColorPage";
import { FPSMonitor } from "./components/FPSMonitor";
import { HorizontalPager } from "./components/HorizontalPager";
import { HomePage } from "./pages/HomePage";
import { LicensePage } from "./pages/LicensePage";
import { TextStylePage } from "./pages/TextStylePage";

const IconPage = React.lazy(() =>
  import("./pages/IconPage").then((m) => ({ default: m.IconPage })),
);
import {
  ArrowPreference,
  Badge,
  BasicComponent,
  Card,
  CardDefaults,
  CheckboxPreference,
  ColorPicker,
  FabPosition,
  FloatingActionButton,
  FloatingNavigationBar,
  FloatingToolbar,
  GlassDialog,
  GlassDropdownPreference,
  GlassIconDropdownMenu,
  type GlassDropdownItem,
  GlassFloatingActionButton,
  GlassFloatingToolbar,
  GlassIconButton,
  type GlassMaterialVariant,
  GlassNavigationBar,
  GlassNavigationRail,
  GlassNavigationRailDefaults,
  NavigationRail,
  GlassTextField,
  GlassTopAppBar,
  IconButton,
  useGlassSearchBarAlpha,
  useGlassSearchBarTransition,
  MiuixTheme,
  monetColorScheme,
  type MiuixColors,
  NavDisplay,
  NavigationBar,
  type NavigationBarDisplayMode,
  NavTransitions,
  OverlayDropdownMenu,
  OverlayDropdownPreference,
  OverlayIconCascadingDropdownMenu,
  OverlayIconDropdownMenu,
  OverlaySpinnerPreference,
  RadioButtonPreference,
  RangeSliderPreference,
  Scaffold,
  Slider,
  SliderPreference,
  SmallTitle,
  SquircleProvider,
  SquircleSurface,
  SwitchPreference,
  SymbolIcon,
  SymbolWeights,
  Text,
  ThemeColorSpec,
  ThemePaletteStyle,
  ToolbarPosition,
  TopAppBar,
  useMiuixTheme,
  useNavController,
} from "miuix-web";

const NAV_MODES: NavigationBarDisplayMode[] = [
  "IconAndText",
  "IconOnly",
  "IconWithSelectedLabel",
];


const STYLE_OPTIONS = ["Original", "Glass"];
const FLOATING_NAV_POSITIONS: Array<"center" | "start" | "end"> = ["center", "start", "end"];
const TOOLBAR_POSITIONS: ToolbarPosition[] = [
  ToolbarPosition.TopStart,
  ToolbarPosition.CenterStart,
  ToolbarPosition.BottomStart,
  ToolbarPosition.TopEnd,
  ToolbarPosition.CenterEnd,
  ToolbarPosition.BottomEnd,
  ToolbarPosition.TopCenter,
  ToolbarPosition.BottomCenter,
];
const TOOLBAR_POSITION_LABELS = [
  "TopStart",
  "CenterStart",
  "BottomStart",
  "TopEnd",
  "CenterEnd",
  "BottomEnd",
  "TopCenter",
  "BottomCenter",
];
const FAB_POSITIONS: FabPosition[] = [
  FabPosition.Start,
  FabPosition.Center,
  FabPosition.End,
  FabPosition.EndOverlay,
];
const FAB_POSITION_LABELS = ["Start", "Center", "End", "EndOverlay"];

const KEY_COLORS = [
  { name: "Default", color: undefined },
  { name: "Blue", color: "#3482FF" },
  { name: "Green", color: "#36D167" },
  { name: "Purple", color: "#7C4DFF" },
  { name: "Yellow", color: "#FFB21D" },
  { name: "Orange", color: "#FF5722" },
  { name: "Pink", color: "#E91E63" },
  { name: "Teal", color: "#00BCD4" },
];
const PALETTE_STYLE_OPTIONS = Object.values(ThemePaletteStyle);
const COLOR_SPEC_OPTIONS = Object.values(ThemeColorSpec);
const NAV_TRANSITION_STYLES = ["Miuix", "AOSP", "Expansion"];
const PAGER_GESTURE_MODES = ["Default", "Cross-Axis"];

function ThemeModeIllustration({
  dark,
  wide,
  monetColors,
}: {
  dark: boolean;
  wide: boolean;
  monetColors?: MiuixColors;
}) {
  const defaultPanelColor = dark ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.2)";
  const defaultLineColor = dark ? "rgba(255,255,255,0.35)" : "rgba(40,90,188,0.6)";
  const accentPanelColor = monetColors?.secondaryContainerVariant ?? defaultPanelColor;
  const accentLineColor = monetColors?.onSecondaryContainerVariant ?? defaultLineColor;
  const panelColor = monetColors?.surfaceContainer ?? defaultPanelColor;
  const lineColor = monetColors?.onSurfaceContainer ?? defaultLineColor;

  const gradientId = React.useId();
  const aspectRatio = wide ? 2 : 1;
  const viewBoxWidth = 680 * aspectRatio;
  const illustrationWidth = viewBoxWidth * (wide ? 0.7 : 1);
  const start = (viewBoxWidth - illustrationWidth) / 2;
  const unitX = illustrationWidth / 680;
  const lineX = start + 112 * unitX;

  return (
    <SquircleSurface cornerRadius={20} color="transparent" className="w-full">
      <svg
        viewBox={`0 0 ${viewBoxWidth} 680`}
        style={{ aspectRatio }}
        className="block w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#406EFF" />
            <stop offset="100%" stopColor="#55B9FA" />
          </linearGradient>
        </defs>
        <rect
          width={viewBoxWidth}
          height="680"
          fill={monetColors?.background ?? `url(#${gradientId})`}
        />
        {[148, 356].map((top, i) => (
          <g key={top}>
            <rect
              x={start + 48 * unitX}
              y={top}
              width={584 * unitX}
              height="176"
              rx="44"
              fill={i === 0 ? accentPanelColor : panelColor}
            />
            <rect
              x={lineX}
              y={top + 52}
              width={460 * unitX}
              height="24"
              rx="12"
              fill={i === 0 ? accentLineColor : lineColor}
            />
            <rect
              x={lineX}
              y={top + 100}
              width={312 * unitX}
              height="24"
              rx="12"
              fill={i === 0 ? accentLineColor : lineColor}
            />
          </g>
        ))}
      </svg>
    </SquircleSurface>
  );
}

function ThemeModePreviewCard({
  title,
  dark,
  wide,
  isSelected,
  monetColors,
  onClick,
}: {
  title: string;
  dark: boolean;
  wide: boolean;
  isSelected: boolean;
  monetColors?: MiuixColors;
  onClick: () => void;
}) {
  return (
    <Card
      cornerRadius={26}
      insideMargin="6px 0"
      colors={CardDefaults.defaultColors({ color: "transparent" })}
      pressFeedbackType="none"
      onClick={onClick}
      role="radio"
      aria-checked={isSelected}
      className="flex-1 cursor-pointer"
    >
      <SquircleSurface
        cornerRadius={26}
        borderWidth={3}
        borderColor={isSelected ? "var(--miuix-primary)" : "transparent"}
        color="transparent"
        style={{ padding: 6 }}
        className="w-full"
      >
        <ThemeModeIllustration dark={dark} wide={wide} monetColors={monetColors} />
      </SquircleSurface>
      <Text
        text={title}
        variant="body2"
        fontWeight={500}
        lineHeight="normal"
        color={isSelected ? "var(--miuix-primary)" : "var(--miuix-on-surface-secondary)"}
        className="mt-2 block w-full text-center"
      />
    </Card>
  );
}

function DemoContent({
  keyColor,
  onKeyColorChange,
  paletteStyleIdx,
  onPaletteStyleIdxChange,
  colorSpecIdx,
  onColorSpecIdxChange,
}: {
  keyColor: string | undefined;
  onKeyColorChange: (c: string | undefined) => void;
  paletteStyleIdx: number;
  onPaletteStyleIdxChange: (idx: number) => void;
  colorSpecIdx: number;
  onColorSpecIdxChange: (idx: number) => void;
}) {
  const { mode, setMode, resolvedDark: isDarkTheme, isDynamicColor: monetEnabled, paletteStyle, colorSpec } = useMiuixTheme();
  const followSystem = mode === "system" || mode === "MonetSystem";
  const previews = React.useMemo(() => monetEnabled
    ? [false, true].map(dark => monetColorScheme({ keyColor, paletteStyle, colorSpec, dark }))
    : undefined, [monetEnabled, keyColor, paletteStyle, colorSpec]);
  const [selectedTab, setSelectedTab] = useState("home");
  const nav = useNavController<"root" | "themeSettings" | "about" | "licenses">("root");
  const subPage = nav.current === "root" ? "none" : nav.current;
  const setSubPage = (next: "none" | "themeSettings" | "about" | "licenses") => {
    if (next === "none") nav.popToRoot();
    else nav.push(next);
  };

  // SettingsPage state (1:1 with miuix-wasmJs defaults)
  const [showFpsMonitor, setShowFpsMonitor] = useState(false);
  const [showTopAppBar, setShowTopAppBar] = useState(true);
  const [topAppBarStyle, setTopAppBarStyle] = useState(1);
  const [showNavigationBar, setShowNavigationBar] = useState(true);
  const [showNavBadge, setShowNavBadge] = useState(false);
  const [navBarModeIdx, setNavBarModeIdx] = useState(0);
  const [useFloatingNav, setUseFloatingNav] = useState(true);
  const [floatingNavStyle, setFloatingNavStyle] = useState(1);
  const [floatingNavPos, setFloatingNavPos] = useState(0);
  const [showFloatingToolbar, setShowFloatingToolbar] = useState(false);
  const [toolbarPosIdx, setToolbarPosIdx] = useState(1);
  const [toolbarOrientationIdx, setToolbarOrientationIdx] = useState(1);
  const [toolbarStyleIdx, setToolbarStyleIdx] = useState(1);
  const [showFab, setShowFab] = useState(false);
  const [fabPosIdx, setFabPosIdx] = useState(2);
  const [fabStyleIdx, setFabStyleIdx] = useState(1);

  // Home demo states
  const [clicks, setClicks] = useState(0);
  const [sw, setSw] = useState(true);
  const [chk, setChk] = useState(true);
  const [radio, setRadio] = useState(0);
  const [slider, setSlider] = useState(40);
  const [range, setRange] = useState<[number, number]>([20, 75]);
  const [dropdownIdx, setDropdownIdx] = useState(0);
  const [spinnerIdx, setSpinnerIdx] = useState(0);

  // ThemeSettingsPage state (1:1 with ThemeSettingsPage.kt)
  const [seedIdx, setSeedIdx] = useState(0);
  const [enableSquircle, setEnableSquircle] = useState(true);
  const [enableBlur, setEnableBlur] = useState(true);
  const [enableScrollEndHaptic, setEnableScrollEndHaptic] = useState(true);
  const [enablePageUserScroll, setEnablePageUserScroll] = useState(true);
  const [pagerGestureIdx, setPagerGestureIdx] = useState(1);
  const [densityScale, setDensityScale] = useState(100);
  const [scaleDraft, setScaleDraft] = useState(100);
  const latestScale = React.useRef(100);
  const commitScale = (value: number) => {
    const next = Math.max(80, Math.min(110, Math.round(value)));
    latestScale.current = next;
    setScaleDraft(next);
    setDensityScale(next);
  };
  const [showScaleDialog, setShowScaleDialog] = useState(false);
  const [scaleInput, setScaleInput] = useState("100");
  const [iconSearchOpen, setIconSearchOpen] = useState(false);
  const [paneEl, setPaneEl] = useState<HTMLDivElement | null>(null);
  const [homeOptionsOpen, setHomeOptionsOpen] = useState(false);
  const [homeMoreOpen, setHomeMoreOpen] = useState(false);
  const [sortIdx, setSortIdx] = useState(0);
  const [viewModeIdx, setViewModeIdx] = useState(0);
  const [filterIdx, setFilterIdx] = useState(0);
  const [collapseOnSelection, setCollapseOnSelection] = useState(true);
  const [moreSingleIdx, setMoreSingleIdx] = useState(0);
  const [moreMultiSet, setMoreMultiSet] = useState<string[]>([
    "Multi selection 2",
    "Multi selection 3",
  ]);
  const wide = useWindowMatch("(min-width: 840px), (min-width: 600px) and (aspect-ratio > 5/6)");
  const expandRail = useWindowMatch("(min-width: 1200px)");
  const [railStyle, setRailStyle] = useState(1);
  const sidebarRef = React.useRef<((route: "main" | "preferences" | "glass") => void) | null>(null);
  const [expanded, setExpanded] = useState(expandRail);
  useEffect(() => setExpanded(expandRail), [expandRail]);
  const glassRail = showNavigationBar && wide && railStyle === 1;
  const [homeSubRoute, setHomeSubRoute] = useState<{
    route: string;
    title: string;
    onBack: () => void;
    actions?: React.ReactNode;
    bottomContent?: React.ReactNode;
    progressiveBlur?: boolean;
    topBarGlassProps?: {
      material?: GlassMaterialVariant;
      stroke?: string | null;
      alpha: number;
    } | null;
    bottomBar?: React.ReactNode;
    searchExpanded?: boolean;
  } | null>(null);
  const [navTransitionIdx, setNavTransitionIdx] = useState(0);
  const [enableCornerClip, setEnableCornerClip] = useState(true);
  const [enableDim, setEnableDim] = useState(true);
  const [blockInputTransition, setBlockInputTransition] = useState(false);
  const [enableSwipeBack, setEnableSwipeBack] = useState(false);

  const items = [
    {
      id: "home",
      label: "Home",
      icon: (
        <SymbolIcon
          symbol={HomeScreen}
          size={26}
          weight={selectedTab === "home" ? SymbolWeights.Medium : SymbolWeights.Regular}
        />
      ),
    },
    {
      id: "icon",
      label: "Icon",
      badge: showNavBadge ? <Badge>8</Badge> : undefined,
      icon: (
        <SymbolIcon
          symbol={Photos}
          size={26}
          weight={selectedTab === "icon" ? SymbolWeights.Medium : SymbolWeights.Regular}
        />
      ),
    },
    {
      id: "color",
      label: "Color",
      icon: (
        <SymbolIcon
          symbol={DecorationMaintenance}
          size={26}
          weight={selectedTab === "color" ? SymbolWeights.Medium : SymbolWeights.Regular}
        />
      ),
    },
    {
      id: "textStyle",
      label: "TextStyle",
      badge: showNavBadge ? <Badge /> : undefined,
      icon: (
        <SymbolIcon
          symbol={Book}
          size={26}
          weight={selectedTab === "textStyle" ? SymbolWeights.Medium : SymbolWeights.Regular}
        />
      ),
    },
    {
      id: "settings",
      label: "Settings",
      icon: (
        <SymbolIcon
          symbol={AppSettings}
          size={26}
          weight={selectedTab === "settings" ? SymbolWeights.Medium : SymbolWeights.Regular}
        />
      ),
    },
  ];

  const activeHomeSub = subPage === "none" && selectedTab === "home" ? homeSubRoute : null;
  const searchTransition = useGlassSearchBarTransition(Boolean(activeHomeSub?.searchExpanded));
  const homeSearchAlpha = useGlassSearchBarAlpha(Boolean(activeHomeSub?.searchExpanded));
  const iconSearchActive = iconSearchOpen && topAppBarStyle === 1 && selectedTab === "icon";
  const iconSearchTransition = useGlassSearchBarTransition(iconSearchActive);
  const iconSearchAlpha = useGlassSearchBarAlpha(iconSearchActive);

  useEffect(() => {
    if (selectedTab !== "icon") setIconSearchOpen(false);
  }, [selectedTab]);

  const currentTitle =
    subPage === "themeSettings"
      ? "Theme Settings"
      : subPage === "about"
        ? "About"
        : activeHomeSub
          ? activeHomeSub.title
          : items.find((i) => i.id === selectedTab)?.label ?? "Home";

  const currentSubtitle =
    subPage === "none" && selectedTab === "settings" ? "v1.1.0 (1590)" : undefined;

  const handleBack = () => {
    if (nav.canPop) nav.pop();
    else activeHomeSub?.onBack();
  };

  const backIcon =
    subPage !== "none" || activeHomeSub !== null ? (
      topAppBarStyle === 1 ? (
        <GlassIconButton onClick={handleBack} aria-label="Back">
          <SymbolIcon symbol={ChevronBackward} size={28} />
        </GlassIconButton>
      ) : (
        <IconButton onClick={handleBack} aria-label="Back">
          <SymbolIcon symbol={Back} size={24} />
        </IconButton>
      )
    ) : undefined;

  const navTransition =
    navTransitionIdx === 1
      ? NavTransitions.AOSP
      : navTransitionIdx === 2
        ? NavTransitions.Expansion
        : NavTransitions.MiuixDefault;

  const activeTabIndex = Math.max(
    0,
    items.findIndex((i) => i.id === selectedTab),
  );

  const cascadingOptionsItems = [
    {
      label: "Sort by capture date",
      selected: sortIdx === 0,
      onClick: () => setSortIdx(0),
    },
    {
      label: "Sort by date added",
      selected: sortIdx === 1,
      onClick: () => setSortIdx(1),
    },
    {
      label: "Collapse On Selection",
      selected: collapseOnSelection,
      onClick: () => setCollapseOnSelection((v) => !v),
    },
    {
      label: "View mode",
      children: [
        {
          label: "Group by date",
          selected: viewModeIdx === 0,
          onClick: () => setViewModeIdx(0),
        },
        {
          label: "Compact",
          selected: viewModeIdx === 1,
          onClick: () => setViewModeIdx(1),
        },
      ],
    },
    {
      label: "Filter",
      children: [
        {
          label: "All items",
          selected: filterIdx === 0,
          onClick: () => setFilterIdx(0),
        },
        {
          label: "Camera album",
          selected: filterIdx === 1,
          onClick: () => setFilterIdx(1),
        },
      ],
    },
  ];

  const moreDropdownItems = [
    {
      label: "Selection 1",
      selected: moreSingleIdx === 0,
      onClick: () => setMoreSingleIdx(0),
    },
    {
      label: "Selection 2",
      selected: moreSingleIdx === 1,
      onClick: () => setMoreSingleIdx(1),
    },
    ...["Multi selection 1", "Multi selection 2", "Multi selection 3"].map((opt) => ({
      label: opt,
      selected: moreMultiSet.includes(opt),
      onClick: () =>
        setMoreMultiSet((prev) =>
          prev.includes(opt) ? prev.filter((x) => x !== opt) : [...prev, opt],
        ),
    })),
  ];

  const glassOptionsItems: GlassDropdownItem[] = [
    ...cascadingOptionsItems.slice(0, 2),
    { label: "", divider: true },
    ...cascadingOptionsItems.slice(2),
  ];

  const glassMoreItems: GlassDropdownItem[] = [
    ...moreDropdownItems.slice(0, 2),
    { label: "", divider: true },
    ...moreDropdownItems.slice(2),
  ];

  const homeActions =
    subPage === "none" && selectedTab === "home" && activeHomeSub === null ? (
      <div className="flex items-center gap-2">
        {topAppBarStyle === 1 ? (
          <>
            <GlassIconDropdownMenu
              icon={<SymbolIcon symbol={Tune} size={28} />}
              collapseOnSelection={collapseOnSelection}
              align="end"
              ariaLabel="Options"
              items={glassOptionsItems}
            />
            <GlassIconDropdownMenu
              icon={<SymbolIcon symbol={More} size={28} />}
              collapseOnSelection={false}
              align="end"
              ariaLabel="More"
              items={glassMoreItems}
            />
          </>
        ) : (
          <>
            <OverlayIconCascadingDropdownMenu
              icon={<SymbolIcon symbol={Tune} size={24} />}
              collapseOnSelection={collapseOnSelection}
              items={cascadingOptionsItems}
            />
            <OverlayIconDropdownMenu
              icon={<SymbolIcon symbol={More} size={24} />}
              collapseOnSelection={false}
              items={moreDropdownItems}
            />
          </>
        )}
      </div>
    ) : undefined;

  const iconActions =
    subPage === "none" && selectedTab === "icon" && topAppBarStyle === 1 ? (
      <GlassIconButton
        onClick={() => setIconSearchOpen(true)}
        aria-label="Search icons"
      >
        <SymbolIcon symbol={Search} size={28} />
      </GlassIconButton>
    ) : undefined;

  const iconTopBarBottomContent =
    topAppBarStyle === 0 ? (
      <div
        style={{
          padding: "0 12px 6px",
          opacity: iconSearchOpen ? 0 : 1,
        }}
      >
        <button
          type="button"
          onClick={() => setIconSearchOpen(true)}
          style={{ minHeight: 45 }}
          className="flex w-full cursor-pointer items-center rounded-full bg-[var(--miuix-surface-container-high)] text-left"
        >
          <span className="flex shrink-0 items-center pl-4 pr-2">
            <SymbolIcon
              symbol={Search}
              size={20}
              color="var(--miuix-on-surface-container-high)"
            />
          </span>
          <span className="text-[17px] font-medium text-[var(--miuix-on-surface-container-high)]">
            Search icons
          </span>
        </button>
      </div>
    ) : undefined;

  const topBarActions = homeActions ?? activeHomeSub?.actions ?? iconActions;

  const topBar = () => showTopAppBar
    ? topAppBarStyle === 1
      ? (
        <GlassTopAppBar
          title={currentTitle}
          progressiveBlur={enableBlur}
          expandable={!wide}
          centerObstructionStart={glassRail && !expanded ? railStart : undefined}
          subTitle={currentSubtitle}
          navigationIcon={backIcon}
          actions={topBarActions}
        />
      )
      : (
        <TopAppBar
          title={currentTitle}
          expandable={!wide}
          centerObstructionStart={glassRail && !expanded ? railStart : undefined}
          subtitle={currentSubtitle}
          navigationIcon={backIcon}
          actions={topBarActions}
        />
      )
    : undefined;

  const bottomBar =
    subPage === "none" && activeHomeSub?.bottomBar
      ? activeHomeSub.bottomBar
      : subPage === "none" && activeHomeSub === null && showNavigationBar && !wide
      ? useFloatingNav
        ? floatingNavStyle === 1
          ? (
            <GlassNavigationBar
              items={items}
              selectedId={selectedTab}
              onSelect={setSelectedTab}
              mode={NAV_MODES[navBarModeIdx]}
            />
          )
          : (
            <FloatingNavigationBar
              items={items}
              selectedId={selectedTab}
              onSelect={setSelectedTab}
              mode={NAV_MODES[navBarModeIdx]}
              position={FLOATING_NAV_POSITIONS[floatingNavPos]}
            />
          )
        : (
          <NavigationBar
            items={items}
            selectedId={selectedTab}
            onSelect={setSelectedTab}
            mode={NAV_MODES[navBarModeIdx]}
          />
        )
      : undefined;

  const toolbarOrientation = toolbarOrientationIdx === 1 ? "vertical" : "horizontal";
  const toolbarIconClass =
    toolbarStyleIdx === 1
      ? "text-[var(--miuix-on-surface)]"
      : "text-[var(--miuix-on-primary)]";
  const toolbarContent = (
    <>
      <IconButton aria-label="Edit" className={toolbarIconClass}>
        <SymbolIcon symbol={Edit} size={24} />
      </IconButton>
      <IconButton aria-label="Delete" className={toolbarIconClass}>
        <SymbolIcon symbol={Delete} size={24} />
      </IconButton>
      <IconButton aria-label="More" className={toolbarIconClass}>
        <SymbolIcon symbol={More} size={24} />
      </IconButton>
    </>
  );

  const floatingToolbar = showFloatingToolbar
    ? toolbarStyleIdx === 1
      ? (
        <GlassFloatingToolbar
          cornerRadius={20}
          orientation={toolbarOrientation}
        >
          {toolbarContent}
        </GlassFloatingToolbar>
      )
      : (
        <FloatingToolbar
          color="var(--miuix-primary)"
          cornerRadius={20}
          orientation={toolbarOrientation}
        >
          {toolbarContent}
        </FloatingToolbar>
      )
    : undefined;

  const openProject = () => window.open("https://github.com/compose-miuix-ui/miuix", "_blank", "noopener,noreferrer");
  const floatingActionButton = showFab
    ? fabStyleIdx === 1
      ? (
        <GlassFloatingActionButton aria-label="GitHub" onClick={openProject}>
          <SymbolIcon symbol={Link} size={24} />
        </GlassFloatingActionButton>
      )
      : (
        <FloatingActionButton aria-label="GitHub" onClick={openProject}>
          <SymbolIcon symbol={Link} size={24} />
        </FloatingActionButton>
      )
    : undefined;

  const renderPageTopBar = (
    title: string,
    subtitle?: string,
    actions?: React.ReactNode,
    navigationIcon?: React.ReactNode,
    bottomContent?: React.ReactNode,
    progressiveBlur?: boolean,
    glassProps?: {
      material?: GlassMaterialVariant;
      stroke?: string | null;
      alpha: number;
    } | null,
    barStyle?: React.CSSProperties,
  ) =>
    showTopAppBar
      ? topAppBarStyle === 1
        ? (
          <GlassTopAppBar
            title={title}
            expandable={!wide}
            titleAlpha={glassRail && !navigationIcon ? () => Number(expanded) : undefined}
            centerObstructionStart={glassRail && !expanded && navigationIcon ? railStart : undefined}
            subTitle={subtitle}
            navigationIcon={navigationIcon}
            actions={actions}
            bottomContent={bottomContent}
            progressiveBlur={progressiveBlur ?? enableBlur}
            material={glassProps?.material}
            stroke={glassProps?.stroke}
            alpha={glassProps?.alpha}
            style={barStyle}
          />
        )
        : (
          <TopAppBar
            title={title}
            expandable={!wide}
            titleAlpha={glassRail && !navigationIcon ? () => Number(expanded) : undefined}
            centerObstructionStart={glassRail && !expanded && navigationIcon ? railStart : undefined}
            subtitle={subtitle}
            navigationIcon={navigationIcon}
            actions={actions}
            bottomContent={bottomContent}
            style={barStyle}
          />
        )
      : undefined;

  const isTopLevelPager = subPage === "none";
  const showOverlayControls = activeHomeSub === null;

  const toolbarPos = TOOLBAR_POSITIONS[toolbarPosIdx];
  const fabPos = FAB_POSITIONS[fabPosIdx];

  const settingsPageContent = (
    <div className="pt-3">
      <Card className="mx-3 mb-3">
        <SwitchPreference
          title="Show FPS Monitor"
          checked={showFpsMonitor}
          onCheckedChange={setShowFpsMonitor}
        />
        <ArrowPreference
          title="Theme Settings"
          onClick={() => setSubPage("themeSettings")}
        />
      </Card>

      <SmallTitle text="Layout" />
      <Card className="mx-3 mb-3">
        <SwitchPreference
          title="Show TopAppBar"
          checked={showTopAppBar}
          onCheckedChange={setShowTopAppBar}
        />
        {showTopAppBar ? (
          <GlassDropdownPreference
            title="TopAppBar Style"
            items={STYLE_OPTIONS}
            selectedIndex={topAppBarStyle}
            onSelectedIndexChange={setTopAppBarStyle}
          />
        ) : null}

        <SwitchPreference
          title={wide ? "Show NavigationRail" : "Show NavigationBar"}
          checked={showNavigationBar}
          onCheckedChange={setShowNavigationBar}
        />

        {showNavigationBar ? (
          <>
            {wide && <GlassDropdownPreference title="Sidebar Style" items={STYLE_OPTIONS} selectedIndex={railStyle} onSelectedIndexChange={setRailStyle} />}
            <SwitchPreference
              title="Show Navigation Badge"
              checked={showNavBadge}
              onCheckedChange={setShowNavBadge}
            />
            {!wide && !useFloatingNav ? (
              <GlassDropdownPreference
                title="NavigationBar Mode"
                items={NAV_MODES}
                selectedIndex={navBarModeIdx}
                onSelectedIndexChange={setNavBarModeIdx}
              />
            ) : null}
            {!wide && <SwitchPreference
              title="Use FloatingNavigationBar"
              checked={useFloatingNav}
              onCheckedChange={setUseFloatingNav}
            />}
            {!wide && useFloatingNav ? (
              <>
                <GlassDropdownPreference
                  title="FloatingNavigationBar Style"
                  items={STYLE_OPTIONS}
                  selectedIndex={floatingNavStyle}
                  onSelectedIndexChange={setFloatingNavStyle}
                />
                {floatingNavStyle === 0 ? (
                  <GlassDropdownPreference
                    title="FloatingNavigationBar Position"
                    items={["Center", "Start", "End"]}
                    selectedIndex={floatingNavPos}
                    onSelectedIndexChange={setFloatingNavPos}
                  />
                ) : null}
              </>
            ) : null}
          </>
        ) : null}

        <SwitchPreference
          title="Show FloatingToolbar"
          checked={showFloatingToolbar}
          onCheckedChange={setShowFloatingToolbar}
        />
        {showFloatingToolbar ? (
          <>
            <GlassDropdownPreference
              title="FloatingToolbar Position"
              items={TOOLBAR_POSITION_LABELS}
              selectedIndex={toolbarPosIdx}
              onSelectedIndexChange={setToolbarPosIdx}
            />
            <GlassDropdownPreference
              title="FloatingToolbar Orientation"
              items={["Horizontal", "Vertical"]}
              selectedIndex={toolbarOrientationIdx}
              onSelectedIndexChange={setToolbarOrientationIdx}
            />
            <GlassDropdownPreference
              title="FloatingToolbar Style"
              items={STYLE_OPTIONS}
              selectedIndex={toolbarStyleIdx}
              onSelectedIndexChange={setToolbarStyleIdx}
            />
          </>
        ) : null}

        <SwitchPreference
          title="Show FloatingActionButton"
          checked={showFab}
          onCheckedChange={setShowFab}
        />
        {showFab ? (
          <>
            <GlassDropdownPreference
              title="FloatingActionButton Position"
              items={FAB_POSITION_LABELS}
              selectedIndex={fabPosIdx}
              onSelectedIndexChange={setFabPosIdx}
            />
            <GlassDropdownPreference
              title="FloatingActionButton Style"
              items={STYLE_OPTIONS}
              selectedIndex={fabStyleIdx}
              onSelectedIndexChange={setFabStyleIdx}
            />
          </>
        ) : null}
      </Card>

      <SmallTitle text="Other" />
      <Card className="mx-3 mb-3">
        <ArrowPreference
          title="About"
          summary="About this example App"
          onClick={() => setSubPage("about")}
        />
      </Card>
    </div>
  );

  const railTopInset = glassRail && !expanded && !showTopAppBar
    ? GlassNavigationRailDefaults.MinTopInset + GlassNavigationRailDefaults.CollapsedTop + GlassNavigationRailDefaults.CollapsedHeight + 4
    : 0;
  const searchTopInset = glassRail
    ? !expanded
      ? GlassNavigationRailDefaults.MinTopInset + GlassNavigationRailDefaults.CollapsedTop + GlassNavigationRailDefaults.CollapsedHeight + 4
      : GlassNavigationRailDefaults.MinTopInset
    : 8;
  const pageInsets = {
    marginInlineStart: wide && showNavigationBar && !glassRail ? (expanded ? 240 : 80) : glassRail && expanded ? GlassNavigationRailDefaults.Margin + GlassNavigationRailDefaults.ExpandedWidth : 0,
    paddingTop: railTopInset,
  };
  const sidebarOptions = {
    items,
    selectedId: nav.canPop ? "" : activeHomeSub?.route ?? selectedTab,
    onSelect: (id: string) => {
      if (nav.canPop) nav.popToRoot();
      const secondary = id === "preferences" || id === "glass";
      sidebarRef.current?.(secondary ? id : "main");
      setSelectedTab(secondary ? "home" : id);
    },
  };

  const plainRail = wide && showNavigationBar && !glassRail;
  const railRef = React.useRef<HTMLDivElement>(null);
  const previousInset = React.useRef(pageInsets.marginInlineStart);
  React.useLayoutEffect(() => {
    const delta = pageInsets.marginInlineStart - previousInset.current;
    previousInset.current = pageInsets.marginInlineStart;
    if (!glassRail || !delta || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Lay out the new pane once. Animate its previous bounds without resizing every card each frame.
    const pane = document.querySelector<HTMLElement>(".demo-rail-pane");
    if (!pane?.offsetWidth) return;
    const animation = pane.animate([
      { transformOrigin: "right center", transform: `scaleX(${1 + delta / pane.offsetWidth})` },
      { transformOrigin: "right center", transform: "scaleX(1)" },
    ], { duration: 300, easing: "cubic-bezier(.4,0,.2,1)" });
    return () => animation.cancel();
  }, [glassRail, pageInsets.marginInlineStart]);
  const [railStart, setRailStart] = useState<number>();
  React.useLayoutEffect(() => {
    const bar = railRef.current?.querySelector("aside");
    if (!bar || !glassRail || expanded || (!nav.canPop && !activeHomeSub)) {
      setRailStart(undefined);
      return;
    }
    const measure = () => setRailStart(bar.getBoundingClientRect().left * 100 / densityScale);
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [glassRail, expanded, densityScale, nav.canPop, activeHomeSub?.route]);
  React.useLayoutEffect(() => {
    const body = document.body;
    const previous = body.style.zoom;
    body.style.zoom = String(densityScale / 100);
    body.classList.toggle("miuix-no-blur", !enableBlur);
    return () => {
      body.style.zoom = previous;
      body.classList.remove("miuix-no-blur");
    };
  }, [densityScale, enableBlur]);

  const navigationOptions = {
    transition: navTransition,
    enableCornerClip,
    dimAmount: enableDim ? (navTransition === "AOSP" ? (isDarkTheme ? 0.8 : 0.2) : 0.5) : 0,
    blockInputDuringTransition: blockInputTransition,
    enableSwipeBack,
  };

  return (
    <SquircleProvider enabled={enableSquircle}>
      <div ref={railRef} className={plainRail ? "fixed inset-y-0 start-0 z-40" : glassRail ? "pointer-events-none fixed inset-0 z-40" : "contents"}>
        {plainRail && (
          <NavigationRail {...sidebarOptions} expanded={expanded} onExpandedChange={setExpanded} className="h-full overflow-y-auto" />
        )}
        {glassRail && (
          <GlassNavigationRail
            {...sidebarOptions}
            expanded={expanded}
            onExpandedChange={setExpanded}
            secondaryItems={[
              { id: "preferences", label: "Preferences", icon: <SymbolIcon symbol={Custom} size={28} /> },
              { id: "glass", label: "Glass", icon: <SymbolIcon symbol={Wallpaper} size={28} /> },
            ]}
          />
        )}
      </div>
      {showFpsMonitor ? <FPSMonitor /> : null}
      <NavDisplay
        controller={nav}
        {...navigationOptions}
        fullScreen
        entryProvider={(route) => {
          if (route === "about") {
            return (
              <AboutPage
                onBack={() => nav.pop()}
                onOpenLicenses={() => nav.push("licenses")}
                centerObstructionStart={glassRail && !expanded ? railStart : undefined}
                railInset={pageInsets.marginInlineStart}
                enableScrollEndHaptic={enableScrollEndHaptic}
                glass={topAppBarStyle === 1}
                enableBlur={enableBlur}
              />
            );
          }
          if (route === "licenses") {
            return (
              <LicensePage
                onBack={() => nav.pop()}
                useGlassTopBar={topAppBarStyle === 1}
                enableBlur={enableBlur}
                expandable={!wide}
                centerObstructionStart={glassRail && !expanded ? railStart : undefined}
              />
            );
          }
          if (route === "themeSettings") {
            return (
              <Scaffold
                className="demo-rail-pane"
                scrollMode="container"
                enableMouseDrag
                topBar={topBar()}
                style={pageInsets}
                enableScrollEndHaptic={enableScrollEndHaptic}
              >
                <div className="w-full pb-3">
              <div
                role="radiogroup"
                aria-label="Theme Mode"
                className="flex gap-1 px-3 py-3"
              >
                <ThemeModePreviewCard
                  title="Light Mode"
                  dark={false}
                  isSelected={!isDarkTheme}
                  wide={wide}
                  monetColors={previews?.[0]}
                  onClick={() => setMode(monetEnabled ? "MonetLight" : "light")}
                />
                <ThemeModePreviewCard
                  title="Dark Mode"
                  dark={true}
                  isSelected={isDarkTheme}
                  wide={wide}
                  monetColors={previews?.[1]}
                  onClick={() => setMode(monetEnabled ? "MonetDark" : "dark")}
                />
              </div>

              <Card className="mx-3 mb-3">
                <SwitchPreference
                  title="Follow System"
                  checked={followSystem}
                  onCheckedChange={(follow) => {
                    setMode(monetEnabled
                      ? follow ? "MonetSystem" : isDarkTheme ? "MonetDark" : "MonetLight"
                      : follow ? "system" : isDarkTheme ? "dark" : "light");
                  }}
                />
              </Card>

              <SmallTitle text="Dynamic Color" />
              <Card className="mx-3 mb-3">
                <SwitchPreference
                  title="Monet Dynamic Color"
                  checked={monetEnabled}
                  onCheckedChange={(checked) => {
                    setMode(checked
                      ? followSystem ? "MonetSystem" : isDarkTheme ? "MonetDark" : "MonetLight"
                      : followSystem ? "system" : isDarkTheme ? "dark" : "light");
                  }}
                />
                {monetEnabled ? (
                  <>
                    <GlassDropdownPreference
                      title="Key Color"
                      items={KEY_COLORS.map((c) => c.name)}
                      selectedIndex={seedIdx}
                      onSelectedIndexChange={(idx) => {
                        setSeedIdx(idx);
                        onKeyColorChange(KEY_COLORS[idx]?.color);
                      }}
                    />
                    {seedIdx > 0 ? (
                      <>
                        <GlassDropdownPreference
                          title="Palette Style"
                          items={PALETTE_STYLE_OPTIONS}
                          selectedIndex={paletteStyleIdx}
                          onSelectedIndexChange={onPaletteStyleIdxChange}
                        />
                        <GlassDropdownPreference
                          title="Color Spec"
                          items={
                            paletteStyle === "Cmf"
                              ? ["Spec2026"]
                              : paletteStyleIdx <= 3
                                ? COLOR_SPEC_OPTIONS
                                : ["Spec2021"]
                          }
                          enabled={paletteStyleIdx <= 3}
                          selectedIndex={paletteStyleIdx <= 3 ? colorSpecIdx : 0}
                          onSelectedIndexChange={onColorSpecIdxChange}
                        />
                      </>
                    ) : null}
                  </>
                ) : null}
              </Card>

              <SmallTitle text="Appearance & Interaction" />
              <Card className="mx-3 mb-3">
                <SwitchPreference
                  title="Enable Squircle Shapes"
                  checked={enableSquircle}
                  onCheckedChange={setEnableSquircle}
                />
                <SwitchPreference
                  title="Enable Blur Effect"
                  checked={enableBlur}
                  onCheckedChange={setEnableBlur}
                />
                <SwitchPreference
                  title="Enable Scroll End Haptic"
                  checked={enableScrollEndHaptic}
                  onCheckedChange={setEnableScrollEndHaptic}
                />
                <SwitchPreference
                  title="Enable Page User Scroll"
                  checked={enablePageUserScroll}
                  onCheckedChange={setEnablePageUserScroll}
                />
                {enablePageUserScroll ? (
                  <GlassDropdownPreference
                    title="Pager Gesture Mode"
                    items={PAGER_GESTURE_MODES}
                    selectedIndex={pagerGestureIdx}
                    onSelectedIndexChange={setPagerGestureIdx}
                  />
                ) : null}
                <ArrowPreference
                  title="Global Scale"
                  endActions={
                    <span className="text-[14px] text-[var(--miuix-on-surface-variant-actions)]">
                      {Math.round(scaleDraft)}%
                    </span>
                  }
                  bottomAction={
                    <div onClick={(e) => e.stopPropagation()}>
                      <Slider
                        value={scaleDraft}
                        onValueChange={(value) => {
                          latestScale.current = value;
                          setScaleDraft(value);
                        }}
                        onValueChangeFinished={() => commitScale(latestScale.current)}
                        min={80}
                        max={110}
                        hapticEffect="step"
                        magnetThreshold={0.01}
                        showKeyPoints
                        keyPoints={[80, 90, 100, 110]}
                      />
                    </div>
                  }
                  holdDownState={showScaleDialog}
                  onClick={() => {
                    setScaleInput(String(Math.round(scaleDraft)));
                    setShowScaleDialog(true);
                  }}
                />
              </Card>

              <SmallTitle text="Navigation" />
              <Card className="mx-3 mb-3">
                <GlassDropdownPreference
                  title="Transition Style"
                  items={NAV_TRANSITION_STYLES}
                  selectedIndex={navTransitionIdx}
                  onSelectedIndexChange={setNavTransitionIdx}
                />
                <SwitchPreference
                  title="Enable Corner Clip"
                  summary="Clip the top scene with rounded corners during transitions"
                  checked={enableCornerClip}
                  onCheckedChange={setEnableCornerClip}
                />
                <SwitchPreference
                  title="Enable Dim"
                  summary="Dim the scene behind during transitions"
                  checked={enableDim}
                  onCheckedChange={setEnableDim}
                />
                <SwitchPreference
                  title="Block Input During Transition"
                  summary="Block touch input on the non-target scene"
                  checked={blockInputTransition}
                  onCheckedChange={setBlockInputTransition}
                />
                <SwitchPreference
                  title="Enable Swipe Back"
                  summary="Swipe a pushed page to pop it; direction follows layout"
                  checked={enableSwipeBack}
                  onCheckedChange={setEnableSwipeBack}
                />
              </Card>

              <GlassDialog
                show={showScaleDialog}
                title="Global Scale"
                summary="Adjust overall UI density scale"
                onDismissRequest={() => setShowScaleDialog(false)}
                dismissText="Cancel"
                confirmText="Confirm"
                onConfirm={() => {
                  const val = Number.parseInt(scaleInput, 10);
                  if (!Number.isNaN(val)) {
                    commitScale(val);
                  }
                }}
              >
                <GlassTextField
                  singleLine
                  autoFocus
                  inputMode="numeric"
                  value={scaleInput}
                  onValueChange={(v) => { if (/^\d{0,3}$/.test(v)) setScaleInput(v); }}
                  trailingIcon={
                    <span className="px-2 text-[var(--miuix-on-surface-variant-actions)]">%</span>
                  }
                />
              </GlassDialog>
                </div>
              </Scaffold>
            );
          }
          return (
            <div className="relative flex h-dvh">
              <div
                ref={setPaneEl}
                className="demo-rail-pane relative min-w-0 flex-1"
                style={pageInsets}
              >
              <Scaffold
                className="h-full"
                scrollMode="container"
                enableOverScroll={false}
                enableScrollEndHaptic={false}
                showScrollBar={false}
                bottomBar={activeHomeSub?.bottomBar ?? (showOverlayControls ? bottomBar : undefined)}
                floatingToolbar={showOverlayControls ? floatingToolbar : undefined}
                floatingToolbarPosition={toolbarPos}
                floatingActionButton={showOverlayControls ? floatingActionButton : undefined}
                floatingActionButtonPosition={fabPos}
                content={(outerPadding) => {
                  const pagerBottomInset = outerPadding.bottom;
                  return (
                    <div style={{ height: `calc(100dvh - ${railTopInset}px)` }}>
                      <HorizontalPager
                        className="relative h-full w-full overflow-hidden select-none"
                        pageIndex={activeTabIndex}
                        onPageChange={(idx) => {
                          const target = items[idx];
                          if (target) setSelectedTab(target.id);
                        }}
                        crossAxis={pagerGestureIdx === 1}
                        userScrollEnabled={enablePageUserScroll && activeHomeSub === null}
                        overscrollEffect={false}
                        pages={[
                          <Scaffold
                            key="home"
                            className="h-full"
                            scrollMode="container"
                            enableMouseDrag
                            enableScrollEndHaptic={enableScrollEndHaptic}
                            style={homeSearchAlpha < 0.999 ? { opacity: homeSearchAlpha } : undefined}
                            topBar={
                              activeHomeSub
                                ? renderPageTopBar(
                                    activeHomeSub.title,
                                    undefined,
                                    activeHomeSub.actions,
                                    backIcon,
                                    activeHomeSub.bottomContent,
                                    activeHomeSub.progressiveBlur,
                                    activeHomeSub.topBarGlassProps,
                                    searchTransition.active
                                      ? {
                                          transform: `scale(${searchTransition.scale})`,
                                          filter:
                                            searchTransition.blurPx > 0.3
                                              ? `blur(${searchTransition.blurPx}px)`
                                              : undefined,
                                        }
                                      : undefined,
                                  )
                                : renderPageTopBar("Home", undefined, homeActions)
                            }
                            showScrollBar={false}
                            contentWindowInsets={{ bottom: pagerBottomInset }}
                          >
                            <div className="w-full">
                              <HomePage sidebarRef={sidebarRef} navigationOptions={navigationOptions} onSubRouteChange={setHomeSubRoute} />
                            </div>
                          </Scaffold>,
                          <Scaffold
                            key="icon"
                            className="h-full"
                            scrollMode="container"
                            enableMouseDrag
                            enableScrollEndHaptic={enableScrollEndHaptic}
                            style={iconSearchAlpha < 0.999 ? { opacity: iconSearchAlpha } : undefined}
                            topBar={renderPageTopBar(
                              "Icon",
                              undefined,
                              iconActions,
                              undefined,
                              iconTopBarBottomContent,
                              undefined,
                              undefined,
                              iconSearchTransition.active
                                ? {
                                    transform: `scale(${iconSearchTransition.scale})`,
                                    filter:
                                      iconSearchTransition.blurPx > 0.3
                                        ? `blur(${iconSearchTransition.blurPx}px)`
                                        : undefined,
                                  }
                                : undefined,
                            )}
                            showScrollBar={false}
                            contentWindowInsets={{ bottom: pagerBottomInset }}
                          >
                            <div className="w-full">
                              <Suspense fallback={null}>
                                <IconPage
                                  glassTopBar={topAppBarStyle === 1}
                                  enableBlur={enableBlur}
                                  searchOpen={iconSearchOpen}
                                  onSearchOpenChange={setIconSearchOpen}
                                  overlayContainer={paneEl}
                                  searchTopPadding={searchTopInset}
                                />
                              </Suspense>
                            </div>
                          </Scaffold>,
                          <Scaffold
                            key="color"
                            className="h-full"
                            scrollMode="container"
                            enableMouseDrag
                            enableScrollEndHaptic={enableScrollEndHaptic}
                            topBar={renderPageTopBar("Color")}
                            showScrollBar={false}
                            contentWindowInsets={{ bottom: pagerBottomInset }}
                          >
                            <div className="w-full">
                              <ColorPage />
                            </div>
                          </Scaffold>,
                          <Scaffold
                            key="textStyle"
                            className="h-full"
                            scrollMode="container"
                            enableMouseDrag
                            enableScrollEndHaptic={enableScrollEndHaptic}
                            topBar={renderPageTopBar("TextStyle")}
                            showScrollBar={false}
                            contentWindowInsets={{ bottom: pagerBottomInset }}
                          >
                            <div className="w-full">
                              <TextStylePage />
                            </div>
                          </Scaffold>,
                          <Scaffold
                            key="settings"
                            className="h-full"
                            scrollMode="container"
                            enableMouseDrag
                            enableScrollEndHaptic={enableScrollEndHaptic}
                            topBar={renderPageTopBar("Settings", "v1.1.0 (1590)")}
                            showScrollBar={false}
                            contentWindowInsets={{ bottom: pagerBottomInset }}
                          >
                            <div className="w-full">{settingsPageContent}</div>
                          </Scaffold>,
                        ]}
                      />
                    </div>
                  );
                }}
              />
              </div>
            </div>
          );
        }}
      />
    </SquircleProvider>
  );
}

export default function App() {
  const [keyColor, setKeyColor] = useState<string | undefined>(undefined);
  const [paletteStyleIdx, setPaletteStyleIdx] = useState(0);
  const [colorSpecIdx, setColorSpecIdx] = useState(0);
  const paletteStyle = keyColor ? PALETTE_STYLE_OPTIONS[paletteStyleIdx] : "TonalSpot";
  const colorSpec = keyColor && paletteStyleIdx <= 3 ? COLOR_SPEC_OPTIONS[colorSpecIdx] : "Spec2021";

  return (
    <MiuixTheme
      defaultMode="system"
      keyColor={keyColor}
      paletteStyle={paletteStyle}
      colorSpec={colorSpec}
    >
      <DemoContent
        keyColor={keyColor}
        onKeyColorChange={setKeyColor}
        paletteStyleIdx={paletteStyleIdx}
        onPaletteStyleIdxChange={setPaletteStyleIdx}
        colorSpecIdx={colorSpecIdx}
        onColorSpecIdxChange={setColorSpecIdx}
      />
    </MiuixTheme>
  );
}
