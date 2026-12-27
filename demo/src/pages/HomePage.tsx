import { LoadMorePage, MultiScaffoldTestPage, NavigationTestPage, NestedNavTestPage } from "./NavigationTestPages";
import { BlurPage } from "./BlurPage";
import React, { useEffect, useMemo, useState } from "react";
import {
  Edit,
  Email,
  Favorites,
  HomeScreen,
  Info,
  Messages,
  Refresh,
  Settings,
  Tune,
} from "miuix-web/icons";
import {
  AccelerateEasing,
  ArrowPreference,
  Badge,
  BadgedBox,
  BasicComponent,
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
  folmeSpring,
  GlassDialog,
  type GlassMaterialVariant,
  HorizontalDivider,
  Hsv,
  Icon,
  IconButton,
  InfiniteProgressIndicator,
  InputField,
  LinearProgressIndicator,
  NavDisplay,
  type NavDisplayProps,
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
  PullToRefresh,
  RadioButtonPreference,
  RangeSlider,
  RangeSliderPreference,
  RichTooltipBox,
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
  | "expansionDetail"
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
  expansionDetail: "Navigation test",
  multiScaffoldTest: "Multi-Scaffold Test",
  nestedNavTest: "Nested Navigation",
  overscrollLoadMoreTest: "Overscroll + Load More",
};

