import React, { useEffect, useMemo, useState } from "react";
import {
  AccelerateEasing,
  ArrowPreference,
  Badge,
  BadgedBox,
  BasicComponent,
  BlurSurface,
  BreadcrumbBar,
  Button,
  ButtonDefaults,
  Card,
  CardDefaults,
  Checkbox,
  CheckboxPreference,
  CircularProgressIndicator,
  ColorPalette,
  ColorPicker,
  DecelerateEasing,
  DesktopWindow,
  folmeSpring,
  GlassDialog,
  HorizontalDivider,
  Hsv,
  Icon,
  IconButton,
  InfiniteProgressIndicator,
  LinearProgressIndicator,
  MiuixIcons,
  NavDisplay,
  NavigationRail,
  NavTransitions,
  NumberPicker,
  OkHsv,
  OkLab,
  OkLch,
  OverlayBottomSheet,
  OverlayCascadingListPopup,
  OverlayDialog,
  OverlayDropdownMenu,
  OverlayDropdownPreference,
  OverlayIconCascadingDropdownMenu,
  OverlayIconDropdownMenu,
  OverlayListPopup,
  OverlaySpinnerPreference,
  PlainTooltip,
  platform,
  ProgressiveBlur,
  PullToRefresh,
  RadioButtonPreference,
  RangeSlider,
  RangeSliderPreference,
  RichTooltipBox,
  Scaffold,
  SearchBar,
  SinOutEasing,
  Slider,
  SliderPreference,
  SmallTitle,
  SnackbarHost,
  Switch,
  SwitchPreference,
  SymbolIcon,
  TabRow,
  TabRowWithContour,
  Text,
  TextButton,
  TextField,
  toHsv,
  toOkLab,
  toOkLch,
  TooltipBox,
  TopAppBar,
  Transforms,
  useNavController,
  useSnackbarHostState,
  VerticalScrollBar,
  WindowBottomSheet,
  WindowCaptionBar,
  WindowCascadingListPopup,
  WindowDialog,
  WindowDropdownMenu,
  WindowDropdownPreference,
  WindowIconCascadingDropdownMenu,
  WindowIconDropdownMenu,
  WindowListPopup,
  WindowSpinnerPreference,
} from "miuix-web";
import {
  BottomSheetPage,
  ColorPalettePage,
  ColorPickerPage,
  DialogPage,
  NumberPickerPage,
  PreferencesPage,
  PullToRefreshPage,
  SliderPage,
  SnackbarPage,
} from "./ComponentPages";
import { GlassPage } from "./GlassPage";

type DemoRoute =
  | "main"
  | "pullToRefresh"
  | "dialog"
  | "bottomSheet"
  | "snackbar"
  | "slider"
  | "colorPicker"
  | "colorPalette"
  | "numberPicker"
  | "preferences"
  | "textureBlur"
  | "foregroundBlur"
  | "progressiveBlur"
  | "glass"
  | "navigationTest"
  | "multiScaffoldTest"
  | "nestedNavTest"
  | "overscrollLoadMoreTest";

const ROUTE_TITLES: Record<DemoRoute, string> = {
  main: "Home",
  pullToRefresh: "PullToRefresh",
  dialog: "Dialog",
  bottomSheet: "BottomSheet",
  snackbar: "Snackbar",
  slider: "Slider",
  colorPicker: "ColorPicker",
  colorPalette: "ColorPalette",
  numberPicker: "NumberPicker",
  preferences: "Preferences",
  textureBlur: "Texture Blur",
  foregroundBlur: "Foreground Blur",
  progressiveBlur: "Progressive Blur",
  glass: "Glass Component",
  navigationTest: "Navigation test",
  multiScaffoldTest: "MultiScaffold Test",
  nestedNavTest: "Nested Navigation Test",
  overscrollLoadMoreTest: "Overscroll + Load More Test",
};

