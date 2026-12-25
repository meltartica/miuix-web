import React, { useEffect, useState } from "react";
import { AboutPage } from "./pages/AboutPage";
import { ColorPage } from "./pages/ColorPage";
import { FPSMonitor } from "./components/FPSMonitor";
import { HorizontalPager } from "./components/HorizontalPager";
import { HomePage } from "./pages/HomePage";
import { IconPage } from "./pages/IconPage";
import { LicensePage } from "./pages/LicensePage";
import { TextStylePage } from "./pages/TextStylePage";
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
  GlassNavigationBar,
  GlassSearchOverlay,
  GlassTextField,
  GlassTopAppBar,
  IconButton,
  MiuixIcons,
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
  type ThemeColorSpec,
  type ThemePaletteStyle,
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

const KEY_COLORS: Array<{ name: string; color: string | undefined }> = [
  { name: "Default", color: "#8B7DFF" },
  { name: "Blue", color: "#3482FF" },
  { name: "Green", color: "#34C759" },
  { name: "Purple", color: "#AF52DE" },
  { name: "Yellow", color: "#FFCC00" },
  { name: "Orange", color: "#FF9500" },
  { name: "Pink", color: "#FF2D55" },
  { name: "Teal", color: "#30B0C7" },
];
const PALETTE_STYLE_OPTIONS = [
  "TonalSpot",
  "Neutral",
  "Vibrant",
  "Expressive",
  "Content",
  "Monochrome",
  "Rainbow",
  "FruitSalad",
  "Fidelity",
  "Cmf",
];
const COLOR_SPEC_OPTIONS = ["Spec2021", "Spec2025"];
const NAV_TRANSITION_STYLES = ["Miuix", "AOSP", "Expansion"];
const PAGER_GESTURE_MODES = ["Default", "Cross-Axis"];

