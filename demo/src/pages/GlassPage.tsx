import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Add, ChevronBackward, Desktop, Edit, Image, More, Search, Settings } from "miuix-web/icons";
import {
  ArrowPreference,
  Card,
  GlassActionBar,
  GlassDropdownPreference,
  GlassIconButton,
  GlassNavigationBar,
  GlassNavigationBarDefaults,
  GlassPopupDivider,
  GlassPopupItem,
  GlassScrollableTabRow,
  GlassSearchOverlay,
  GlassSecondaryPopup,
  GlassSegmentedTabRow,
  GlassTabRow,
  GlassTabRowDefaults,
  GlassTransformPopup,
  HorizontalDivider,
  resolveGlassEdgeStroke,
  SmallTitle,
  SliderPreference,
  SwitchPreference,
  SymbolIcon,
  Text,
  useMiuixTheme,
  type GlassMaterialVariant,
  type NavigationItem,
} from "miuix-web";
import blurTestImg from "../assets/blur_test.webp";
import {
  GLASS_MATERIAL_NAMES,
  GLASS_MATERIAL_VARIANTS,
  GLASS_STROKE_NAMES,
  GlassBottomSheetDemo,
  GlassDialogDemo,
  GlassHalfBottomSheetDemo,
} from "../components/GlassDemoComponents";

const TAB_ROW_PLACEMENTS = ["TopAppBar", "List"];
const TOP_BAR_TAB_ROW_COUNTS = ["1", "2", "3", "4"];
const LOG_LEVELS = ["Verbose", "Debug", "Info", "Warn", "Error"];
const LONG_DROPDOWN_ITEMS = Array.from({ length: 20 }, (_, i) => `Option ${i + 1}`);
const PRIMARY_TAB_TITLES = ["Sound", "Haptics"];
const NEUTRAL_TAB_TITLES = ["Home", "Widget", "Theme", "Paper"];
const SCROLLABLE_TAB_TITLES = ["All", "Apps", "Games", "Media", "Tools", "Updates"];
const SEGMENTED_TAB_TITLES = ["Privacy", "Security"];
const ALIGNED_POPUP_LABELS = ["Start", "Center", "End"] as const;
const SORT_ORDERS = ["Updated", "Created", "Title"];

const GLASS_NAV_ITEMS: NavigationItem[] = [
  { id: "home", label: "Home", icon: <SymbolIcon symbol={Desktop} size={25} /> },
  { id: "add", label: "Add", icon: <SymbolIcon symbol={Add} size={25} /> },
  { id: "image", label: "Image", icon: <SymbolIcon symbol={Image} size={25} /> },
  { id: "settings", label: "Settings", icon: <SymbolIcon symbol={Settings} size={25} /> },
];

// Persist GlassPage settings across back-navigation within the session
const persistedGlassState = {
  materialIndex: 0,
  strokeIndex: 2,
  cornerRadius: 26,
  smoothing: 1,
  alpha: 1,
  tabRowPlacement: 1,
  topBarTabRowCount: 4,
  topAppBarProgressiveBlur: true,
  navigationBarSearchButton: true,
  navIndex: 0,
  primaryTab: 0,
  neutralTab: 0,
  scrollableTab: 0,
  segmentedTab: 0,
  sortOrder: 0,
  logLevel: 2,
  longDropdownIndex: 0,
  groupedLogLevel: 2,
  groupedLogFormat: 0,
  wallpaper: false,
};

/**
 * 1:1 port of upstream `GlassPage.kt` demonstrating glass components.
 */