export function HomePage({
  onSubRouteChange,
}: {
  onSubRouteChange?: (
    sub: { title: string; onBack: () => void; actions?: React.ReactNode } | null,
  ) => void;
}) {
  const nav = useNavController<DemoRoute>("main");
  const nestedNav = useNavController<string>("Step 1");
  const snackbar = useSnackbarHostState();
  const [pullRefreshSignal, setPullRefreshSignal] = useState(0);

  useEffect(() => {
    if (nav.current === "main") {
      onSubRouteChange?.(null);
    } else {
      onSubRouteChange?.({
        title: ROUTE_TITLES[nav.current],
        onBack: () => nav.pop(),
        actions:
          nav.current === "pullToRefresh" ? (
            <IconButton
              onClick={() => setPullRefreshSignal((s) => s + 1)}
              aria-label="Refresh"
            >
              <SymbolIcon symbol={MiuixIcons.Refresh} size={24} />
            </IconButton>
          ) : undefined,
      });
    }
  }, [nav.current, onSubRouteChange, nav]);

  // Inline MainPage section states
  const [searchQuery, setSearchQuery] = useState("");
  const [sw1, setSw1] = useState(false);
  const [sw2, setSw2] = useState(true);
  const [chk1, setChk1] = useState(false);
  const [chk2, setChk2] = useState(true);
  const [chkIndeterminate, setChkIndeterminate] = useState<boolean | "indeterminate">("indeterminate");
  const [cancelCount, setCancelCount] = useState(0);
  const [submitCount, setSubmitCount] = useState(0);
  const [radio, setRadio] = useState(0);
  const [tabIdx, setTabIdx] = useState(0);
  const [contourTabIdx, setContourTabIdx] = useState(0);
  const [breadcrumbIdx, setBreadcrumbIdx] = useState(4);
  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");
  const [text3, setText3] = useState("");
  const [text4, setText4] = useState("");
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [showLongPressDialog, setShowLongPressDialog] = useState(false);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const cycle = ((now - start) % 2000) / 1000;
      setAnimatedProgress(cycle <= 1 ? cycle : 2 - cycle);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Pushed ComponentPage states
  const [showOverlayDialog, setShowOverlayDialog] = useState(false);
  const [showWindowDialog, setShowWindowDialog] = useState(false);
  const [showOverlaySheet, setShowOverlaySheet] = useState(false);
  const [showWindowSheet, setShowWindowSheet] = useState(false);
  const [showOverlayListPopup, setShowOverlayListPopup] = useState(false);
  const [showWindowListPopup, setShowWindowListPopup] = useState(false);
  const [showOverlayCascading, setShowOverlayCascading] = useState(false);
  const [showWindowCascading, setShowWindowCascading] = useState(false);

  const [sliderVal, setSliderVal] = useState(40);
  const [rangeVal, setRangeVal] = useState<[number, number]>([20, 75]);
  const [pickerVal, setPickerVal] = useState(2026);
  const [pickedColor, setPickedColor] = useState("#3482FF");

  const [prefDropdown, setPrefDropdown] = useState(0);
  const [prefWinDropdown, setPrefWinDropdown] = useState(1);
  const [prefSpinner, setPrefSpinner] = useState(0);
  const [prefWinSpinner, setPrefWinSpinner] = useState(1);
  const [showMenu1, setShowMenu1] = useState(false);
  const [showMenu2, setShowMenu2] = useState(false);
  const [showMenu3, setShowMenu3] = useState(false);
  const [showMenu4, setShowMenu4] = useState(false);
  const [showMenu5, setShowMenu5] = useState(false);
  const [showMenu6, setShowMenu6] = useState(false);

  const [refreshing, setRefreshing] = useState(false);
  const [refreshCount, setRefreshCount] = useState(0);
  const [railIdx, setRailIdx] = useState(0);
  const [loadMoreItems, setLoadMoreItems] = useState(12);

  const colorSpaces = useMemo(() => {
    const hsv = toHsv(pickedColor);
    const okLab = toOkLab(pickedColor);
    const okLch = toOkLch(pickedColor);
    const okHsvArr = Transforms.colorToOkhsv(pickedColor);
    const okHsv = new OkHsv(okHsvArr[0] * 360, okHsvArr[1] * 100, okHsvArr[2] * 100);
    return {
      hsv: `Hsv(${hsv.h.toFixed(0)}°, ${hsv.s.toFixed(0)}%, ${hsv.v.toFixed(0)}%) -> ${new Hsv(hsv.h, hsv.s, hsv.v).toColor()}`,
      okLab: `OkLab(${okLab.l.toFixed(0)}, ${okLab.a.toFixed(0)}, ${okLab.b.toFixed(0)}) -> ${new OkLab(okLab.l, okLab.a, okLab.b).toColor()}`,
      okLch: `OkLch(${okLch.l.toFixed(0)}, ${okLch.c.toFixed(0)}, ${okLch.h.toFixed(0)}°) -> ${new OkLch(okLch.l, okLch.c, okLch.h).toColor()}`,
      okHsv: `OkHsv(${okHsv.h.toFixed(0)}°, ${okHsv.s.toFixed(0)}%, ${okHsv.v.toFixed(0)}%) -> ${okHsv.toColor()}`,
    };
  }, [pickedColor]);

  const animInfo = useMemo(() => {
    const sp = folmeSpring(0.85, 0.35);
    return `Platform=${platform()}, folmeSpring(k=${sp.stiffness.toFixed(1)}, d=${sp.dampingRatio}), Accel(0.5)=${AccelerateEasing()(0.5).toFixed(2)}, Decel(0.5)=${DecelerateEasing()(0.5).toFixed(2)}, SinOut(0.5)=${SinOutEasing(0.5).toFixed(2)}`;
  }, []);

  const renderSubHeader = (title: string) => (
    <div className="mx-3 mb-2 flex items-center gap-2">
      <IconButton onClick={() => nav.pop()} aria-label="Back">
        <SymbolIcon symbol={MiuixIcons.Back} size={20} />
      </IconButton>
      <Text text={title} variant="title3" fontWeight={600} />
    </div>
  );

  return (
    <div className="relative">
      <NavDisplay
        controller={nav}
        transition={NavTransitions.MiuixDefault}
        entryProvider={(route) => {
          switch (route) {
            case "glass":
              return <GlassPage />;

            case "pullToRefresh":
              return <PullToRefreshPage refreshSignal={pullRefreshSignal} />;

            case "dialog":
              return <DialogPage />;

            case "bottomSheet":
              return <BottomSheetPage />;

            case "snackbar":
              return <SnackbarPage snackbar={snackbar} />;

            case "slider":
              return <SliderPage />;

            case "colorPicker":
              return <ColorPickerPage />;

            case "colorPalette":
              return <ColorPalettePage />;

            case "numberPicker":
              return <NumberPickerPage />;

            case "preferences":
              return <PreferencesPage />;

            case "textureBlur":
            case "foregroundBlur":
              return (
                <div className="pt-1 pb-4 space-y-3">
                  {renderSubHeader(route === "textureBlur" ? "Texture Blur" : "Foreground Blur")}
                  <Card className="mx-3 p-4">
                    <div className="relative h-32 overflow-hidden rounded-[16px] bg-gradient-to-br from-[#3482FF] via-[#8B7DFF] to-[#34C759] p-4 flex items-center justify-center">
                      <BlurSurface blurRadius={18} className="rounded-[14px] px-4 py-3">
                        <Text
                          text={route === "textureBlur" ? "BlurSurface (Backdrop)" : "Foreground BlurSurface"}
                          variant="body1"
                          color="#FFFFFF"
                        />
                      </BlurSurface>
                    </div>
                  </Card>
                </div>
              );

            case "progressiveBlur":
              return (
                <div className="pt-1 pb-4 space-y-3">
                  {renderSubHeader("Progressive Blur")}
                  <Card className="mx-3 p-4">
                    <div className="relative h-32 overflow-hidden rounded-[16px] bg-gradient-to-br from-[#FF9500] via-[#FF2D55] to-[#AF52DE]">
                      <ProgressiveBlur
                        direction="topToBottom"
                        blurRadius={20}
                        className="h-16 w-full flex items-center justify-center"
                      >
                        <Text text="ProgressiveBlur (topToBottom)" variant="body2" color="#FFFFFF" />
                      </ProgressiveBlur>
                    </div>
                  </Card>
                </div>
              );

            case "navigationTest":
              return (
                <div className="pt-1 pb-4 space-y-3">
                  {renderSubHeader("Navigation test")}
                  <Card className="mx-3 p-4 space-y-3">
                    <Text text={`Current stack depth: ${nav.backStack.length}`} variant="body1" />
                    <Text text={animInfo} variant="footnote2" color="var(--miuix-on-surface-variant-summary)" />
                    <div className="flex gap-2">
                      <Button onClick={() => nav.push("nestedNavTest")}>Push Nested</Button>
                      <Button variant="secondary" onClick={() => nav.popToRoot()}>
                        Pop to Root
                      </Button>
                    </div>
                  </Card>
                </div>
              );

            case "multiScaffoldTest":
              return (
                <div className="pt-1 pb-4 space-y-3">
                  {renderSubHeader("MultiScaffold Test")}
                  <Card className="mx-3 overflow-hidden">
                    <DesktopWindow>
                      <WindowCaptionBar title="DesktopWindow + WindowCaptionBar" subtitle="MultiScaffold" />
                      <Scaffold
                        topBar={<TopAppBar title="Nested Scaffold" />}
                        className="min-h-[200px]"
                      >
                        <div className="p-4 flex gap-3 items-start">
                          <NavigationRail
                            items={[
                              { label: "Home", icon: <SymbolIcon symbol={MiuixIcons.Home} size={20} /> },
                              { label: "Tune", icon: <SymbolIcon symbol={MiuixIcons.Tune} size={20} /> },
                            ]}
                            selectedIndex={railIdx}
                            onSelect={setRailIdx}
                          />
                          <Text text={`Nested Scaffold + NavigationRail (${railIdx})`} variant="body2" />
                        </div>
                      </Scaffold>
                    </DesktopWindow>
                  </Card>
                </div>
              );

            case "nestedNavTest":
              return (
                <div className="pt-1 pb-4 space-y-3">
                  {renderSubHeader("Nested Navigation Test")}
                  <Card className="mx-3 p-4 space-y-3">
                    <NavDisplay
                      controller={nestedNav}
                      transition={NavTransitions.Expansion}
                      entryProvider={(step) => (
                        <div className="space-y-3">
                          <Text text={`Nested Entry: ${step}`} variant="headline2" />
                          <div className="flex gap-2">
                            <Button
                              onClick={() =>
                                nestedNav.push(`Step ${nestedNav.backStack.length + 1}`)
                              }
                            >
                              Push Nested Step
                            </Button>
                            {nestedNav.canPop ? (
                              <Button variant="secondary" onClick={() => nestedNav.pop()}>
                                Pop Nested
                              </Button>
                            ) : null}
                          </div>
                        </div>
                      )}
                    />
                  </Card>
                </div>
              );

            case "overscrollLoadMoreTest":
              return (
                <div className="pt-1 pb-4 space-y-3">
                  {renderSubHeader("Overscroll + Load More Test")}
                  <Card className="mx-3">
                    {Array.from({ length: loadMoreItems }, (_, i) => (
                      <BasicComponent key={i} title={`List Item #${i + 1}`} />
                    ))}
                    <div className="p-3 flex justify-center">
                      <Button variant="secondary" onClick={() => setLoadMoreItems((n) => n + 5)}>
                        Load More (+5)
                      </Button>
                    </div>
                  </Card>
                </div>
              );

            case "main":
            default: {
              const contourTabs = ["Tab 1", "Tab 2", "Tab 3", "Tab 4", "Tab 5", "Tab 6"];
              const breadcrumbItems = [
                { path: "/storage/emulated/0", text: "Internal storage" },
                { path: "DataBackup" },
                { path: "apps" },
                { path: "com.tencent.mobileqq" },
                { path: "user_0" },
              ];
              const progressValues: Array<number | null> = [0.0, 0.25, 0.5, 0.75, 1.0, null];

              return (
                <div className="pt-1 pb-3">
                  {/* 1. SearchBar */}
                  <SmallTitle text="SearchBar" />
                  <div className="mb-3">
                    <SearchBar
                      query={searchQuery}
                      onQueryChange={setSearchQuery}
                      placeholder="Search"
                    />
                  </div>

                  {/* 2. Basic Component */}
                  <SmallTitle text="Basic Component" />
                  <Card className="mx-3 mb-3">
                    <BasicComponent
                      title="Title"
                      summary="Summary"
                      startAction={<Text text="Start" variant="body1" />}
                      endActions={
                        <div className="flex items-center gap-2 text-[14px] text-[var(--miuix-on-surface-variant-actions)]">
                          <span>End1</span>
                          <span>End2</span>
                        </div>
                      }
                    />
                    <BasicComponent
                      title="Title"
                      summary="Summary"
                      enabled={false}
                      startAction={
                        <Text
                          text="Start"
                          variant="body1"
                          color="var(--miuix-disabled-on-secondary-variant)"
                        />
                      }
                      endActions={
                        <div className="flex items-center gap-2 text-[14px] text-[var(--miuix-disabled-on-secondary-variant)]">
                          <span>End1</span>
                          <span>End2</span>
                        </div>
                      }
                    />
                  </Card>

                  {/* 3. Switch */}
                  <SmallTitle text="Switch" />
                  <Card className="mx-3 mb-3 p-4 flex items-center justify-between">
                    <Switch checked={sw1} onCheckedChange={setSw1} />
                    <Switch checked={sw2} onCheckedChange={setSw2} />
                    <Switch checked={false} enabled={false} />
                    <Switch checked={true} enabled={false} />
                  </Card>

                  {/* 4. Checkbox */}
                  <SmallTitle text="Checkbox" />
                  <Card className="mx-3 mb-3 p-4 flex items-center justify-between">
                    <Checkbox checked={chk1} onCheckedChange={setChk1} />
                    <Checkbox checked={chk2} onCheckedChange={setChk2} />
                    <Checkbox
                      state={
                        chkIndeterminate === "indeterminate"
                          ? "indeterminate"
                          : chkIndeterminate
                            ? "on"
                            : "off"
                      }
                      onClick={() =>
                        setChkIndeterminate((prev) =>
                          prev === false ? "indeterminate" : prev === "indeterminate" ? true : false,
                        )
                      }
                    />
                    <Checkbox checked={false} enabled={false} />
                    <Checkbox checked={true} enabled={false} />
                    <Checkbox state="indeterminate" enabled={false} />
                  </Card>

                  {/* 5. Button */}
                  <SmallTitle text="Button" />
                  <div className="mx-3 mb-3 grid grid-cols-2 gap-3">
                    <TextButton
                      text={cancelCount === 0 ? "Cancel" : `Click: ${cancelCount}`}
                      onClick={() => setCancelCount((c) => c + 1)}
                    />
                    <TextButton
                      text={submitCount === 0 ? "Submit" : `Click: ${submitCount}`}
                      onClick={() => setSubmitCount((c) => c + 1)}
                      colors={ButtonDefaults.textButtonColorsPrimary()}
                    />
                  </div>
                  <div className="mx-3 mb-3 grid grid-cols-2 gap-3">
                    <TextButton text="Disabled" enabled={false} onClick={() => {}} />
                    <TextButton
                      text="Disabled"
                      enabled={false}
                      onClick={() => {}}
                      colors={ButtonDefaults.textButtonColorsPrimary()}
                    />
                  </div>

                  {/* 6. TabRow */}
                  <SmallTitle text="TabRow" />
                  <div className="mx-3 mb-3">
                    <TabRow
                      tabs={["Tab 1", "Tab 2", "Tab 3"]}
                      selectedTabIndex={tabIdx}
                      onTabSelected={setTabIdx}
                    />
                  </div>
                  <Card className="mx-3 mb-3 p-4">
                    <TabRowWithContour
                      tabs={contourTabs}
                      selectedTabIndex={contourTabIdx}
                      onTabSelected={setContourTabIdx}
                    />
                    <div className="pt-3">
                      <Text text={`Content of ${contourTabs[contourTabIdx]}`} variant="body1" />
                    </div>
                  </Card>

                  {/* 7. BreadcrumbBar */}
                  <SmallTitle text="BreadcrumbBar" />
                  <div className="mx-3 mb-3 space-y-3">
                    <BreadcrumbBar
                      items={breadcrumbItems}
                      highlightIndex={breadcrumbIdx}
                      onItemClick={setBreadcrumbIdx}
                    />
                    <BreadcrumbBar
                      items={breadcrumbItems}
                      enabled={false}
                      onItemClick={() => {}}
                    />
                  </div>

                  {/* 8. TextField */}
                  <SmallTitle text="TextField" />
                  <div className="mx-3 mb-3 space-y-3">
                    <TextField value={text1} onValueChange={setText1} />
                    <TextField value={text2} onValueChange={setText2} label="With title" />
                    <TextField
                      value={text3}
                      onValueChange={(v) => setText3(v.slice(0, 20))}
                      label="State-based (max 20)"
                    />
                    <TextField
                      value={text4}
                      onValueChange={setText4}
                      label="Placeholder & SingleLine"
                      useLabelAsPlaceholder
                    />
                  </div>

                  {/* 9. ProgressIndicator */}
                  <SmallTitle text="ProgressIndicator" />
                  <div className="mx-[15px] mb-3 space-y-3">
                    <LinearProgressIndicator progress={animatedProgress} />
                    {progressValues.map((val, idx) => (
                      <LinearProgressIndicator key={idx} progress={val} />
                    ))}
                  </div>
                  <div className="mx-3 mb-3 flex flex-wrap items-center justify-evenly gap-3">
                    <CircularProgressIndicator progress={animatedProgress} />
                    {progressValues.map((val, idx) => (
                      <CircularProgressIndicator key={idx} progress={val} />
                    ))}
                    <InfiniteProgressIndicator />
                  </div>

                  {/* 10. Card */}
                  <SmallTitle text="Card" />
                  <Card
                    className="mx-3 mb-3 p-4"
                    colors={CardDefaults.defaultColors({ color: "var(--miuix-primary-variant)" })}
                    pressFeedbackType="none"
                  >
                    <Text
                      text="Card"
                      color="var(--miuix-on-primary-variant)"
                      className="text-[19px] font-semibold block"
                    />
                    <Text
                      text="ShowIndication: true"
                      color="var(--miuix-on-primary-variant)"
                      className="text-[17px] font-normal block"
                    />
                  </Card>
                  <div className="mx-3 mb-3 grid grid-cols-2 gap-3">
                    <Card className="p-4" pressFeedbackType="sink" onClick={() => {}}>
                      <Text text="Card" className="text-[18px] font-medium block" />
                      <Text
                        text={"PressFeedback\nType: Sink"}
                        variant="paragraph"
                        color="var(--miuix-on-surface-variant-summary)"
                        className="whitespace-pre-line block"
                      />
                    </Card>
                    <Card className="p-4" pressFeedbackType="tilt" onLongPress={() => {}}>
                      <Text text="Card" className="text-[18px] font-medium block" />
                      <Text
                        text={"PressFeedback\nType: Tilt"}
                        variant="paragraph"
                        color="var(--miuix-on-surface-variant-summary)"
                        className="whitespace-pre-line block"
                      />
                    </Card>
                  </div>
                  <Card
                    className="mx-3 mb-3 p-4"
                    pressFeedbackType="sink"
                    holdDownState={showLongPressDialog}
                    onLongPress={() => setShowLongPressDialog(true)}
                  >
                    <Text text="Card" className="text-[18px] font-medium block" />
                    <Text
                      text="Long press to show dialog"
                      variant="paragraph"
                      color="var(--miuix-on-surface-variant-summary)"
                      className="block"
                    />
                  </Card>
                  <GlassDialog
                    show={showLongPressDialog}
                    title="Long Press Action"
                    summary="Triggered by long pressing the card."
                    onDismissRequest={() => setShowLongPressDialog(false)}
                    dismissText="Cancel"
                    confirmText="Confirm"
                  />

                  {/* 11. Tooltip */}
                  <SmallTitle text="Tooltip" />
                  <Card className="mx-3 mb-3 p-3 flex flex-wrap items-center justify-evenly gap-3">
                    <TooltipBox tooltip={<PlainTooltip text="Edit" />}>
                      <IconButton aria-label="Edit">
                        <SymbolIcon symbol={MiuixIcons.Edit} size={22} />
                      </IconButton>
                    </TooltipBox>
                    <RichTooltipBox
                      title="Rich tooltip"
                      text="Rich tooltips show a title, supporting text, and an optional action. Move onto the tooltip to use the action, or tap outside to dismiss."
                      actionText="Got it"
                    >
                      <IconButton aria-label="Rich tooltip">
                        <SymbolIcon symbol={MiuixIcons.Info} size={22} />
                      </IconButton>
                    </RichTooltipBox>
                  </Card>

                  {/* 12. Badge */}
                  <SmallTitle text="Badge" />
                  <Card className="mx-3 mb-3 p-3 flex flex-wrap items-center justify-evenly gap-4">
                    <BadgedBox badge={<Badge />}>
                      <Icon symbol={MiuixIcons.Messages} size={28} />
                    </BadgedBox>
                    <BadgedBox badge={<Badge>8</Badge>}>
                      <Icon symbol={MiuixIcons.Email} size={28} />
                    </BadgedBox>
                    <BadgedBox badge={<Badge>99+</Badge>}>
                      <Icon symbol={MiuixIcons.Settings} size={28} />
                    </BadgedBox>
                    <BadgedBox badge={<Badge>5</Badge>}>
                      <Icon symbol={MiuixIcons.Favorites} size={28} />
                    </BadgedBox>
                  </Card>

                  {/* 13. miuix-ui Component Pages */}
                  <Card className="mx-3 mb-3">
                    <ArrowPreference title="PullToRefresh" onClick={() => nav.push("pullToRefresh")} />
                    <ArrowPreference title="Dialog" onClick={() => nav.push("dialog")} />
                    <ArrowPreference title="BottomSheet" onClick={() => nav.push("bottomSheet")} />
                    <ArrowPreference title="Snackbar" onClick={() => nav.push("snackbar")} />
                    <ArrowPreference title="Slider" onClick={() => nav.push("slider")} />
                    <ArrowPreference title="ColorPicker" onClick={() => nav.push("colorPicker")} />
                    <ArrowPreference title="ColorPalette" onClick={() => nav.push("colorPalette")} />
                    <ArrowPreference title="NumberPicker" onClick={() => nav.push("numberPicker")} />
                  </Card>

                  {/* 14. miuix-preference */}
                  <SmallTitle text="miuix-preference" />
                  <Card className="mx-3 mb-3">
                    <ArrowPreference title="Preferences" onClick={() => nav.push("preferences")} />
                  </Card>

                  {/* 15. miuix-blur */}
                  <SmallTitle text="miuix-blur" />
                  <Card className="mx-3 mb-3">
                    <ArrowPreference title="Texture Blur" onClick={() => nav.push("textureBlur")} />
                    <ArrowPreference title="Foreground Blur" onClick={() => nav.push("foregroundBlur")} />
                    <ArrowPreference title="Progressive Blur" onClick={() => nav.push("progressiveBlur")} />
                  </Card>

                  {/* 16. miuix-glass */}
                  <SmallTitle text="miuix-glass" />
                  <Card className="mx-3 mb-3">
                    <ArrowPreference title="Glass Component" onClick={() => nav.push("glass")} />
                  </Card>

                  {/* 17. Other */}
                  <SmallTitle text="Other" />
                  <Card className="mx-3 mb-3">
                    <ArrowPreference
                      title="Navigation test"
                      summary="Navigate to a Navigation Page"
                      onClick={() => nav.push("navigationTest")}
                    />
                    <ArrowPreference
                      title="MultiScaffold Test"
                      summary="Navigate to a MultiScaffold Page"
                      onClick={() => nav.push("multiScaffoldTest")}
                    />
                    <ArrowPreference
                      title="Nested Navigation Test"
                      summary="A NavDisplay nested inside an entry"
                      onClick={() => nav.push("nestedNavTest")}
                    />
                    <ArrowPreference
                      title="Overscroll + Load More Test"
                      summary="Fling to the bottom, then fling again"
                      onClick={() => nav.push("overscrollLoadMoreTest")}
                    />
                  </Card>
                </div>
              );
            }
          }
        }}
      />
      <VerticalScrollBar />
      <SnackbarHost state={snackbar} />
    </div>
  );
}
