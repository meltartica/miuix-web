import React, { useState } from "react";
import {
  ArrowPreference,
  Badge,
  BadgedBox,
  BasicComponent,
  BreadcrumbBar,
  Button,
  Card,
  Checkbox,
  CheckboxPreference,
  CircularProgressIndicator,
  ColorPalette,
  ColorPicker,
  FloatingActionButton,
  FloatingNavigationBar,
  FloatingToolbar,
  GlassActionBar,
  GlassBottomSheet,
  GlassCard,
  GlassDialog,
  GlassDropdownPreference,
  GlassFloatingActionButton,
  GlassFloatingToolbar,
  GlassIconButton,
  GlassNavigationBar,
  GlassPopup,
  GlassPopupDivider,
  GlassPopupItem,
  GlassSearchOverlay,
  GlassSegmentedTabRow,
  GlassTabRow,
  GlassTextField,
  GlassTopAppBar,
  HorizontalDivider,
  IconButton,
  InfiniteProgressIndicator,
  InputField,
  LinearProgressIndicator,
  ListPopup,
  NavDisplay,
  NavigationBar,
  NavigationRail,
  NavTransitions,
  NumberPicker,
  OverlayBottomSheet,
  OverlayDialog,
  OverlayDropdownMenu,
  OverlayDropdownPreference,
  OverlayIconDropdownMenu,
  OverlaySpinnerPreference,
  PullToRefresh,
  RadioButton,
  RadioButtonPreference,
  RangeSlider,
  RangeSliderPreference,
  SearchBar,
  Slider,
  SliderPreference,
  SmallTitle,
  Switch,
  SwitchPreference,
  SymbolIcon,
  SymbolWeights,
  TabRow,
  TabRowWithContour,
  Text,
  TextButton,
  TextField,
  TooltipBox,
  TopAppBar,
  useNavController,
} from "miuix-web";
import {
  Add,
  Delete,
  Edit,
  Favorites,
  HomeScreen,
  More,
  Photos,
  Search,
  Settings,
} from "miuix-web/icons";