export function GlassPage({
  onBack,
  onTopBarActionsChange,
  onTopBarBottomContentChange,
  onTopBarProgressiveBlurChange,
  onTopBarGlassPropsChange,
  onBottomBarChange,
  onSearchExpandedChange,
}: {
  onBack?: () => void;
  onTopBarActionsChange?: (actions: React.ReactNode) => void;
  onTopBarBottomContentChange?: (content: React.ReactNode) => void;
  onTopBarProgressiveBlurChange?: (enabled: boolean) => void;
  onTopBarGlassPropsChange?: (props: {
    material?: GlassMaterialVariant;
    stroke?: string | null;
    alpha: number;
  } | null) => void;
  onBottomBarChange?: (bar: React.ReactNode) => void;
  onSearchExpandedChange?: (expanded: boolean) => void;
}) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const rootRef = useRef<HTMLDivElement>(null);
  const [paneEl, setPaneEl] = useState<HTMLElement | null>(null);
  useEffect(() => {
    setPaneEl((rootRef.current?.closest(".demo-rail-pane") as HTMLElement | null) ?? null);
  }, []);

  useLayoutEffect(() => {
    const scroller = rootRef.current?.closest('[data-miuix-scroll-container="true"]') as HTMLElement | null;
    if (scroller) scroller.scrollTop = 0;
    else if (typeof window !== "undefined") window.scrollTo(0, 0);
  }, []);

  const [materialIndex, setMaterialIndex] = useState(persistedGlassState.materialIndex);
  const [strokeIndex, setStrokeIndex] = useState(persistedGlassState.strokeIndex);
  const [cornerRadius, setCornerRadius] = useState(persistedGlassState.cornerRadius);
  const [smoothing, setSmoothing] = useState(persistedGlassState.smoothing);
  const [alpha, setAlpha] = useState(persistedGlassState.alpha);

  const [tabRowPlacement, setTabRowPlacement] = useState(persistedGlassState.tabRowPlacement);
  const [topBarTabRowCount, setTopBarTabRowCount] = useState(persistedGlassState.topBarTabRowCount);
  const [topAppBarProgressiveBlur, setTopAppBarProgressiveBlur] = useState(
    persistedGlassState.topAppBarProgressiveBlur,
  );
  const [navIndex, setNavIndex] = useState(persistedGlassState.navIndex);
  const [navigationBarSearchButton, setNavigationBarSearchButton] = useState(
    persistedGlassState.navigationBarSearchButton,
  );
  const [showActionBar, setShowActionBar] = useState(false);

  const [primaryTab, setPrimaryTab] = useState(persistedGlassState.primaryTab);
  const [neutralTab, setNeutralTab] = useState(persistedGlassState.neutralTab);
  const [scrollableTab, setScrollableTab] = useState(persistedGlassState.scrollableTab);
  const [segmentedTab, setSegmentedTab] = useState(persistedGlassState.segmentedTab);

  const [topBarMenuOpen, setTopBarMenuOpen] = useState(false);
  const [topBarSubmenuOpen, setTopBarSubmenuOpen] = useState(false);
  const [topBarSubmenuAnchor, setTopBarSubmenuAnchor] = useState<{
    top: number;
    left: number;
    right: number;
    width: number;
    height: number;
  } | null>(null);
  const [topBarMenuWidth, setTopBarMenuWidth] = useState(200);
  const [sortReverted, setSortReverted] = useState(false);
  const [alignedPopupIndex, setAlignedPopupIndex] = useState(-1);
  const [sortOrder, setSortOrder] = useState(persistedGlassState.sortOrder);
  const [logLevel, setLogLevel] = useState(persistedGlassState.logLevel);
  const [longDropdownIndex, setLongDropdownIndex] = useState(persistedGlassState.longDropdownIndex);
  const [groupedLogLevel, setGroupedLogLevel] = useState(persistedGlassState.groupedLogLevel);
  const [groupedLogFormat, setGroupedLogFormat] = useState(persistedGlassState.groupedLogFormat);

  const [wallpaper, setWallpaper] = useState(persistedGlassState.wallpaper);
  const [showDialog, setShowDialog] = useState(false);
  const [showSheet, setShowSheet] = useState(false);
  const [showHalfSheet, setShowHalfSheet] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    persistedGlassState.materialIndex = materialIndex;
    persistedGlassState.strokeIndex = strokeIndex;
    persistedGlassState.cornerRadius = cornerRadius;
    persistedGlassState.smoothing = smoothing;
    persistedGlassState.alpha = alpha;
    persistedGlassState.tabRowPlacement = tabRowPlacement;
    persistedGlassState.topBarTabRowCount = topBarTabRowCount;
    persistedGlassState.topAppBarProgressiveBlur = topAppBarProgressiveBlur;
    persistedGlassState.navigationBarSearchButton = navigationBarSearchButton;
    persistedGlassState.navIndex = navIndex;
    persistedGlassState.primaryTab = primaryTab;
    persistedGlassState.neutralTab = neutralTab;
    persistedGlassState.scrollableTab = scrollableTab;
    persistedGlassState.segmentedTab = segmentedTab;
    persistedGlassState.sortOrder = sortOrder;
    persistedGlassState.logLevel = logLevel;
    persistedGlassState.longDropdownIndex = longDropdownIndex;
    persistedGlassState.groupedLogLevel = groupedLogLevel;
    persistedGlassState.groupedLogFormat = groupedLogFormat;
    persistedGlassState.wallpaper = wallpaper;
  }, [
    materialIndex,
    strokeIndex,
    cornerRadius,
    smoothing,
    alpha,
    tabRowPlacement,
    topBarTabRowCount,
    topAppBarProgressiveBlur,
    navigationBarSearchButton,
    navIndex,
    primaryTab,
    neutralTab,
    scrollableTab,
    segmentedTab,
    sortOrder,
    logLevel,
    longDropdownIndex,
    groupedLogLevel,
    groupedLogFormat,
    wallpaper,
  ]);

  const tabsInTopBar = tabRowPlacement === 0;
  const activeMaterial = GLASS_MATERIAL_VARIANTS[materialIndex];
  const activeStroke: string | null =
    strokeIndex === 0
      ? null
      : strokeIndex === 1
        ? resolveGlassEdgeStroke("small", resolvedDark, alpha)
        : strokeIndex === 3
          ? resolveGlassEdgeStroke("big", resolvedDark, alpha)
          : resolveGlassEdgeStroke("middle", resolvedDark, alpha);

  useEffect(() => {
    onTopBarGlassPropsChange?.({
      material: activeMaterial,
      stroke: activeStroke,
      alpha,
    });
    return () => {
      onTopBarGlassPropsChange?.(null);
    };
  }, [activeMaterial, activeStroke, alpha, onTopBarGlassPropsChange]);

  const tabRows = (rowCount: number, inTopBar: boolean) => (
    <div className="space-y-3">
      <GlassTabRow
        tabs={PRIMARY_TAB_TITLES}
        selectedTabIndex={primaryTab}
        onTabSelected={setPrimaryTab}
        material={activeMaterial}
        stroke={activeStroke}
        alpha={alpha}
        surfaceAlpha={inTopBar ? undefined : 0}
      />
      {rowCount >= 2 ? (
        <GlassTabRow
          tabs={NEUTRAL_TAB_TITLES}
          selectedTabIndex={neutralTab}
          onTabSelected={setNeutralTab}
          height={GlassTabRowDefaults.NeutralHeight}
          colors={GlassTabRowDefaults.neutralColors(resolvedDark, undefined, isDynamicColor)}
          material={activeMaterial}
          stroke={activeStroke}
          alpha={alpha}
          surfaceAlpha={inTopBar ? undefined : 0}
        />
      ) : null}
      {rowCount >= 3 ? (
        <GlassSegmentedTabRow
          tabs={SEGMENTED_TAB_TITLES}
          selectedTabIndex={segmentedTab}
          onTabSelected={setSegmentedTab}
          material={activeMaterial}
          stroke={activeStroke}
          alpha={alpha}
          surfaceAlpha={inTopBar ? undefined : 0}
        />
      ) : null}
      {rowCount >= 4 ? (
        <GlassScrollableTabRow
          tabs={SCROLLABLE_TAB_TITLES}
          selectedTabIndex={scrollableTab}
          onTabSelected={setScrollableTab}
          material={activeMaterial}
          stroke={activeStroke}
          alpha={alpha}
          surfaceAlpha={inTopBar ? undefined : 0}
        />
      ) : null}
    </div>
  );

  useEffect(() => {
    onTopBarProgressiveBlurChange?.(topAppBarProgressiveBlur);
    return () => {
      onTopBarProgressiveBlurChange?.(true);
    };
  }, [topAppBarProgressiveBlur, onTopBarProgressiveBlurChange]);

  useEffect(() => {
    onSearchExpandedChange?.(searchExpanded);
    return () => {
      onSearchExpandedChange?.(false);
    };
  }, [searchExpanded, onSearchExpandedChange]);

  useEffect(() => {
    if (!onTopBarActionsChange) return;
    onTopBarActionsChange(
      <div className="flex items-center gap-2">
        <GlassIconButton
          onClick={() => {
            setTopBarMenuOpen(false);
            setSearchExpanded(true);
          }}
          material={activeMaterial}
          stroke={activeStroke}
          surfaceAlpha={alpha}
          aria-label="Search"
        >
          <SymbolIcon symbol={Search} size={28} />
        </GlassIconButton>
        <div className="relative inline-flex">
          <GlassIconButton
            onClick={() => {
              setTopBarSubmenuOpen(false);
              setTopBarMenuOpen((v) => !v);
            }}
            material={activeMaterial}
            stroke={activeStroke}
            surfaceAlpha={alpha}
            aria-label="Sort"
            style={topBarMenuOpen ? { visibility: "hidden", pointerEvents: "none" } : undefined}
          >
            <SymbolIcon symbol={Settings} size={28} />
          </GlassIconButton>
          <GlassTransformPopup
            show={topBarMenuOpen}
            onDismissRequest={() => {
              setTopBarSubmenuOpen(false);
              setTopBarMenuOpen(false);
            }}
            align="end"
            cornerRadius={cornerRadius}
            material={activeMaterial}
            stroke={activeStroke}
            alpha={alpha}
            stacked={topBarSubmenuOpen}
            anchorContent={<SymbolIcon symbol={Settings} size={28} />}
          >
            <GlassPopupItem
              text="View"
              summary="List View"
              icon={<SymbolIcon symbol={Image} size={24} />}
              hasSubmenu
              onClick={() => setTopBarMenuOpen(false)}
            />
            <GlassPopupItem
              text="Sort By"
              summary={SORT_ORDERS[sortOrder]}
              icon={<SymbolIcon symbol={Edit} size={24} />}
              hasSubmenu
              arrowRotated={topBarSubmenuOpen}
              onClick={(e) => {
                const rowRect = e.currentTarget.getBoundingClientRect();
                const panel = e.currentTarget.closest("[data-miuix-glass-blur]") as HTMLElement | null;
                setTopBarSubmenuAnchor({
                  top: rowRect.top,
                  left: rowRect.left,
                  right: rowRect.right,
                  width: rowRect.width,
                  height: rowRect.height,
                });
                setTopBarMenuWidth(panel?.offsetWidth ?? 200);
                setTopBarSubmenuOpen(true);
              }}
            />
            <GlassPopupItem
              text="Settings"
              icon={<SymbolIcon symbol={Settings} size={24} />}
              onClick={() => setTopBarMenuOpen(false)}
            />
          </GlassTransformPopup>
          <GlassSecondaryPopup
            show={topBarMenuOpen && topBarSubmenuOpen}
            onDismissRequest={() => setTopBarSubmenuOpen(false)}
            anchorRect={topBarSubmenuAnchor}
            minWidth={topBarMenuWidth}
            cornerRadius={cornerRadius}
            material={activeMaterial}
            stroke={activeStroke}
            alpha={alpha}
          >
            <GlassPopupItem
              text="Sort By"
              summary={SORT_ORDERS[sortOrder]}
              icon={<SymbolIcon symbol={Edit} size={24} />}
              hasSubmenu
              arrowRotated
              onClick={() => setTopBarSubmenuOpen(false)}
            />
            <GlassPopupDivider />
            {SORT_ORDERS.map((opt, pos) => (
              <GlassPopupItem
                key={opt}
                text={opt}
                selected={pos === sortOrder}
                onClick={() => {
                  setSortOrder(pos);
                  setTopBarSubmenuOpen(false);
                }}
              />
            ))}
            <GlassPopupDivider />
            <GlassPopupItem
              text="Reverted"
              selected={sortReverted}
              onClick={() => setSortReverted((v) => !v)}
            />
          </GlassSecondaryPopup>
        </div>
      </div>,
    );
    return () => {
      onTopBarActionsChange(undefined);
    };
  }, [
    topBarMenuOpen,
    topBarSubmenuOpen,
    topBarSubmenuAnchor,
    topBarMenuWidth,
    sortOrder,
    sortReverted,
    cornerRadius,
    activeMaterial,
    activeStroke,
    alpha,
    onTopBarActionsChange,
  ]);

  useEffect(() => {
    if (!onTopBarBottomContentChange) return;
    if (tabsInTopBar) {
      onTopBarBottomContentChange(
        <div className="pt-[6px] pb-[4px]">
          {tabRows(topBarTabRowCount, true)}
        </div>,
      );
    } else {
      onTopBarBottomContentChange(null);
    }
    return () => {
      onTopBarBottomContentChange(null);
    };
  }, [
    tabsInTopBar,
    topBarTabRowCount,
    primaryTab,
    neutralTab,
    segmentedTab,
    scrollableTab,
    activeMaterial,
    activeStroke,
    alpha,
    resolvedDark,
    isDynamicColor,
    onTopBarBottomContentChange,
  ]);

  useEffect(() => {
    if (!onBottomBarChange) return;
    const selectedId = GLASS_NAV_ITEMS[navIndex]?.id ?? "home";
    const actionItems: NavigationItem[] = [
      { id: "add", label: "Add", icon: <SymbolIcon symbol={Add} size={24} /> },
      { id: "edit", label: "Edit", icon: <SymbolIcon symbol={Edit} size={24} /> },
      { id: "more", label: "More", icon: <SymbolIcon symbol={More} size={24} /> },
    ];
    onBottomBarChange(
      <>
        <GlassNavigationBar
          visible={!showActionBar}
          items={GLASS_NAV_ITEMS}
          selectedId={selectedId}
          material={activeMaterial}
          stroke={activeStroke}
          alpha={alpha}
          onSelect={(id) => {
            const idx = GLASS_NAV_ITEMS.findIndex((item) => item.id === id);
            if (idx >= 0) {
              setNavIndex(idx);
              setNavigationBarSearchButton(idx === 0 || idx === 2);
            }
          }}
          trailingAction={
            navigationBarSearchButton ? (
              <GlassIconButton
                onClick={() => setSearchExpanded(true)}
                aria-label="Search"
                size={GlassNavigationBarDefaults.Height}
                material={activeMaterial}
                stroke={activeStroke}
                surfaceAlpha={alpha}
              >
                <SymbolIcon symbol={Search} size={28} />
              </GlassIconButton>
            ) : null
          }
        />
        <GlassActionBar
          items={actionItems}
          onAction={() => {}}
          visible={showActionBar}
          enterDelayMillis={100}
          material={activeMaterial}
          stroke={activeStroke}
          alpha={alpha}
        />
      </>,
    );
    return () => {
      onBottomBarChange(null);
    };
  }, [navIndex, navigationBarSearchButton, showActionBar, activeMaterial, activeStroke, alpha, onBottomBarChange]);

  return (
    <div ref={rootRef} className="relative min-h-full pb-6">
      {wallpaper ? (
        <img
          src={blurTestImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover"
        />
      ) : null}
      <div className="relative z-10">

      {onBack ? (
        <div className="mx-3 flex items-center gap-2">
          <GlassIconButton onClick={onBack} aria-label="Back">
            <SymbolIcon symbol={ChevronBackward} size={28} />
          </GlassIconButton>
          <Text text="Glass Component" variant="title3" fontWeight={600} />
        </div>
      ) : null}

      {!tabsInTopBar ? (
        <>
          <SmallTitle text="TabRow" />
          <div className="mx-3 mb-3">{tabRows(4, false)}</div>
        </>
      ) : null}

      <SmallTitle text="Popup" />
      <Card className="mx-3 mb-3">
        <div className="flex w-full items-center justify-between px-4 py-3">
          {ALIGNED_POPUP_LABELS.map((label, index) => (
            <div key={label} className="relative inline-flex">
              <GlassIconButton
                onClick={() => setAlignedPopupIndex((prev) => (prev === index ? -1 : index))}
                aria-label={label}
                surfaceAlpha={0}
                style={{
                  ...(alignedPopupIndex === index
                    ? { visibility: "hidden", pointerEvents: "none" }
                    : undefined),
                }}
              >
                <SymbolIcon symbol={More} size={28} />
              </GlassIconButton>
              <GlassTransformPopup
                show={alignedPopupIndex === index}
                onDismissRequest={() => setAlignedPopupIndex(-1)}
                align={index === 0 ? "start" : index === 1 ? "center" : "end"}
                cornerRadius={cornerRadius}
                material={activeMaterial}
                stroke={activeStroke}
                alpha={alpha}
                anchorContent={<SymbolIcon symbol={More} size={28} />}
              >
                {SORT_ORDERS.map((opt, pos) => (
                  <GlassPopupItem
                    key={opt}
                    text={opt}
                    selected={pos === sortOrder}
                    onClick={() => {
                      setSortOrder(pos);
                      setAlignedPopupIndex(-1);
                    }}
                  />
                ))}
              </GlassTransformPopup>
            </div>
          ))}
        </div>
      </Card>

      <SmallTitle text="Dropdown" />
      <Card className="mx-3 mb-3">
        <GlassDropdownPreference
          title="Bluetooth Stack Log"
          summary="Select a Bluetooth logging level"
          items={LOG_LEVELS}
          selectedIndex={logLevel}
          onSelectedIndexChange={setLogLevel}
          cornerRadius={cornerRadius}
          material={activeMaterial}
          stroke={activeStroke}
          alpha={alpha}
        />
        <GlassDropdownPreference
          title="Scrollable Dropdown"
          summary="Scroll through a long list of options"
          items={LONG_DROPDOWN_ITEMS}
          selectedIndex={longDropdownIndex}
          onSelectedIndexChange={setLongDropdownIndex}
          cornerRadius={cornerRadius}
          material={activeMaterial}
          stroke={activeStroke}
          alpha={alpha}
        />
        <GlassDropdownPreference
          title="Grouped Dropdown"
          summary="Multiple option groups with dividers"
          entries={[
            {
              items: LOG_LEVELS.map((text, idx) => ({
                text,
                selected: groupedLogLevel === idx,
                onClick: () => setGroupedLogLevel(idx),
              })),
            },
            {
              items: ["Plain", "Threadtime"].map((text, idx) => ({
                text,
                selected: groupedLogFormat === idx,
                onClick: () => setGroupedLogFormat(idx),
              })),
            },
          ]}
          collapseOnSelection={false}
          cornerRadius={cornerRadius}
          material={activeMaterial}
          stroke={activeStroke}
          alpha={alpha}
        />
      </Card>

      <SmallTitle text="Layout" />
      <Card className="mx-3 mb-3">
        <SwitchPreference
          title="TopAppBar Progressive Blur"
          checked={topAppBarProgressiveBlur}
          onCheckedChange={setTopAppBarProgressiveBlur}
        />
        <SwitchPreference
          title="NavigationBar Search Button"
          checked={navigationBarSearchButton}
          onCheckedChange={setNavigationBarSearchButton}
        />
        <SwitchPreference
          title="ActionBar"
          checked={showActionBar}
          onCheckedChange={setShowActionBar}
        />
        <GlassDropdownPreference
          title="TabRow Placement"
          items={TAB_ROW_PLACEMENTS}
          selectedIndex={tabRowPlacement}
          onSelectedIndexChange={setTabRowPlacement}
          cornerRadius={cornerRadius}
          material={activeMaterial}
          stroke={activeStroke}
          alpha={alpha}
        />
        {tabsInTopBar ? (
          <GlassDropdownPreference
            title="TopAppBar TabRow Count"
            items={TOP_BAR_TAB_ROW_COUNTS}
            selectedIndex={topBarTabRowCount - 1}
            onSelectedIndexChange={(i) => setTopBarTabRowCount(i + 1)}
            cornerRadius={cornerRadius}
            material={activeMaterial}
            stroke={activeStroke}
            alpha={alpha}
          />
        ) : null}
      </Card>

      <SmallTitle text="Material" />
      <Card className="mx-3 mb-3">
        <GlassDropdownPreference
          title="Material"
          items={[...GLASS_MATERIAL_NAMES]}
          selectedIndex={materialIndex}
          onSelectedIndexChange={setMaterialIndex}
          cornerRadius={cornerRadius}
          material={activeMaterial}
          stroke={activeStroke}
          alpha={alpha}
        />
        <GlassDropdownPreference
          title="Bloom Stroke"
          items={[...GLASS_STROKE_NAMES]}
          selectedIndex={strokeIndex}
          onSelectedIndexChange={setStrokeIndex}
          cornerRadius={cornerRadius}
          material={activeMaterial}
          stroke={activeStroke}
          alpha={alpha}
        />
        <SwitchPreference
          title="Wallpaper"
          checked={wallpaper}
          onCheckedChange={setWallpaper}
        />
        <ArrowPreference
          title="GlassDialog"
          summary="Dialog with a glass backdrop"
          holdDownState={showDialog}
          onClick={() => setShowDialog(true)}
        />
        <ArrowPreference
          title="GlassBottomSheet"
          summary="Sheet with a glass backdrop"
          holdDownState={showSheet}
          onClick={() => setShowSheet(true)}
        />
        <ArrowPreference
          title="Half GlassBottomSheet"
          summary="Half-height sheet with a glass backdrop"
          holdDownState={showHalfSheet}
          onClick={() => setShowHalfSheet(true)}
        />
        <div className="px-4">
          <HorizontalDivider />
        </div>
        <SliderPreference
          title="Corner Radius"
          valueText={`${Math.round(cornerRadius)}`}
          value={cornerRadius / 64}
          min={0}
          max={1}
          onValueChange={(v) => setCornerRadius(v * 64)}
          insideMargin="16px 16px 0px 16px"
        />
        <SliderPreference
          title="Corner Smoothing"
          valueText={`${Math.round(smoothing * 100) / 100}`}
          value={smoothing}
          min={0}
          max={1}
          onValueChange={setSmoothing}
          insideMargin="16px 16px 0px 16px"
        />
        <SliderPreference
          title="Alpha"
          valueText={`${Math.round(alpha * 100) / 100}`}
          value={alpha}
          min={0}
          max={1}
          onValueChange={setAlpha}
        />
      </Card>

      <GlassDialogDemo
        show={showDialog}
        cornerRadius={cornerRadius}
        material={activeMaterial}
        stroke={activeStroke}
        alpha={alpha}
        onDismissRequest={() => setShowDialog(false)}
      />

      <GlassBottomSheetDemo
        show={showSheet}
        cornerRadius={cornerRadius}
        material={activeMaterial}
        stroke={activeStroke}
        alpha={alpha}
        onDismissRequest={() => setShowSheet(false)}
      />

      <GlassHalfBottomSheetDemo
        show={showHalfSheet}
        cornerRadius={cornerRadius}
        material={activeMaterial}
        stroke={activeStroke}
        alpha={alpha}
        onDismissRequest={() => setShowHalfSheet(false)}
      />

      <GlassSearchOverlay
        expanded={searchExpanded}
        show={searchExpanded}
        query={searchQuery}
        onQueryChange={setSearchQuery}
        onDismissRequest={() => setSearchExpanded(false)}
        container={paneEl}
        placeholder="Search..."
      >
        <div className="p-4">
          <Text
            text={searchQuery ? `Results for "${searchQuery}"` : "Type to search..."}
            variant="body2"
            color="var(--miuix-on-surface-variant-summary)"
          />
        </div>
      </GlassSearchOverlay>
      </div>
    </div>
  );
}