function ThemeModeIllustration({
  dark,
  wide = false,
  monetColors,
}: {
  dark: boolean;
  wide?: boolean;
  monetColors?: MiuixColors;
}) {
  const defaultPanelColor = dark ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.2)";
  const defaultLineColor = dark ? "rgba(255,255,255,0.35)" : "rgba(40,90,188,0.6)";
  const accentPanelColor = monetColors?.secondaryContainerVariant ?? defaultPanelColor;
  const accentLineColor = monetColors?.onSecondaryContainerVariant ?? defaultLineColor;
  const panelColor = monetColors?.surfaceContainer ?? defaultPanelColor;
  const lineColor = monetColors?.onSurfaceContainer ?? defaultLineColor;

  const vw = wide ? 1360 : 680;
  const illustrationWidth = vw * (wide ? 0.7 : 1);
  const start = (vw - illustrationWidth) / 2;
  const ux = illustrationWidth / 680;

  return (
    <SquircleSurface cornerRadius={20} color="transparent" className="w-full">
      <svg
        viewBox={`0 0 ${vw} 680`}
        style={{ aspectRatio: wide ? "2 / 1" : "1 / 1" }}
        className="block w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={dark ? "miuix-theme-grad-dark" : "miuix-theme-grad-light"}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="#406EFF" />
            <stop offset="100%" stopColor="#55B9FA" />
          </linearGradient>
        </defs>
        <rect
          width={vw}
          height="680"
          fill={
            monetColors
              ? monetColors.background
              : `url(#${dark ? "miuix-theme-grad-dark" : "miuix-theme-grad-light"})`
          }
        />
        {[148, 356].map((top, i) => (
          <g key={top}>
            <rect
              x={start + 48 * ux}
              y={top}
              width={584 * ux}
              height="176"
              rx="44"
              fill={i === 0 ? accentPanelColor : panelColor}
            />
            <rect
              x={start + 112 * ux}
              y={top + 52}
              width={460 * ux}
              height="24"
              rx="12"
              fill={i === 0 ? accentLineColor : lineColor}
            />
            <rect
              x={start + 112 * ux}
              y={top + 100}
              width={312 * ux}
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
  isSelected,
  monetColors,
  onClick,
}: {
  title: string;
  dark: boolean;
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
        <ThemeModeIllustration dark={dark} monetColors={monetColors} />
      </SquircleSurface>
      <Text
        text={title}
        variant="body2"
        fontWeight={500}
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
  const { mode, setMode } = useMiuixTheme();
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
  const [monetEnabled, setMonetEnabled] = useState(Boolean(keyColor));
  const [seedIdx, setSeedIdx] = useState(0);
  const [enableSquircle, setEnableSquircle] = useState(true);
  const [enableBlur, setEnableBlur] = useState(true);
  const [enableScrollEndHaptic, setEnableScrollEndHaptic] = useState(true);
  const [enablePageUserScroll, setEnablePageUserScroll] = useState(true);
  const [pagerGestureIdx, setPagerGestureIdx] = useState(1);
  const [densityScale, setDensityScale] = useState(100);
  const [showScaleDialog, setShowScaleDialog] = useState(false);
  const [scaleInput, setScaleInput] = useState("100");
  const [iconSearchOpen, setIconSearchOpen] = useState(false);
  const [iconSearchQuery, setIconSearchQuery] = useState("");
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
  const [homeSubRoute, setHomeSubRoute] = useState<{
    title: string;
    onBack: () => void;
    actions?: React.ReactNode;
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
          symbol={MiuixIcons.HomeScreen}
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
          symbol={MiuixIcons.Photos}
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
          symbol={MiuixIcons.DecorationMaintenance}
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
          symbol={MiuixIcons.Book}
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
          symbol={MiuixIcons.AppSettings}
          size={26}
          weight={selectedTab === "settings" ? SymbolWeights.Medium : SymbolWeights.Regular}
        />
      ),
    },
  ];

  const activeHomeSub = subPage === "none" && selectedTab === "home" ? homeSubRoute : null;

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
          <SymbolIcon symbol={MiuixIcons.ChevronBackward} size={28} />
        </GlassIconButton>
      ) : (
        <IconButton onClick={handleBack} aria-label="Back">
          <SymbolIcon symbol={MiuixIcons.Next} size={26} className="-scale-x-100" />
        </IconButton>
      )
    ) : undefined;

  const isSystemDark =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  const isDarkTheme = mode === "dark" || (mode === "system" && isSystemDark);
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
      title: "Sort by capture date",
      selected: sortIdx === 0,
      onClick: () => setSortIdx(0),
    },
    {
      title: "Sort by date added",
      selected: sortIdx === 1,
      onClick: () => setSortIdx(1),
    },
    {
      title: "Collapse On Selection",
      selected: collapseOnSelection,
      onClick: () => setCollapseOnSelection((v) => !v),
    },
    {
      title: "View mode",
      children: [
        {
          title: "Group by date",
          selected: viewModeIdx === 0,
          onClick: () => setViewModeIdx(0),
        },
        {
          title: "Compact",
          selected: viewModeIdx === 1,
          onClick: () => setViewModeIdx(1),
        },
      ],
    },
    {
      title: "Filter",
      children: [
        {
          title: "All items",
          selected: filterIdx === 0,
          onClick: () => setFilterIdx(0),
        },
        {
          title: "Camera album",
          selected: filterIdx === 1,
          onClick: () => setFilterIdx(1),
        },
      ],
    },
  ];

  const moreDropdownItems = [
    {
      title: "Selection 1",
      selected: moreSingleIdx === 0,
      onClick: () => setMoreSingleIdx(0),
    },
    {
      title: "Selection 2",
      selected: moreSingleIdx === 1,
      onClick: () => setMoreSingleIdx(1),
    },
    ...["Multi selection 1", "Multi selection 2", "Multi selection 3"].map((opt) => ({
      title: opt,
      selected: moreMultiSet.includes(opt),
      onClick: () =>
        setMoreMultiSet((prev) =>
          prev.includes(opt) ? prev.filter((x) => x !== opt) : [...prev, opt],
        ),
    })),
  ];

  const toGlassItems = (
    list: { title: string; selected?: boolean; onClick?: () => void; children?: { title: string; selected?: boolean; onClick?: () => void }[] }[],
  ): GlassDropdownItem[] =>
    list.map((item) => ({
      label: item.title,
      selected: item.selected,
      onClick: item.onClick,
      children: item.children ? toGlassItems(item.children) : undefined,
    }));

  const homeActions =
    subPage === "none" && selectedTab === "home" && activeHomeSub === null ? (
      <div className="flex items-center gap-2">
        {topAppBarStyle === 1 ? (
          <>
            <GlassIconDropdownMenu
              icon={<SymbolIcon symbol={MiuixIcons.Tune} size={28} />}
              collapseOnSelection={collapseOnSelection}
              align="end"
              ariaLabel="Options"
              items={toGlassItems(cascadingOptionsItems)}
            />
            <GlassIconDropdownMenu
              icon={<SymbolIcon symbol={MiuixIcons.More} size={28} />}
              collapseOnSelection={false}
              align="end"
              ariaLabel="More"
              items={toGlassItems(moreDropdownItems)}
            />
          </>
        ) : (
          <>
            <OverlayIconCascadingDropdownMenu
              icon={<SymbolIcon symbol={MiuixIcons.Tune} size={24} />}
              collapseOnSelection={collapseOnSelection}
              items={cascadingOptionsItems}
            />
            <OverlayIconDropdownMenu
              icon={<SymbolIcon symbol={MiuixIcons.More} size={24} />}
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
        <SymbolIcon symbol={MiuixIcons.Search} size={28} />
      </GlassIconButton>
    ) : undefined;

  const topBarActions = homeActions ?? activeHomeSub?.actions ?? iconActions;

  const topBar = showTopAppBar
    ? topAppBarStyle === 1
      ? (
        <GlassTopAppBar
          title={currentTitle}
          subTitle={currentSubtitle}
          navigationIcon={backIcon}
          actions={topBarActions}
        />
      )
      : (
        <TopAppBar
          title={currentTitle}
          subtitle={currentSubtitle}
          navigationIcon={backIcon}
          actions={topBarActions}
        />
      )
    : undefined;

  const bottomBar =
    subPage === "none" && activeHomeSub === null && showNavigationBar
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
        <SymbolIcon symbol={MiuixIcons.Edit} size={24} />
      </IconButton>
      <IconButton aria-label="Delete" className={toolbarIconClass}>
        <SymbolIcon symbol={MiuixIcons.Delete} size={24} />
      </IconButton>
      <IconButton aria-label="More" className={toolbarIconClass}>
        <SymbolIcon symbol={MiuixIcons.More} size={24} />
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

  const floatingActionButton = showFab
    ? fabStyleIdx === 1
      ? (
        <GlassFloatingActionButton aria-label="Add">
          <SymbolIcon symbol={MiuixIcons.Add} size={24} />
        </GlassFloatingActionButton>
      )
      : (
        <FloatingActionButton aria-label="Add">
          <SymbolIcon symbol={MiuixIcons.Add} size={24} />
        </FloatingActionButton>
      )
    : undefined;

  const renderPageTopBar = (
    title: string,
    subtitle?: string,
    actions?: React.ReactNode,
    navigationIcon?: React.ReactNode,
  ) =>
    showTopAppBar
      ? topAppBarStyle === 1
        ? (
          <GlassTopAppBar
            title={title}
            subTitle={subtitle}
            navigationIcon={navigationIcon}
            actions={actions}
          />
        )
        : (
          <TopAppBar
            title={title}
            subtitle={subtitle}
            navigationIcon={navigationIcon}
            actions={actions}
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
          title="Show NavigationBar"
          checked={showNavigationBar}
          onCheckedChange={setShowNavigationBar}
        />

        {showNavigationBar ? (
          <>
            <SwitchPreference
              title="Show Navigation Badge"
              checked={showNavBadge}
              onCheckedChange={setShowNavBadge}
            />
            {!useFloatingNav ? (
              <GlassDropdownPreference
                title="NavigationBar Mode"
                items={NAV_MODES}
                selectedIndex={navBarModeIdx}
                onSelectedIndexChange={setNavBarModeIdx}
              />
            ) : null}
            <SwitchPreference
              title="Use FloatingNavigationBar"
              checked={useFloatingNav}
              onCheckedChange={setUseFloatingNav}
            />
            {useFloatingNav ? (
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

  return (
    <SquircleProvider enabled={enableSquircle}>
      <div
        style={{ zoom: densityScale / 100 }}
        className={!enableBlur ? "miuix-no-blur" : undefined}
      >
      {showFpsMonitor ? <FPSMonitor /> : null}
      <NavDisplay
        controller={nav}
        transition={navTransition}
        enableCornerClip={enableCornerClip}
        dimAmount={enableDim ? 0.5 : 0}
        blockInputDuringTransition={blockInputTransition}
        fullScreen
        entryProvider={(route) => {
          if (route === "about") {
            return (
              <AboutPage
                onBack={() => nav.pop()}
                onOpenLicenses={() => nav.push("licenses")}
                glass={topAppBarStyle === 1}
              />
            );
          }
          if (route === "licenses") {
            return (
              <LicensePage
                onBack={() => nav.pop()}
                useGlassTopBar={topAppBarStyle === 1}
              />
            );
          }
          if (route === "themeSettings") {
            return (
              <Scaffold
                scrollMode="container"
                topBar={topBar}
                enableScrollEndHaptic={enableScrollEndHaptic}
              >
                <div className="mx-auto max-w-4xl">
              <div
                role="radiogroup"
                aria-label="Theme Mode"
                className="flex gap-1 px-3 py-3"
              >
                <ThemeModePreviewCard
                  title="Light Mode"
                  dark={false}
                  isSelected={!isDarkTheme}
                  monetColors={
                    monetEnabled
                      ? monetColorScheme(
                          keyColor ?? "#3482FF",
                          false,
                          (paletteStyleIdx <= 3 ? (COLOR_SPEC_OPTIONS[colorSpecIdx] ?? "Spec2021") : "Spec2021") as ThemeColorSpec,
                          (PALETTE_STYLE_OPTIONS[paletteStyleIdx] ?? "TonalSpot") as ThemePaletteStyle,
                        )
                      : undefined
                  }
                  onClick={() => setMode("light")}
                />
                <ThemeModePreviewCard
                  title="Dark Mode"
                  dark={true}
                  isSelected={isDarkTheme}
                  monetColors={
                    monetEnabled
                      ? monetColorScheme(
                          keyColor ?? "#3482FF",
                          true,
                          (paletteStyleIdx <= 3 ? (COLOR_SPEC_OPTIONS[colorSpecIdx] ?? "Spec2021") : "Spec2021") as ThemeColorSpec,
                          (PALETTE_STYLE_OPTIONS[paletteStyleIdx] ?? "TonalSpot") as ThemePaletteStyle,
                        )
                      : undefined
                  }
                  onClick={() => setMode("dark")}
                />
              </div>

              <Card className="mx-3 mb-3">
                <SwitchPreference
                  title="Follow System"
                  checked={mode === "system"}
                  onCheckedChange={(follow) => {
                    setMode(follow ? "system" : (isDarkTheme ? "dark" : "light"));
                  }}
                />
              </Card>

              <SmallTitle text="Dynamic Color" />
              <Card className="mx-3 mb-3">
                <SwitchPreference
                  title="Monet Dynamic Color"
                  checked={monetEnabled}
                  onCheckedChange={(checked) => {
                    setMonetEnabled(checked);
                    onKeyColorChange(checked ? KEY_COLORS[seedIdx]?.color ?? "#3482FF" : undefined);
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
                        onKeyColorChange(KEY_COLORS[idx]?.color ?? "#3482FF");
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
                            paletteStyleIdx === 9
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
                      {Math.round(densityScale)}%
                    </span>
                  }
                  bottomAction={
                    <div className="pt-2" onClick={(e) => e.stopPropagation()}>
                      <Slider
                        value={densityScale}
                        onValueChange={setDensityScale}
                        min={80}
                        max={110}
                        step={1}
                        magnetThreshold={0.01}
                        showKeyPoints
                        keyPoints={[80, 90, 100, 110]}
                      />
                    </div>
                  }
                  holdDownState={showScaleDialog}
                  onClick={() => {
                    setScaleInput(String(Math.round(densityScale)));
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
                    setDensityScale(Math.max(80, Math.min(110, val)));
                  }
                }}
              >
                <GlassTextField
                  value={scaleInput}
                  onValueChange={(v) => setScaleInput(v.replace(/\D/g, "").slice(0, 3))}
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
            <Scaffold
              scrollMode="container"
              enableOverScroll={false}
              enableScrollEndHaptic={false}
              showScrollBar={false}
              bottomBar={showOverlayControls ? bottomBar : undefined}
              floatingToolbar={showOverlayControls ? floatingToolbar : undefined}
              floatingToolbarPosition={toolbarPos}
              floatingActionButton={showOverlayControls ? floatingActionButton : undefined}
              floatingActionButtonPosition={fabPos}
              content={(outerPadding) => {
                const pagerBottomInset = outerPadding.bottom || 12;
                return (
                  <HorizontalPager
                    pageIndex={activeTabIndex}
                    onPageChange={(idx) => {
                      const target = items[idx];
                      if (target) setSelectedTab(target.id);
                    }}
                    userScrollEnabled={enablePageUserScroll && activeHomeSub === null}
                    overscrollEffect={false}
                    pages={[
                      <Scaffold
                        key="home"
                        scrollMode="container"
                        enableScrollEndHaptic={enableScrollEndHaptic}
                        topBar={
                          activeHomeSub
                            ? renderPageTopBar(activeHomeSub.title, undefined, activeHomeSub.actions, backIcon)
                            : renderPageTopBar("Home", undefined, homeActions)
                        }
                        showScrollBar={false}
                        contentWindowInsets={{ bottom: activeHomeSub ? 12 : pagerBottomInset }}
                      >
                        <div className="mx-auto max-w-4xl">
                          <HomePage onSubRouteChange={setHomeSubRoute} />
                        </div>
                      </Scaffold>,
                      <Scaffold
                        key="icon"
                        scrollMode="container"
                        enableScrollEndHaptic={enableScrollEndHaptic}
                        topBar={renderPageTopBar("Icon", undefined, iconActions)}
                        showScrollBar={false}
                        contentWindowInsets={{ bottom: pagerBottomInset }}
                      >
                        <div className="mx-auto max-w-4xl">
                          <IconPage
                            externalQuery={topAppBarStyle === 1 ? iconSearchQuery : undefined}
                            showInlineSearch={topAppBarStyle === 0}
                          />
                          <GlassSearchOverlay
                            show={iconSearchOpen}
                            query={iconSearchQuery}
                            onQueryChange={setIconSearchQuery}
                            onDismissRequest={() => setIconSearchOpen(false)}
                            placeholder="Search icons"
                          >
                            <IconPage externalQuery={iconSearchQuery} showInlineSearch={false} />
                          </GlassSearchOverlay>
                        </div>
                      </Scaffold>,
                      <Scaffold
                        key="color"
                        scrollMode="container"
                        enableScrollEndHaptic={enableScrollEndHaptic}
                        topBar={renderPageTopBar("Color")}
                        showScrollBar={false}
                        contentWindowInsets={{ bottom: pagerBottomInset }}
                      >
                        <div className="mx-auto max-w-4xl">
                          <ColorPage />
                        </div>
                      </Scaffold>,
                      <Scaffold
                        key="textStyle"
                        scrollMode="container"
                        enableScrollEndHaptic={enableScrollEndHaptic}
                        topBar={renderPageTopBar("TextStyle")}
                        showScrollBar={false}
                        contentWindowInsets={{ bottom: pagerBottomInset }}
                      >
                        <div className="mx-auto max-w-4xl">
                          <TextStylePage />
                        </div>
                      </Scaffold>,
                      <Scaffold
                        key="settings"
                        scrollMode="container"
                        enableScrollEndHaptic={enableScrollEndHaptic}
                        topBar={renderPageTopBar("Settings", "v1.1.0 (1590)")}
                        showScrollBar={false}
                        contentWindowInsets={{ bottom: pagerBottomInset }}
                      >
                        <div className="mx-auto max-w-4xl">{settingsPageContent}</div>
                      </Scaffold>,
                    ]}
                  />
                );
              }}
            />
          );
        }}
      />
      </div>
    </SquircleProvider>
  );
}

export default function App() {
  const [keyColor, setKeyColor] = useState<string | undefined>(undefined);
  const [paletteStyleIdx, setPaletteStyleIdx] = useState(0);
  const [colorSpecIdx, setColorSpecIdx] = useState(0);
  const paletteStyle = (PALETTE_STYLE_OPTIONS[paletteStyleIdx] ?? "TonalSpot") as ThemePaletteStyle;
  const colorSpec = (
    paletteStyleIdx <= 3 ? (COLOR_SPEC_OPTIONS[colorSpecIdx] ?? "Spec2021") : "Spec2021"
  ) as ThemeColorSpec;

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