export function LiveDemo({
  id,
  onToast,
}: {
  id: string;
  onToast: (msg: string) => void;
}) {
  const [sw, setSw] = useState(true);
  const [sw2, setSw2] = useState(false);
  const [chk, setChk] = useState(true);
  const [chk2, setChk2] = useState(false);
  const [radio, setRadio] = useState(0);
  const [btnCount1, setBtnCount1] = useState(0);
  const [btnCount2, setBtnCount2] = useState(0);
  const [slider, setSlider] = useState(50);
  const [range, setRange] = useState<[number, number]>([20, 80]);
  const [previewsEnabled, setPreviewsEnabled] = useState(true);
  const [text, setText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [tab, setTab] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);
  const [dropdownIdx, setDropdownIdx] = useState(0);
  const [spinnerIdx, setSpinnerIdx] = useState(1);
  const [num, setNum] = useState(12);
  const [color, setColor] = useState("#3482FF");
  const [actionBarVisible, setActionBarVisible] = useState(true);
  const [weight, setWeight] = useState<number>(SymbolWeights.Regular);
  const [navId, setNavId] = useState("home");
  const [navId2, setNavId2] = useState("home");
  const [railExpanded, setRailExpanded] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshCount, setRefreshCount] = useState(0);
  const nav = useNavController<"list" | "detail">("list");

  const sampleNavItems = [
    { id: "home", label: "Home", icon: <SymbolIcon symbol={HomeScreen} size={22} /> },
    { id: "profile", label: "Profile", icon: <SymbolIcon symbol={Favorites} size={22} />, badge: <Badge>8</Badge> },
    { id: "settings", label: "Settings", icon: <SymbolIcon symbol={Settings} size={22} />, badge: <Badge /> },
  ];

  const triggerDemoRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      setRefreshCount((c) => c + 1);
      onToast("Refreshed!");
    }, 900);
  };

  const key = id.toLowerCase();

  switch (key) {
    case "scaffold":
      return (
        <div className="relative flex h-[300px] flex-col overflow-hidden rounded-2xl border border-black/[0.08] bg-[var(--miuix-surface)] dark:border-white/[0.1]">
          <TopAppBar expandable={false} title="SmallTopAppBar" />
          <div className="flex flex-1 items-center justify-center">
            <Text
              text={`Current: ${navId === "home" ? "Home" : navId === "profile" ? "Profile" : "Settings"}`}
              variant="title1"
            />
          </div>
          <div className="absolute right-4 bottom-20">
            <FloatingActionButton aria-label="Add" onClick={() => onToast("FAB clicked")}>
              <SymbolIcon symbol={Add} size={22} color="var(--miuix-on-primary)" />
            </FloatingActionButton>
          </div>
          <NavigationBar
            placement="inline"
            items={sampleNavItems}
            selectedId={navId}
            onSelect={setNavId}
          />
        </div>
      );

    case "topappbar":
      return (
        <div className="h-[240px] overflow-y-auto rounded-2xl border border-black/[0.08] bg-[var(--miuix-surface)] dark:border-white/[0.1]">
          <TopAppBar title="TopAppBar" subtitle="Scroll to collapse" />
          <div className="space-y-2 p-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <Card key={n} className="p-3.5">
                <Text text={`List item ${n}`} variant="body2" />
              </Card>
            ))}
          </div>
        </div>
      );

    case "glasstopappbar":
      return (
        <div className="h-[240px] overflow-y-auto rounded-2xl bg-gradient-to-br from-[#3482FF]/25 via-[#6B5CE7]/20 to-[#FF6B9D]/20">
          <GlassTopAppBar title="GlassTopAppBar" progressiveBlur />
          <div className="space-y-2 p-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <GlassCard key={n} cornerRadius={18} className="p-3.5">
                <Text text={`Glass item ${n}`} variant="body2" />
              </GlassCard>
            ))}
          </div>
        </div>
      );

    case "navigationbar":
      return (
        <div className="grid gap-3 md:grid-cols-2">
          <div className="flex h-[200px] flex-col overflow-hidden rounded-2xl border border-black/[0.08] bg-[var(--miuix-surface)] dark:border-white/[0.1]">
            <div className="flex flex-1 items-center justify-center">
              <Text text={`Current: ${navId}`} variant="subtitle" />
            </div>
            <NavigationBar
              placement="inline"
              items={sampleNavItems}
              selectedId={navId}
              onSelect={setNavId}
            />
          </div>
          <div className="relative flex h-[200px] flex-col overflow-hidden rounded-2xl border border-black/[0.08] bg-[var(--miuix-surface)] dark:border-white/[0.1]">
            <div className="flex flex-1 items-center justify-center">
              <Text text={`Floating: ${navId2}`} variant="subtitle" />
            </div>
            <div className="px-3 pb-3">
              <FloatingNavigationBar
                placement="inline"
                items={sampleNavItems}
                selectedId={navId2}
                onSelect={setNavId2}
              />
            </div>
          </div>
        </div>
      );

    case "navigationrail":
      return (
        <div className="flex h-[280px] overflow-hidden rounded-2xl border border-black/[0.08] bg-[var(--miuix-surface)] dark:border-white/[0.1]">
          <NavigationRail
            items={sampleNavItems}
            selectedId={navId}
            onSelect={setNavId}
            expanded={railExpanded}
            onExpandedChange={setRailExpanded}
            className="h-full border-r border-black/[0.06] dark:border-white/[0.08]"
          />
          <div className="flex flex-1 flex-col items-center justify-center gap-2 p-4">
            <Text text={`Current: ${navId}`} variant="title1" />
            <Button onClick={() => setRailExpanded((e) => !e)}>
              {railExpanded ? "Collapse Rail" : "Expand Rail"}
            </Button>
          </div>
        </div>
      );

    case "glassnavigationrail":
      return (
        <div className="relative flex h-[280px] gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-[#2E6BE6] via-[#5E60CE] to-[#6930C3] p-4">
          <div
            data-miuix-glass-blur="true"
            style={{ width: railExpanded ? 210 : 68 }}
            className="flex h-full shrink-0 flex-col gap-1 rounded-[24px] bg-white/15 p-2 backdrop-blur-xl transition-[width] duration-300"
          >
            {sampleNavItems.map((item) => {
              const active = navId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setNavId(item.id)}
                  className={`flex h-10 cursor-pointer items-center gap-3 rounded-full px-3 text-[13px] font-medium text-white transition-colors ${
                    active ? "bg-white/25" : "hover:bg-white/10"
                  }`}
                >
                  <span className="shrink-0">{item.icon}</span>
                  {railExpanded ? <span className="truncate">{item.label}</span> : null}
                </button>
              );
            })}
          </div>
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-white">
            <Text text={`Selected: ${navId}`} variant="subtitle" color="#fff" />
            <Button onClick={() => setRailExpanded((e) => !e)}>
              {railExpanded ? "Collapse" : "Expand"}
            </Button>
          </div>
        </div>
      );

    case "navexpand":
      return (
        <div className="relative h-[260px] overflow-hidden rounded-2xl border border-black/[0.08] bg-[var(--miuix-surface)] dark:border-white/[0.1]">
          <NavDisplay
            controller={nav}
            transition={NavTransitions.Expansion}
            fullScreen={false}
            entryProvider={(route) =>
              route === "list" ? (
                <div className="space-y-3 p-4">
                  <Text text="Tap a card to expand" variant="footnote1" color="var(--miuix-on-surface-variant-summary)" />
                  <Card>
                    <BasicComponent
                      title="Expand Detail Scene"
                      summary="NavTransitions.Expansion demo"
                      onClick={() => nav.push("detail")}
                    />
                  </Card>
                </div>
              ) : (
                <div className="space-y-3 p-4">
                  <Text text="Expanded Detail" variant="title1" />
                  <Text
                    text="Uses continuous-float NavDisplay with Expansion transition."
                    variant="body2"
                    color="var(--miuix-on-surface-variant-summary)"
                    className="block"
                  />
                  <Button variant="primary" onClick={() => nav.pop()}>
                    Back
                  </Button>
                </div>
              )
            }
          />
        </div>
      );

    case "pulltorefresh":
      return (
        <div className="h-[240px] overflow-y-auto rounded-2xl border border-black/[0.08] bg-[var(--miuix-surface)] dark:border-white/[0.1]">
          <PullToRefresh isRefreshing={refreshing} onRefresh={triggerDemoRefresh}>
            <div className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <Text
                  text={refreshing ? "Refreshing..." : `Refreshed ${refreshCount} time(s)`}
                  variant="body2"
                />
                <Button onClick={triggerDemoRefresh} disabled={refreshing}>
                  Refresh
                </Button>
              </div>
              <Card className="p-3.5">
                <Text text="Pull down on touch or click Refresh above." variant="footnote1" color="var(--miuix-on-surface-variant-summary)" />
              </Card>
            </div>
          </PullToRefresh>
        </div>
      );
    case "button":
      return (
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              onClick={() => setBtnCount1((c) => c + 1)}
              className="inline-flex items-center gap-2"
            >
              <SymbolIcon symbol={Favorites} size={22} />
              <span>{btnCount1 > 0 ? `Button: ${btnCount1}` : "Button"}</span>
            </Button>
            <TextButton
              text={btnCount2 > 0 ? `TextButton: ${btnCount2}` : "TextButton"}
              variant="primary"
              onClick={() => setBtnCount2((c) => c + 1)}
            />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="primary" disabled>
              Disabled Button
            </Button>
            <TextButton text="Disabled TextButton" disabled />
          </div>
        </div>
      );

    case "iconbutton":
      return (
        <div className="flex items-center gap-3">
          <IconButton aria-label="Search" onClick={() => onToast("Search")}>
            <SymbolIcon symbol={Search} size={24} />
          </IconButton>
          <IconButton aria-label="Edit" onClick={() => onToast("Edit")}>
            <SymbolIcon symbol={Edit} size={24} />
          </IconButton>
          <IconButton aria-label="Delete" onClick={() => onToast("Delete")}>
            <SymbolIcon symbol={Delete} size={24} />
          </IconButton>
        </div>
      );

    case "card":
      return (
        <Card className="p-4">
          <Text text="Card Container" variant="subtitle" fontWeight={600} />
          <Text
            text="Grouped content inside a continuous squircle Card."
            variant="footnote1"
            color="var(--miuix-on-surface-variant-summary)"
            className="mt-1 block"
          />
        </Card>
      );

    case "surface":
      return (
        <Card className="p-4">
          <Text text="Surface" variant="subtitle" fontWeight={600} />
          <Text
            text="Base themed container surface using --miuix-surface-container."
            variant="footnote1"
            color="var(--miuix-on-surface-variant-summary)"
            className="mt-1 block"
          />
        </Card>
      );

    case "basiccomponent":
      return (
        <Card>
          <BasicComponent
            title="Title"
            summary="Summary description"
            startAction={<SymbolIcon symbol={Settings} size={22} />}
            endActions={<Text text="Detail" variant="footnote1" color="var(--miuix-on-surface-variant-actions)" />}
            onClick={() => onToast("BasicComponent clicked")}
          />
        </Card>
      );

    case "text":
      return (
        <div className="space-y-1.5">
          <Text text="Title 1" variant="title1" className="block" />
          <Text text="Subtitle" variant="subtitle" className="block" />
          <Text text="Body 1 — standard paragraph copy" variant="body1" className="block" />
          <Text text="Footnote 1 — secondary caption" variant="footnote1" color="var(--miuix-on-surface-variant-summary)" className="block" />
        </div>
      );

    case "smalltitle":
      return (
        <div>
          <SmallTitle text="SmallTitle Section" />
          <Card className="p-4">
            <Text text="Section content goes directly underneath." variant="body2" />
          </Card>
        </div>
      );

    case "divider":
      return (
        <Card className="p-4">
          <Text text="Item above divider" variant="body2" className="block pb-3" />
          <HorizontalDivider />
          <Text text="Item below divider" variant="body2" className="block pt-3" />
        </Card>
      );

    case "switch":
      return (
        <div className="flex items-center justify-center gap-8">
          <Switch checked={sw2} onCheckedChange={setSw2} />
          <Switch checked={sw} onCheckedChange={setSw} />
          <Switch checked={false} onCheckedChange={() => {}} enabled={false} />
          <Switch checked={true} onCheckedChange={() => {}} enabled={false} />
        </div>
      );

    case "checkbox":
      return (
        <div className="flex items-center justify-center gap-8">
          <Checkbox checked={chk2} onCheckedChange={setChk2} />
          <Checkbox checked={chk} onCheckedChange={setChk} />
          <Checkbox checked={false} indeterminate onCheckedChange={() => setChk(!chk)} />
          <Checkbox checked={true} onCheckedChange={() => {}} enabled={false} />
        </div>
      );

    case "radiobutton":
      return (
        <div className="flex items-center justify-center gap-8">
          <RadioButton selected={radio === 0} onClick={() => setRadio(0)} />
          <RadioButton selected={radio === 1} onClick={() => setRadio(1)} />
          <RadioButton selected={false} enabled={false} onClick={() => {}} />
          <RadioButton selected={true} enabled={false} onClick={() => {}} />
        </div>
      );

    case "slider":
      return (
        <div className="w-full space-y-4">
          <Slider value={slider} onValueChange={setSlider} min={0} max={100} />
          <Slider value={70} onValueChange={() => {}} min={0} max={100} enabled={false} />
          <RangeSlider value={range} onValueChange={setRange} min={0} max={100} />
        </div>
      );

    case "numberpicker":
      return (
        <div className="flex justify-center">
          <NumberPicker value={num} onValueChange={setNum} min={0} max={24} />
        </div>
      );

    case "textfield":
      return <TextField value={text} onValueChange={setText} label="Type something..." singleLine />;

    case "glasstextfield":
      return (
        <div className="rounded-2xl bg-gradient-to-br from-[#3482FF]/20 to-[#7C4DFF]/20 p-4">
          <GlassTextField value={text} onValueChange={setText} label="Glass input..." singleLine />
        </div>
      );

    case "searchbar":
      return (
        <SearchBar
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
            {["Suggestion 0", "Suggestion 1", "Suggestion 2"].map((s) => (
              <BasicComponent
                key={s}
                title={s}
                onClick={() => {
                  setSearchQuery(s);
                  setSearchExpanded(false);
                  onToast(`Selected "${s}"`);
                }}
              />
            ))}
          </div>
        </SearchBar>
      );

    case "tabrow":
      return (
        <div className="space-y-3">
          <TabRow tabs={["All", "Active", "Done"]} selectedTabIndex={tab} onTabSelected={setTab} />
          <TabRowWithContour tabs={["Day", "Week", "Month"]} selectedTabIndex={tab} onTabSelected={setTab} />
        </div>
      );

    case "breadcrumbbar":
      return (
        <BreadcrumbBar
          items={[
            { text: "Root" },
            { text: "miuix-web" },
            { text: "docs" },
            { text: "BreadcrumbBar" },
          ]}
          onItemClick={(i) => onToast(`Breadcrumb index ${i}`)}
        />
      );

    case "badge":
      return (
        <div className="flex items-center gap-8 py-1">
          <BadgedBox badge={<Badge />}>
            <SymbolIcon symbol={Photos} size={26} />
          </BadgedBox>
          <BadgedBox badge={<Badge>8</Badge>}>
            <SymbolIcon symbol={Favorites} size={26} />
          </BadgedBox>
          <BadgedBox badge={<Badge>99+</Badge>}>
            <SymbolIcon symbol={Settings} size={26} />
          </BadgedBox>
        </div>
      );

    case "icon":
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-around py-1">
            {[HomeScreen, Search, Favorites, Photos, Settings].map((sym, i) => (
              <SymbolIcon
                key={i}
                symbol={sym}
                size={30}
                weight={weight}
                color={i === 2 ? "var(--miuix-primary)" : "var(--miuix-on-surface)"}
              />
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Text text={`wght ${Math.round(weight)}`} variant="footnote2" className="w-16 shrink-0" />
            <Slider value={weight} onValueChange={setWeight} min={SymbolWeights.Min} max={SymbolWeights.Max} className="flex-1" />
          </div>
        </div>
      );

    case "progressindicator":
      return (
        <div className="space-y-4">
          <LinearProgressIndicator progress={slider / 100} />
          <div className="flex items-center gap-6">
            <CircularProgressIndicator progress={slider / 100} />
            <InfiniteProgressIndicator />
            <Button onClick={() => setSlider((s) => (s + 20) % 120)}>Step +20%</Button>
          </div>
        </div>
      );

    case "snackbar":
      return (
        <Button variant="primary" onClick={() => onToast("Snackbar message displayed!")}>
          Show Snackbar
        </Button>
      );

    case "tooltip":
      return (
        <div className="flex items-center gap-4 py-2">
          <TooltipBox tooltip={<span>Favorite item</span>}>
            <IconButton aria-label="Favorite">
              <SymbolIcon symbol={Favorites} size={24} />
            </IconButton>
          </TooltipBox>
          <Text text="Hover or focus the icon to inspect the tooltip." variant="footnote1" color="var(--miuix-on-surface-variant-summary)" />
        </div>
      );

    case "floatingactionbutton":
      return (
        <div className="flex items-center gap-4">
          <FloatingActionButton aria-label="Add" onClick={() => onToast("FAB clicked")}>
            <SymbolIcon symbol={Add} size={24} />
          </FloatingActionButton>
          <Text text="Primary floating action button" variant="footnote1" color="var(--miuix-on-surface-variant-summary)" />
        </div>
      );

    case "floatingtoolbar":
      return (
        <div className="flex justify-center py-1">
          <FloatingToolbar orientation="horizontal">
            <IconButton aria-label="Edit" onClick={() => onToast("Edit")}>
              <SymbolIcon symbol={Edit} size={22} color="var(--miuix-on-primary)" />
            </IconButton>
            <IconButton aria-label="Delete" onClick={() => onToast("Delete")}>
              <SymbolIcon symbol={Delete} size={22} color="var(--miuix-on-primary)" />
            </IconButton>
            <IconButton aria-label="More" onClick={() => onToast("More")}>
              <SymbolIcon symbol={More} size={22} color="var(--miuix-on-primary)" />
            </IconButton>
          </FloatingToolbar>
        </div>
      );

    case "colorpalette":
      return <ColorPalette color={color} onColorChanged={setColor} />;

    case "colorpicker":
      return <ColorPicker color={color} onColorChanged={setColor} />;

    case "overlaydialog":
    case "windowdialog":
      return (
        <>
          <Button variant="primary" onClick={() => setDialogOpen(true)}>
            Open Dialog
          </Button>
          <OverlayDialog
            show={dialogOpen}
            title="Confirm Action"
            summary="Dialogs use theme tokens and fade their scrim smoothly."
            onDismissRequest={() => setDialogOpen(false)}
          />
        </>
      );

    case "overlaybottomsheet":
    case "windowbottomsheet":
      return (
        <>
          <Button variant="primary" onClick={() => setSheetOpen(true)}>
            Open BottomSheet
          </Button>
          <OverlayBottomSheet
            show={sheetOpen}
            title="Sheet Options"
            onDismissRequest={() => setSheetOpen(false)}
          >
            <div className="space-y-2 p-4">
              <Text text="Drag down or tap outside to dismiss." variant="body2" />
              <Button onClick={() => setSheetOpen(false)}>Close</Button>
            </div>
          </OverlayBottomSheet>
        </>
      );

    case "overlaylistpopup":
    case "windowlistpopup":
    case "overlaycascadinglistpopup":
    case "windowcascadinglistpopup":
      return (
        <div className="relative inline-block">
          <Button variant="primary" onClick={() => setPopupOpen(true)}>
            Open ListPopup
          </Button>
          <ListPopup
            show={popupOpen}
            onDismissRequest={() => setPopupOpen(false)}
            items={[
              { label: "Edit", onClick: () => onToast("Edit clicked") },
              { label: "Duplicate", onClick: () => onToast("Duplicate clicked") },
              { label: "Delete", onClick: () => onToast("Delete clicked") },
            ]}
          />
        </div>
      );

    case "arrowpreference":
      return (
        <Card>
          <ArrowPreference
            title="Theme Settings"
            summary="Colors, blur, and squircles"
            onClick={() => onToast("ArrowPreference clicked")}
          />
        </Card>
      );

    case "switchpreference":
      return (
        <Card>
          <SwitchPreference
            title="Enable Blur Effect"
            summary="Applies translucent backdrop filters"
            checked={sw}
            onCheckedChange={setSw}
          />
        </Card>
      );

    case "checkboxpreference":
      return (
        <Card>
          <CheckboxPreference
            title="Auto-save drafts"
            summary="Save edits automatically"
            checked={chk}
            onCheckedChange={setChk}
          />
        </Card>
      );

    case "radiobuttonpreference":
      return (
        <Card>
          {["Light", "Dark", "System"].map((label, i) => (
            <RadioButtonPreference
              key={label}
              title={label}
              selected={radio === i}
              onClick={() => setRadio(i)}
            />
          ))}
        </Card>
      );

    case "sliderpreference":
      return (
        <Card>
          <SliderPreference
            title="Corner Radius"
            value={slider}
            onValueChange={setSlider}
            min={0}
            max={100}
            valueText={`${Math.round(slider)}%`}
          />
        </Card>
      );

    case "rangesliderpreference":
      return (
        <Card>
          <RangeSliderPreference
            title="Range"
            value={range}
            onValueChange={setRange}
            min={0}
            max={100}
            valueText={`${Math.round(range[0])} – ${Math.round(range[1])}`}
          />
        </Card>
      );

    case "overlaydropdownpreference":
    case "windowdropdownpreference":
      return (
        <Card>
          <OverlayDropdownPreference
            title="Language"
            items={["English", "简体中文", "日本語"]}
            selectedIndex={dropdownIdx}
            onSelectedIndexChange={setDropdownIdx}
          />
        </Card>
      );

    case "overlayspinnerpreference":
    case "windowspinnerpreference":
      return (
        <Card>
          <OverlaySpinnerPreference
            title="Quality"
            items={["Standard", "High", "Lossless"]}
            selectedIndex={spinnerIdx}
            onSelectedIndexChange={setSpinnerIdx}
          />
        </Card>
      );

    case "overlaydropdownmenu":
    case "windowdropdownmenu":
      return (
        <OverlayDropdownMenu
          items={[
            { label: "Option 1", onClick: () => onToast("Option 1") },
            { label: "Option 2", onClick: () => onToast("Option 2") },
          ]}
        >
          <Button variant="primary">Open Menu</Button>
        </OverlayDropdownMenu>
      );

    case "overlayicondropdownmenu":
    case "windowicondropdownmenu":
    case "overlayiconcascadingdropdownmenu":
    case "windowiconcascadingdropdownmenu":
      return (
        <OverlayIconDropdownMenu
          icon={<SymbolIcon symbol={More} size={24} />}
          items={[
            { label: "Sort", onClick: () => onToast("Sort") },
            { label: "Filter", onClick: () => onToast("Filter") },
          ]}
        />
      );

    case "glasscard":
      return (
        <div className="flex flex-col items-center gap-4">
          <GlassCard cornerRadius={24} className="w-full p-4">
            <Text text="GlassCard" variant="subtitle" fontWeight={600} />
            <Text
              text="Continuous squircle clipping with frosted material and edge lighting."
              variant="footnote1"
              color="var(--miuix-on-surface-variant-summary)"
              className="mt-1 block"
            />
          </GlassCard>
          <Button variant="primary" onClick={() => setSheetOpen(true)}>
            Show GlassCards in a sheet
          </Button>
          <GlassBottomSheet
            show={sheetOpen}
            title="Wallpaper"
            progressiveBlur
            onDismissRequest={() => setSheetOpen(false)}
          >
            <div className="space-y-3 p-4 pb-6">
              <GlassCard cornerRadius={20} className="w-full p-4">
                <Text text="Choose from gallery" variant="main" />
              </GlassCard>
              <GlassCard cornerRadius={20} className="w-full">
                <ArrowPreference
                  title="Recent wallpapers"
                  onClick={() => onToast("Recent wallpapers")}
                />
                <SwitchPreference
                  title="Show previews"
                  checked={previewsEnabled}
                  onCheckedChange={setPreviewsEnabled}
                />
              </GlassCard>
            </div>
          </GlassBottomSheet>
        </div>
      );

    case "glassiconbutton":
      return (
        <div className="flex items-center gap-4 rounded-3xl bg-gradient-to-r from-[#2D6CDF] to-[#5B8DEF] p-5">
          <GlassIconButton aria-label="Search" onClick={() => onToast("Search")}>
            <SymbolIcon symbol={Search} size={24} />
          </GlassIconButton>
          <GlassIconButton aria-label="Add" onClick={() => onToast("Add")}>
            <SymbolIcon symbol={Add} size={24} />
          </GlassIconButton>
          <GlassIconButton aria-label="More" onClick={() => onToast("More")}>
            <SymbolIcon symbol={More} size={24} />
          </GlassIconButton>
        </div>
      );

    case "glassfloatingactionbutton":
      return (
        <div className="flex items-center gap-4 rounded-3xl bg-gradient-to-r from-[#2D6CDF] to-[#7C4DFF] p-5">
          <GlassFloatingActionButton aria-label="Add" onClick={() => onToast("Glass FAB")}>
            <SymbolIcon symbol={Add} size={24} />
          </GlassFloatingActionButton>
          <Text text="Floating glass primary action button" variant="footnote1" color="#fff" />
        </div>
      );

    case "glassfloatingtoolbar":
      return (
        <div className="flex justify-center rounded-3xl bg-gradient-to-r from-[#2D6CDF] to-[#7C4DFF] p-5">
          <GlassFloatingToolbar orientation="horizontal" cornerRadius={20}>
            <IconButton aria-label="Edit" onClick={() => onToast("Edit")}>
              <SymbolIcon symbol={Edit} size={22} />
            </IconButton>
            <IconButton aria-label="Delete" onClick={() => onToast("Delete")}>
              <SymbolIcon symbol={Delete} size={22} />
            </IconButton>
            <IconButton aria-label="More" onClick={() => onToast("More")}>
              <SymbolIcon symbol={More} size={22} />
            </IconButton>
          </GlassFloatingToolbar>
        </div>
      );

    case "glassnavigationbar":
      return (
        <div className="rounded-3xl bg-gradient-to-br from-[#2E6BE6] via-[#5E60CE] to-[#6930C3] p-5">
          <GlassNavigationBar
            placement="inline"
            items={sampleNavItems}
            selectedId={navId}
            onSelect={setNavId}
          />
        </div>
      );

    case "glassactionbar":
      return (
        <div className="space-y-3 rounded-3xl bg-gradient-to-br from-[#2E6BE6] via-[#5E60CE] to-[#6930C3] p-5">
          <div className="flex justify-center">
            <Button onClick={() => setActionBarVisible((v) => !v)}>
              {actionBarVisible ? "Hide ActionBar" : "Show ActionBar"}
            </Button>
          </div>
          <GlassActionBar
            visible={actionBarVisible}
            style={{ paddingBottom: 0 }}
            items={[
              { id: "add", label: "Add", icon: <SymbolIcon symbol={Add} size={22} /> },
              { id: "edit", label: "Edit", icon: <SymbolIcon symbol={Edit} size={22} /> },
              { id: "more", label: "More", icon: <SymbolIcon symbol={More} size={22} /> },
            ]}
            onAction={(i) => onToast(`Action index ${i}`)}
          />
        </div>
      );

    case "glasstabrow":
      return (
        <div className="space-y-3 rounded-3xl bg-gradient-to-br from-[#3482FF]/20 to-[#7C4DFF]/20 p-4">
          <GlassTabRow tabs={["Overview", "API", "Examples"]} selectedTabIndex={tab} onTabSelected={setTab} />
          <GlassSegmentedTabRow tabs={["All", "Basic", "Glass"]} selectedTabIndex={tab} onTabSelected={setTab} />
        </div>
      );

    case "glasssearchoverlay":
      return (
        <>
          <Button variant="primary" onClick={() => setSearchExpanded(true)}>
            Open GlassSearchOverlay
          </Button>
          <GlassSearchOverlay
            show={searchExpanded}
            query={searchQuery}
            onQueryChange={setSearchQuery}
            onDismissRequest={() => setSearchExpanded(false)}
            label="Search demo"
          >
            <div className="p-4">
              <Card className="p-4">
                <Text
                  text={searchQuery ? `Query: "${searchQuery}"` : "Type anything to test live state."}
                  variant="body2"
                />
              </Card>
            </div>
          </GlassSearchOverlay>
        </>
      );

    case "glassdialog":
      return (
        <>
          <Button variant="primary" onClick={() => setDialogOpen(true)}>
            Open GlassDialog
          </Button>
          <GlassDialog
            show={dialogOpen}
            title="Glass Dialog"
            summary="Translucent modal with edge stroke and spring motion."
            onDismissRequest={() => setDialogOpen(false)}
            dismissText="Close"
          />
        </>
      );

    case "glassbottomsheet":
      return (
        <>
          <Button variant="primary" onClick={() => setSheetOpen(true)}>
            Open GlassBottomSheet
          </Button>
          <GlassBottomSheet
            show={sheetOpen}
            title="Glass Sheet"
            progressiveBlur
            onDismissRequest={() => setSheetOpen(false)}
          >
            <div className="space-y-2 p-4">
              <Text text="Tuned 20dp/18dp progressive header blur band." variant="body2" />
              <Button onClick={() => setSheetOpen(false)}>Close</Button>
            </div>
          </GlassBottomSheet>
        </>
      );

    case "glassdropdownpreference":
      return (
        <Card>
          <GlassDropdownPreference
            title="Material"
            items={["Thin", "Regular", "Thick"]}
            selectedIndex={dropdownIdx}
            onSelectedIndexChange={setDropdownIdx}
          />
        </Card>
      );

    case "glasspopup":
    case "glasssecondarypopup":
    case "glasstransformpopup":
    case "glassdropdownpopup":
      return (
        <div className="relative inline-block">
          <Button variant="primary" onClick={() => setPopupOpen(true)}>
            Open GlassPopup
          </Button>
          <GlassPopup open={popupOpen} onDismissRequest={() => setPopupOpen(false)}>
            <GlassPopupItem
              text="Edit"
              onClick={() => {
                setPopupOpen(false);
                onToast("Edit");
              }}
            />
            <GlassPopupDivider />
            <GlassPopupItem
              text="Delete"
              onClick={() => {
                setPopupOpen(false);
                onToast("Delete");
              }}
            />
          </GlassPopup>
        </div>
      );

    default:
      return (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Text
            text={`Interactive preview for ${id} — powered by miuix-web.`}
            variant="body2"
            color="var(--miuix-on-surface-variant-summary)"
          />
          <Button variant="primary" onClick={() => onToast(`Demo: ${id}`)}>
            Try Action
          </Button>
        </div>
      );
  }
}