export function HomePage({
  onSubRouteChange,
  navigationOptions,
  sidebarRef,
}: {
  sidebarRef: React.Ref<(route: "main" | "preferences" | "glass") => void>;
  navigationOptions: Pick<NavDisplayProps<DemoRoute>, "transition" | "enableCornerClip" | "dimAmount" | "blockInputDuringTransition" | "enableSwipeBack">;
  onSubRouteChange?: (
    sub: {
      route: DemoRoute;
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
    } | null,
  ) => void;
}) {
  const nav = useNavController<DemoRoute>("main");
  React.useImperativeHandle(sidebarRef, () => (route: "main" | "preferences" | "glass") => {
    if (nav.current === route) return;
    if (route === "main") nav.popToRoot();
    else nav.push(route);
  }, [nav]);
  const nestedNav = useNavController<number>(1);
  const goBack = React.useCallback(() => {
    if (nav.current === "nestedNavTest" && nestedNav.canPop) nestedNav.pop();
    else nav.pop();
  }, [nav, nestedNav]);
  const snackbar = useSnackbarHostState();
  const [pullRefreshSignal, setPullRefreshSignal] = useState(0);
  const [glassActions, setGlassActions] = useState<React.ReactNode>(undefined);
  const [glassBottomContent, setGlassBottomContent] = useState<React.ReactNode>(null);
  const [glassProgressiveBlur, setGlassProgressiveBlur] = useState(true);
  const [glassTopBarProps, setGlassTopBarProps] = useState<{
    material?: GlassMaterialVariant;
    stroke?: string | null;
    alpha: number;
  } | null>(null);
  const [glassBottomBar, setGlassBottomBar] = useState<React.ReactNode>(null);
  const [glassSearchExpanded, setGlassSearchExpanded] = useState(false);

  useEffect(() => {
    if (nav.current === "main") {
      onSubRouteChange?.(null);
    } else {
      onSubRouteChange?.({
        route: nav.current,
        title: nav.current === "navigationTest" || nav.current === "expansionDetail"
          ? `Navigate Test ${nav.backStack.filter(key => key === "navigationTest" || key === "expansionDetail").length}`
          : ROUTE_TITLES[nav.current],
        onBack: goBack,
        actions:
          nav.current === "pullToRefresh" ? (
            <IconButton
              onClick={() => setPullRefreshSignal((s) => s + 1)}
              aria-label="Refresh"
            >
              <SymbolIcon symbol={Refresh} size={24} />
            </IconButton>
          ) : nav.current === "glass" ? (
            glassActions
          ) : undefined,
        bottomContent: nav.current === "glass" ? glassBottomContent : undefined,
        progressiveBlur: nav.current === "glass" ? glassProgressiveBlur : undefined,
        topBarGlassProps: nav.current === "glass" ? glassTopBarProps : undefined,
        bottomBar: nav.current === "glass" ? glassBottomBar : undefined,
        searchExpanded: nav.current === "glass" ? glassSearchExpanded : false,
      });
    }
  }, [
    nav.current,
    goBack,
    glassActions,
    glassBottomContent,
    glassProgressiveBlur,
    glassTopBarProps,
    glassBottomBar,
    glassSearchExpanded,
    onSubRouteChange,
    nav,
  ]);

  // Inline MainPage section states
  const [searchQuery, setSearchQuery] = useState("");
  const [searchExpanded, setSearchExpanded] = useState(false);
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
  const [showLongPressDialog, setShowLongPressDialog] = useState(false);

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


  return (
    <div className="relative">
      <NavDisplay
        restoreScroll
        controller={nav}
        {...navigationOptions}
        enableEscapeBack
        onBack={goBack}
        entryProvider={(route) => {
          switch (route) {
            case "glass":
              return (
                <GlassPage
                  onTopBarActionsChange={setGlassActions}
                  onTopBarBottomContentChange={setGlassBottomContent}
                  onTopBarProgressiveBlurChange={setGlassProgressiveBlur}
                  onTopBarGlassPropsChange={setGlassTopBarProps}
                  onBottomBarChange={setGlassBottomBar}
                  onSearchExpandedChange={setGlassSearchExpanded}
                />
              );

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
            case "progressiveBlur":
              return <BlurPage key={route} kind={route} />;

            case "expansionDetail":
            case "navigationTest": {
              const render = () => <NavigationTestPage
                push={() => nav.push("navigationTest")}
                expand={source => nav.push("expansionDetail", source)}
                popAll={() => nav.popUntil(key => key !== "navigationTest" && key !== "expansionDetail")}
              />;
              return route === "expansionDetail" ? { key: route, transition: "Expansion", render } : render();
            }
            case "multiScaffoldTest":
              return <MultiScaffoldTestPage />;
            case "nestedNavTest":
              return <NestedNavTestPage inner={nestedNav} pushOuter={() => nav.push("navigationTest")} />;
            case "overscrollLoadMoreTest":
              return <LoadMorePage />;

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
              const searchSuggestions = [
                "Suggestion 0",
                "Suggestion 1",
                "Suggestion 2",
                "Suggestion 3",
              ];

              return (
                <div className="pb-3">
                  {/* 1. SearchBar */}
                  <SmallTitle text="SearchBar" />
                  <SearchBar
                    className="mb-3"
                    expanded={searchExpanded}
                    onExpandedChange={setSearchExpanded}
                    inputField={
                      <InputField
                        query={searchQuery}
                        onQueryChange={setSearchQuery}
                        onSearch={() => setSearchExpanded(false)}
                        expanded={searchExpanded}
                        onExpandedChange={setSearchExpanded}
                        label="Search"
                      />
                    }
                    outsideEndAction={
                      <button
                        type="button"
                        onClick={() => {
                          setSearchExpanded(false);
                          setSearchQuery("");
                        }}
                        className="cursor-pointer pr-3 text-[17px] font-bold text-[var(--miuix-primary)]"
                      >
                        Cancel
                      </button>
                    }
                  >
                    <div className="flex flex-col">
                      {searchSuggestions.map((resultText) => (
                        <BasicComponent
                          key={resultText}
                          title={resultText}
                          onClick={() => {
                            setSearchQuery(resultText);
                            setSearchExpanded(false);
                          }}
                        />
                      ))}
                    </div>
                  </SearchBar>

                  {/* 2. Basic Component */}
                  <SmallTitle text="Basic Component" />
                  <Card className="mx-3 mb-3">
                    <BasicComponent
                      title="Title"
                      summary="Summary"
                      startAction={<Text text="Start" variant="main" />}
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
                          variant="main"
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
                      singleLine
                      useLabelAsPlaceholder
                    />
                  </div>

                  {/* 9. ProgressIndicator */}
                  <SmallTitle text="ProgressIndicator" />
                  <div className="mx-[15px] mb-3 space-y-3">
                    <AnimatedProgress indicator={LinearProgressIndicator} />
                    {progressValues.map((val, idx) => (
                      <LinearProgressIndicator key={idx} progress={val} />
                    ))}
                  </div>
                  <div className="mx-3 mb-3 flex flex-wrap items-center justify-evenly gap-3">
                    <AnimatedProgress indicator={CircularProgressIndicator} />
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
                    <TooltipBox tooltip={<PlainTooltip>Edit</PlainTooltip>}>
                      <IconButton aria-label="Edit">
                        <SymbolIcon symbol={Edit} size={22} />
                      </IconButton>
                    </TooltipBox>
                    <RichTooltipBox
                      title="Rich tooltip"
                      text="Rich tooltips show a title, supporting text, and an optional action. Move onto the tooltip to use the action, or tap outside to dismiss."
                      actionText="Got it"
                    >
                      <IconButton aria-label="Rich tooltip">
                        <SymbolIcon symbol={Info} size={22} />
                      </IconButton>
                    </RichTooltipBox>
                  </Card>

                  {/* 12. Badge */}
                  <SmallTitle text="Badge" />
                  <Card className="mx-3 mb-3 p-3 flex flex-wrap items-center justify-evenly gap-4">
                    <BadgedBox badge={<Badge />}>
                      <Icon symbol={Messages} size={28} />
                    </BadgedBox>
                    <BadgedBox badge={<Badge>8</Badge>}>
                      <Icon symbol={Email} size={28} />
                    </BadgedBox>
                    <BadgedBox badge={<Badge>99+</Badge>}>
                      <Icon symbol={Settings} size={28} />
                    </BadgedBox>
                    <BadgedBox badge={<Badge>5</Badge>}>
                      <Icon symbol={Favorites} size={28} />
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
                  <Card className="mx-3">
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

function AnimatedProgress({ indicator: Indicator }: { indicator: React.ComponentType<{ progress: number }> }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame: number;
    const tick = (now: number) => {
      setProgress(1 - Math.abs((now % 2000) / 1000 - 1));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <Indicator progress={progress} />;
}
