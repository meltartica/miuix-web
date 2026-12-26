import { PreferenceMenus } from "../components/PreferenceMenus";
import { useWindowMatch } from "../useWindowMatch";
import React, { useMemo, useState } from "react";
import { Close1, Contacts, More, Ok, Settings, Share, Tune } from "miuix-web/icons";
import {
  ArrowPreference,
  BasicComponent,
  Card,
  CheckboxLocation,
  CheckboxPreference,
  ColorPalette,
  ColorPicker,
  ColorSpace,
  GlassDropdownPreference,
  HorizontalDivider,
  IconButton,
  TextButton,
  VerticalDivider,
  NumberPicker,
  OverlayBottomSheet,
  OverlayDialog,
  OverlayDropdownPreference,
  parseCssAlpha,
  parseCssColorToRgb01,
  PullToRefresh,
  RadioButtonPreference,
  RangeSlider,
  RangeSliderPreference,
  Slider,
  SliderPreference,
  SmallTitle,
  type SnackbarHostState,
  SwitchPreference,
  SymbolIcon,
  Text,
  TextField,
  toHsv,
  useMiuixTheme,
  VerticalSlider,
  WindowBottomSheet,
  WindowDialog,
  WindowDropdownPreference,
} from "miuix-web";
import {
  GlassBottomSheetDemo,
  GlassDialogDemo,
  GlassHalfBottomSheetDemo,
} from "../components/GlassDemoComponents";

/* -------------------------------------------------------------------------- */
/* PullToRefreshPage                                                          */
/* -------------------------------------------------------------------------- */
export function PullToRefreshPage({ refreshSignal = 0 }: { refreshSignal?: number }) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [thresholdValue, setThresholdValue] = useState(0.25);
  const [pullProgress, setPullProgress] = useState(0);
  const [dropdownCount, setDropdownCount] = useState(6);
  const [selectedOption, setSelectedOption] = useState(0);
  const dropdownOptions = ["Option 1", "Option 2", "Option 3", "Option 4"];

  const triggerRefresh = () => {
    setIsRefreshing(true);
  };

  React.useEffect(() => {
    if (!isRefreshing) return;
    const timer = window.setTimeout(() => {
      setDropdownCount((c) => c + 6);
      setIsRefreshing(false);
    }, 100);
    return () => window.clearTimeout(timer);
  }, [isRefreshing]);

  React.useEffect(() => {
    if (refreshSignal > 0) {
      triggerRefresh();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshSignal]);

  return (
    <PullToRefresh
      isRefreshing={isRefreshing}
      onRefresh={triggerRefresh}
      refreshThreshold={thresholdValue}
      onPullProgress={setPullProgress}
    >
      <div className="pt-3 pb-3">
        <Card className="mx-3 mb-3">
          <BasicComponent
            title="Pull Progress"
            endActions={
              <Text
                text={`${Math.round(pullProgress * 100)}%`}
                variant="body2"
                color="var(--miuix-on-surface-variant-actions)"
              />
            }
          />
        </Card>

        <SmallTitle text="Settings" />
        <Card className="mx-3 mb-3">
          <SliderPreference
            title="Refresh Threshold"
            value={thresholdValue}
            onValueChange={setThresholdValue}
            min={0}
            max={1}
            steps={99}
            showKeyPoints
            keyPoints={[0, 0.25, 0.5, 0.75, 1]}
            valueFormatter={(v) => `${Math.round(v * 100)}%`}
          />
        </Card>

        <SmallTitle text="Dropdown Demos" />
        <Card className="mx-3 mb-3">
          {Array.from({ length: dropdownCount }, (_, i) =>
            i % 2 === 0 ? (
              <OverlayDropdownPreference
                key={i}
                title={`OverlayDropdownPref ${i + 1}`}
                items={dropdownOptions}
                selectedIndex={selectedOption}
                onSelectedIndexChange={setSelectedOption}
              />
            ) : (
              <WindowDropdownPreference
                key={i}
                title={`WindowDropdownPref ${i + 1}`}
                items={dropdownOptions}
                selectedIndex={selectedOption}
                onSelectedIndexChange={setSelectedOption}
              />
            ),
          )}
        </Card>
      </div>
    </PullToRefresh>
  );
}

/* -------------------------------------------------------------------------- */
/* DialogPage                                                                 */
/* -------------------------------------------------------------------------- */
export function DialogPage() {
  const landscape = useWindowMatch("(orientation: landscape)");
  const title = "Wide Dialog";
  const summary = "Rotate to landscape to see the effect.";
  const wideProps = {
    title: landscape ? undefined : title,
    summary: landscape ? undefined : summary,
    maxWidth: landscape ? 560 : undefined,
  };
  const wideContent = (dismiss: () => void) => (
    <div className="flex">
      {landscape && (
        <>
          <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 text-center">
            <Text text={title} variant="title4" fontWeight={500} color="var(--miuix-on-background)" />
            <Text text={summary} variant="body1" lineHeight="21px" color="var(--miuix-on-surface-secondary)" />
          </div>
          <VerticalDivider className="mx-5" />
        </>
      )}
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-3">
        <TextButton text="Allow Once" variant="primary" onClick={dismiss} />
        <TextButton text="Always Allow" onClick={dismiss} />
        <TextButton text="Deny" onClick={dismiss} />
      </div>
    </div>
  );
  const [showOverlay, setShowOverlay] = useState(false);
  const [showGlass, setShowGlass] = useState(false);
  const [showWideOverlay, setShowWideOverlay] = useState(false);
  const [showCenteredOverlay, setShowCenteredOverlay] = useState(false);

  const [showWindow, setShowWindow] = useState(false);
  const [showWideWindow, setShowWideWindow] = useState(false);
  const [showCenteredWindow, setShowCenteredWindow] = useState(false);

  return (
    <div className="pb-3">
      <SmallTitle text="Overlay" />
      <Card className="mx-3 mb-3">
        <ArrowPreference
          title="Dialog"
          summary="Standard overlay dialog"
          holdDownState={showOverlay}
          onClick={() => setShowOverlay(true)}
        />
        <ArrowPreference
          title="GlassDialog"
          summary="Dialog with a glass backdrop"
          holdDownState={showGlass}
          onClick={() => setShowGlass(true)}
        />
        <ArrowPreference
          title="Wide Dialog"
          summary="Two-column layout in landscape"
          holdDownState={showWideOverlay}
          onClick={() => setShowWideOverlay(true)}
        />
        <ArrowPreference
          title="Centered Dialog"
          summary="Centered layout on any screen size"
          holdDownState={showCenteredOverlay}
          onClick={() => setShowCenteredOverlay(true)}
        />
      </Card>

      <SmallTitle text="Window" />
      <Card className="mx-3 mb-3">
        <ArrowPreference
          title="Dialog"
          summary="Standard dialog in a separate window"
          holdDownState={showWindow}
          onClick={() => setShowWindow(true)}
        />
        <ArrowPreference
          title="Wide Dialog"
          summary="Two-column layout in landscape"
          holdDownState={showWideWindow}
          onClick={() => setShowWideWindow(true)}
        />
        <ArrowPreference
          title="Centered Dialog"
          summary="Centered layout on any screen size"
          holdDownState={showCenteredWindow}
          onClick={() => setShowCenteredWindow(true)}
        />
      </Card>

      <OverlayDialog
        show={showOverlay}
        title="OverlayDialog"
        summary="Standard overlay dialog"
        onDismissRequest={() => setShowOverlay(false)}
        dismissText="Cancel"
        confirmText="Confirm"
      />
      <GlassDialogDemo show={showGlass} onDismissRequest={() => setShowGlass(false)} />
      <OverlayDialog
        show={showWideOverlay}
        {...wideProps}
        onDismissRequest={() => setShowWideOverlay(false)}
      >
        {wideContent(() => setShowWideOverlay(false))}
      </OverlayDialog>
      <OverlayDialog
        show={showCenteredOverlay}
        title="Centered Dialog"
        summary="largeScreen = true forces the centered presentation on any window size."
        largeScreen
        onDismissRequest={() => setShowCenteredOverlay(false)}
        dismissText="Cancel"
        confirmText="Confirm"
      />

      <WindowDialog
        show={showWindow}
        title="WindowDialog"
        summary="Standard dialog in a separate window"
        onDismissRequest={() => setShowWindow(false)}
        dismissText="Cancel"
        confirmText="Confirm"
      />
      <WindowDialog
        show={showWideWindow}
        {...wideProps}
        onDismissRequest={() => setShowWideWindow(false)}
      >
        {wideContent(() => setShowWideWindow(false))}
      </WindowDialog>
      <WindowDialog
        show={showCenteredWindow}
        title="Centered Dialog"
        summary="Centered layout on any screen size."
        largeScreen
        onDismissRequest={() => setShowCenteredWindow(false)}
        dismissText="Cancel"
        confirmText="Confirm"
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* BottomSheetPage                                                            */
/* -------------------------------------------------------------------------- */
export function BottomSheetPage() {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const sheetCard = resolvedDark && !isDynamicColor
    ? { backgroundColor: "var(--miuix-secondary-container)" } : undefined;
  const [showOverlay, setShowOverlay] = useState(false);
  const [showGlass, setShowGlass] = useState(false);
  const [showGlassHalf, setShowGlassHalf] = useState(false);
  const [showWindow, setShowWindow] = useState(false);
  const [overlayAllowDismiss, setOverlayAllowDismiss] = useState(true);
  const [overlayNestedScroll, setOverlayNestedScroll] = useState(true);
  const [windowAllowDismiss, setWindowAllowDismiss] = useState(true);
  const [windowNestedScroll, setWindowNestedScroll] = useState(true);
  const [overlayText, setOverlayText] = useState("");
  const [windowText, setWindowText] = useState("");
  const [dropdownIdx, setDropdownIdx] = useState(0);
  const [sw, setSw] = useState(true);

  const renderSheetContent = (
    allowDismiss: boolean,
    onAllowDismissChange: (v: boolean) => void,
    enableNestedScroll: boolean,
    onEnableNestedScrollChange: (v: boolean) => void,
    text: string,
    onTextChange: (v: string) => void,
    dropdown: React.ReactNode,
  ) => (
    <div className="pb-6">
      <SmallTitle text="Settings" />
      <Card className="mb-3" style={sheetCard}>
        <SwitchPreference
          title="Allow Dismiss"
          summary="Drag or Back to dismiss"
          checked={allowDismiss}
          onCheckedChange={onAllowDismissChange}
        />
        <SwitchPreference
          title="Enable Nested Scroll"
          summary="Scroll content vs Drag sheet"
          checked={enableNestedScroll}
          onCheckedChange={onEnableNestedScrollChange}
        />
      </Card>

      <SmallTitle text="Content" />
      <TextField value={text} onValueChange={onTextChange} label="TextField" className="mb-3 w-full" />
      <Card className="mb-3" style={sheetCard}>
        {dropdown}
        <SwitchPreference title="SwitchPref" checked={sw} onCheckedChange={setSw} />
      </Card>
    </div>
  );

  return (
    <div className="pt-1 pb-3">
      <SmallTitle text="Overlay" />
      <Card className="mx-3 mb-3">
        <ArrowPreference
          title="BottomSheet"
          summary="Standard overlay sheet"
          holdDownState={showOverlay}
          onClick={() => setShowOverlay(true)}
        />
        <ArrowPreference
          title="GlassBottomSheet"
          summary="Sheet with a glass backdrop"
          holdDownState={showGlass}
          onClick={() => setShowGlass(true)}
        />
        <ArrowPreference
          title="Half GlassBottomSheet"
          summary="Half-height sheet with a glass backdrop"
          holdDownState={showGlassHalf}
          onClick={() => setShowGlassHalf(true)}
        />
      </Card>

      <SmallTitle text="Window" />
      <Card className="mx-3 mb-3">
        <ArrowPreference
          title="BottomSheet"
          summary="Standard sheet in a separate window"
          holdDownState={showWindow}
          onClick={() => setShowWindow(true)}
        />
      </Card>

      <OverlayBottomSheet
        show={showOverlay}
        title="BottomSheet"
        allowDismiss={overlayAllowDismiss}
        enableNestedScroll={overlayNestedScroll}
        dimColor="rgba(0, 0, 0, 0.2)"
        onDismissRequest={() => setShowOverlay(false)}
        startAction={
          <IconButton onClick={() => setShowOverlay(false)} aria-label="Cancel">
            <SymbolIcon symbol={Close1} size={24} />
          </IconButton>
        }
        endAction={
          <IconButton onClick={() => setShowOverlay(false)} aria-label="Confirm">
            <SymbolIcon symbol={Ok} size={24} />
          </IconButton>
        }
      >
        {renderSheetContent(
          overlayAllowDismiss,
          setOverlayAllowDismiss,
          overlayNestedScroll,
          setOverlayNestedScroll,
          overlayText,
          setOverlayText,
          <OverlayDropdownPreference
            title="DropdownPref"
            items={["Option 1", "Option 2"]}
            selectedIndex={dropdownIdx}
            onSelectedIndexChange={setDropdownIdx}
          />,
        )}
      </OverlayBottomSheet>
      <GlassBottomSheetDemo show={showGlass} onDismissRequest={() => setShowGlass(false)} />
      <GlassHalfBottomSheetDemo show={showGlassHalf} onDismissRequest={() => setShowGlassHalf(false)} />
      <WindowBottomSheet
        show={showWindow}
        title="BottomSheet"
        allowDismiss={windowAllowDismiss}
        enableNestedScroll={windowNestedScroll}
        onDismissRequest={() => setShowWindow(false)}
        startAction={
          <IconButton onClick={() => setShowWindow(false)} aria-label="Cancel">
            <SymbolIcon symbol={Close1} size={24} />
          </IconButton>
        }
        endAction={
          <IconButton onClick={() => setShowWindow(false)} aria-label="Confirm">
            <SymbolIcon symbol={Ok} size={24} />
          </IconButton>
        }
      >
        {renderSheetContent(
          windowAllowDismiss,
          setWindowAllowDismiss,
          windowNestedScroll,
          setWindowNestedScroll,
          windowText,
          setWindowText,
          <WindowDropdownPreference
            title="DropdownPref"
            items={["Option 1", "Option 2"]}
            selectedIndex={dropdownIdx}
            onSelectedIndexChange={setDropdownIdx}
          />,
        )}
      </WindowBottomSheet>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SnackbarPage                                                               */
/* -------------------------------------------------------------------------- */
export function SnackbarPage({ snackbar }: { snackbar: SnackbarHostState }) {
  const [actionTitle, setActionTitle] = useState("Action");

  return (
    <div className="pt-1 pb-3">
      <SmallTitle text="Show Snackbar" />
      <Card className="mx-3 mb-3">
        <ArrowPreference
          title="Short (4s)"
          onClick={() => snackbar.showSnackbar("This message stays for 4 seconds.")}
        />
        <ArrowPreference
          title="Long (10s)"
          onClick={() =>
            snackbar.showSnackbar("This is a longer message that stays for 10 seconds.", {
              duration: "long",
            })
          }
        />
        <ArrowPreference
          title="Custom (2s)"
          onClick={() =>
            snackbar.showSnackbar("This message uses a custom 2-second duration.", {
              duration: 2000,
            })
          }
        />
        <ArrowPreference
          title={actionTitle}
          onClick={() => {
            setActionTitle("Action: Alive");
            snackbar
              .showSnackbar("This message has an action button.", {
                actionLabel: "Undo",
              })
              .then((result) =>
                setActionTitle(result === "actionPerformed" ? "Action: Undo" : "Action: Expired"),
              );
          }}
        />
        <ArrowPreference
          title="Dismissible"
          onClick={() =>
            snackbar.showSnackbar("Tap the close button to dismiss this message.", {
              withDismissAction: true,
              duration: "long",
            })
          }
        />
        <ArrowPreference
          title="Indefinite"
          onClick={() =>
            snackbar.showSnackbar("This message stays until you dismiss it manually.", {
              withDismissAction: true,
              duration: "indefinite",
            })
          }
        />
        <ArrowPreference
          title="Action + Close"
          onClick={() =>
            snackbar.showSnackbar("This message has both an action and a close button.", {
              actionLabel: "Undo",
              withDismissAction: true,
              duration: "long",
            })
          }
        />
      </Card>

      <SmallTitle text="Queue Actions" />
      <Card className="mx-3 mb-3">
        <ArrowPreference
          title="Dismiss Oldest"
          onClick={() => snackbar.oldestSnackbarData()?.dismiss()}
        />
        <ArrowPreference
          title="Dismiss Newest"
          onClick={() => snackbar.newestSnackbarData()?.dismiss()}
        />
      </Card>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SliderPage                                                                 */
/* -------------------------------------------------------------------------- */
const customKeyPoints = [0, 25, 50, 75, 100];
const percent = (value: number) => `${Math.round(value * 100)}%`;

function VerticalSliderSection() {
  const [values, setValues] = useState([0.3, 5, 5, 50, 0.7]);
  const examples = [
    { title: "Normal", max: 1 },
    { title: "Steps", max: 6, steps: 5 },
    { title: "Points", max: 6, steps: 5, showKeyPoints: true },
    { title: "Custom", max: 100, showKeyPoints: true, keyPoints: customKeyPoints },
    { title: "Disabled", max: 1, enabled: false },
  ];
  return (
    <>
      <SmallTitle text="Vertical Slider" />
      <Card className="mx-3 mb-3">
        <div className="flex justify-evenly p-3">
          {examples.map(({ title, ...props }, i) => (
            <div
              key={title}
              className="flex min-w-0 flex-1 flex-col items-center text-center text-[12px]"
            >
              <VerticalSlider
                {...props}
                width={25}
                style={{ height: 160 }}
                value={values[i]}
                hapticEffect={props.max === 1 ? "edge" : "step"}
                onValueChange={(next) => setValues((old) => old.map((v, j) => (i === j ? next : v)))}
              />
              {title}
              <br />
              {props.max === 6 ? `${values[i]}/6` : percent(values[i] / props.max)}
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}

export function SliderPage() {
  const [val, setVal] = useState(0.3);
  const [stepsVal, setStepsVal] = useState(3);
  const [rangeVal, setRangeVal] = useState<[number, number]>([0.2, 0.8]);
  const [rangeSteps, setRangeSteps] = useState<[number, number]>([2, 6]);

  return (
    <div className="pt-1 pb-3">
      <SmallTitle text="Slider" />
      <Card className="mx-3 mb-3">
        <BasicComponent
          title="Value"
          endActions={
            <Text
              text={`${Math.round(val * 100)}%`}
              variant="body2"
              color="var(--miuix-on-surface-variant-actions)"
            />
          }
          bottomAction={<Slider value={val} onValueChange={setVal} />}
        />
        <BasicComponent
          title="Steps"
          endActions={
            <Text
              text={`${Math.round(stepsVal)}/8`}
              variant="body2"
              color="var(--miuix-on-surface-variant-actions)"
            />
          }
          bottomAction={
            <Slider
              value={stepsVal}
              onValueChange={setStepsVal}
              min={0}
              max={8}
              steps={7}
              showKeyPoints
            />
          }
        />
        <BasicComponent
          title="Disabled"
          enabled={false}
          bottomAction={
            <Slider
              value={0.7}
              onValueChange={() => {}}
              min={0}
              max={1}
              enabled={false}
              steps={9}
              showKeyPoints
            />
          }
        />
      </Card>

      <SmallTitle text="Range Slider" />
      <Card className="mx-3 mb-3">
        <BasicComponent
          title="Range"
          endActions={
            <Text
              text={`${Math.round(rangeVal[0] * 100)}% - ${Math.round(rangeVal[1] * 100)}%`}
              variant="body2"
              color="var(--miuix-on-surface-variant-actions)"
            />
          }
          bottomAction={<RangeSlider value={rangeVal} onValueChange={setRangeVal} />}
        />
        <BasicComponent
          title="Steps"
          endActions={
            <Text
              text={`${Math.round(rangeSteps[0])} - ${Math.round(rangeSteps[1])}`}
              variant="body2"
              color="var(--miuix-on-surface-variant-actions)"
            />
          }
          bottomAction={
            <RangeSlider
              value={rangeSteps}
              onValueChange={setRangeSteps}
              min={0}
              max={8}
              steps={7}
              showKeyPoints
            />
          }
        />
        <BasicComponent
          title="Disabled"
          enabled={false}
          bottomAction={
            <RangeSlider value={[0.3, 0.7]} onValueChange={() => {}} min={0} max={1} enabled={false} />
          }
        />
      </Card>
      <VerticalSliderSection />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ColorCodeSection (shared by ColorPickerPage & ColorPalettePage)            */
/* -------------------------------------------------------------------------- */
function ColorCodeValue({ label, value }: { label: string; value: string }) {
  const timer = React.useRef<number | undefined>(undefined);
  const [failed, setFailed] = useState(false);
  const cancel = () => window.clearTimeout(timer.current);
  React.useEffect(() => cancel, []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setFailed(false);
      navigator.vibrate?.(15);
    } catch {
      setFailed(true);
    }
  };
  return (
    <button
      type="button"
      aria-label={`Copy ${label}`}
      className={failed ? "select-text" : "select-none"}
      onPointerDown={(event) => {
        if (event.button === 0) timer.current = window.setTimeout(copy, 500);
      }}
      onPointerUp={cancel}
      onPointerCancel={cancel}
      onPointerLeave={cancel}
      onContextMenu={(event) => { if (!failed) event.preventDefault(); }}
      onClick={(event) => { if (event.detail === 0) void copy(); }}
    >
      <Text text={value} variant="body2" color="var(--miuix-on-surface-variant-actions)" />
      {failed && <span role="status">Select the value to copy</span>}
    </button>
  );
}

function ColorCodeSection({ selectedColor }: { selectedColor: string }) {
  const { hex, rgba, hsl } = useMemo(() => {
    const [r, g, b] = parseCssColorToRgb01(selectedColor);
    const ri = Math.round(r * 255);
    const gi = Math.round(g * 255);
    const bi = Math.round(b * 255);
    const alpha = Math.round(parseCssAlpha(selectedColor) * 255);
    const opacity = Math.round((alpha * 1000) / 255) / 1000;
    const hsv = toHsv(selectedColor);
    const v = hsv.v / 100;
    const chroma = (v * hsv.s) / 100;
    const lightness = v - chroma / 2;
    const saturation = chroma === 0 ? 0 : chroma / (1 - Math.abs(2 * lightness - 1));
    return {
      hex: `#${alpha === 255 ? "" : alpha.toString(16).padStart(2, "0")}${ri.toString(16).padStart(2, "0")}${gi.toString(16).padStart(2, "0")}${bi.toString(16).padStart(2, "0")}`.toUpperCase(),
      rgba: `${ri}, ${gi}, ${bi}, ${Number.isInteger(opacity) ? opacity.toFixed(1) : opacity}`,
      hsl: `${Math.round(hsv.h) % 360}°, ${Math.round(saturation * 100)}%, ${Math.round(lightness * 100)}%`,
    };
  }, [selectedColor]);

  return (
    <>
      <SmallTitle text="Color Code" />
      <Card className="mx-3 mb-3">
        {[
          ["HEX", hex],
          ["RGBA", rgba],
          ["HSL", hsl],
        ].map(([label, value]) => (
          <BasicComponent
            key={label}
            title={label}
            endActions={<ColorCodeValue label={label} value={value} />}
          />
        ))}
      </Card>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* ColorPickerPage                                                            */
/* -------------------------------------------------------------------------- */
const COLOR_SPACES: ColorSpace[] = ["HSV", "OKHSV", "OKLAB", "OKLCH"];

export function ColorPickerPage() {
  const { colorScheme } = useMiuixTheme();
  const [selectedColor, setSelectedColor] = useState(colorScheme.primary);
  const [colorSpaceIdx, setColorSpaceIdx] = useState(0);
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="pt-3 pb-3">
      <Card className="mx-3 mb-3 p-4">
        <ColorPicker
          color={selectedColor}
          onColorChanged={setSelectedColor}
          colorSpace={COLOR_SPACES[colorSpaceIdx]}
          showPreview={showPreview}
        />
      </Card>
      <ColorCodeSection selectedColor={selectedColor} />
      <SmallTitle text="Settings" />
      <Card className="mx-3 mb-3">
        <GlassDropdownPreference
          title="Color Space"
          items={COLOR_SPACES}
          selectedIndex={colorSpaceIdx}
          onSelectedIndexChange={setColorSpaceIdx}
        />
        <SwitchPreference title="Color Preview" checked={showPreview} onCheckedChange={setShowPreview} />
      </Card>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ColorPalettePage                                                           */
/* -------------------------------------------------------------------------- */
export function ColorPalettePage() {
  const { colorScheme } = useMiuixTheme();
  const [selectedColor, setSelectedColor] = useState(colorScheme.primary);
  const [rows, setRows] = useState(7);
  const [hueColumns, setHueColumns] = useState(12);
  const [includeGrayColumn, setIncludeGrayColumn] = useState(true);
  const [showPreview, setShowPreview] = useState(false);
  const [cornerRadius, setCornerRadius] = useState(16);

  return (
    <div className="pt-3 pb-3">
      <Card className="mx-3 mb-3 p-4">
        <ColorPalette
          color={selectedColor}
          onColorChanged={setSelectedColor}
          rows={rows}
          hueColumns={hueColumns}
          includeGrayColumn={includeGrayColumn}
          showPreview={showPreview}
          cornerRadius={cornerRadius}
        />
      </Card>
      <ColorCodeSection selectedColor={selectedColor} />
      <SmallTitle text="Settings" />
      <Card className="mx-3 mb-3">
        <SwitchPreference
          title="Grayscale Column"
          checked={includeGrayColumn}
          onCheckedChange={setIncludeGrayColumn}
        />
        <SwitchPreference title="Color Preview" checked={showPreview} onCheckedChange={setShowPreview} />
        <HorizontalDivider className="mx-4" />
        <SliderPreference
          title="Rows"
          value={rows}
          min={3}
          max={12}
          step={1}
          onValueChange={(v) => setRows(Math.round(v))}
          valueFormatter={(v) => `${Math.round(v)}`}
        />
        <SliderPreference
          title="Hue Columns"
          value={hueColumns}
          min={6}
          max={18}
          step={1}
          onValueChange={(v) => setHueColumns(Math.round(v))}
          valueFormatter={(v) => `${Math.round(v)}`}
        />
        <SliderPreference
          title="Corner Radius"
          value={cornerRadius}
          min={0}
          max={32}
          step={1}
          onValueChange={(v) => setCornerRadius(Math.round(v))}
          valueFormatter={(v) => `${Math.round(v)} dp`}
        />
      </Card>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* NumberPickerPage                                                           */
/* -------------------------------------------------------------------------- */
const NUMBER_PICKER_DEMOS = ["Time", "Date", "Custom"];
const WEEKDAY_LABELS = ["星期一", "星期二", "星期三", "星期四", "星期五", "星期六", "星期日"];

function daysInMonth(year: number, month: number): number {
  if (month === 2) return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 29 : 28;
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

export function NumberPickerPage() {
  const [demoIdx, setDemoIdx] = useState(0);
  const [hour, setHour] = useState(16);
  const [minute, setMinute] = useState(30);
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(1);
  const [day, setDay] = useState(1);
  const [weekday, setWeekday] = useState(1);
  const [enabled, setEnabled] = useState(true);
  const [wrapAround, setWrapAround] = useState(true);
  const [leadingZero, setLeadingZero] = useState(true);
  const [visibleItemCount, setVisibleItemCount] = useState(5);
  const [itemHeight, setItemHeight] = useState(42);

  const fmt = (n: number) => (leadingZero ? String(n).padStart(2, "0") : String(n));
  const maxDay = daysInMonth(year, month);

  return (
    <div className="pt-3 pb-3">
      <Card className="mx-3 mb-3 px-3 py-3">
        <div className="flex items-center justify-center gap-2">
          {demoIdx === 0 ? (
            <>
              <div className="flex-1">
                <NumberPicker
                  value={hour}
                  onValueChange={setHour}
                  minValue={0}
                  maxValue={23}
                  formatter={fmt}
                  enabled={enabled}
                  wrapAround={wrapAround}
                  visibleItemCount={visibleItemCount}
                  itemHeight={itemHeight}
                />
              </div>
              <Text text="∶" variant="title1" />
              <div className="flex-1">
                <NumberPicker
                  value={minute}
                  onValueChange={setMinute}
                  minValue={0}
                  maxValue={59}
                  formatter={fmt}
                  enabled={enabled}
                  wrapAround={wrapAround}
                  visibleItemCount={visibleItemCount}
                  itemHeight={itemHeight}
                />
              </div>
            </>
          ) : demoIdx === 2 ? (
            <NumberPicker
              value={weekday}
              onValueChange={setWeekday}
              minValue={1}
              maxValue={WEEKDAY_LABELS.length}
              formatter={(v) => WEEKDAY_LABELS[v - 1] ?? ""}
              enabled={enabled}
              wrapAround={wrapAround}
              visibleItemCount={visibleItemCount}
              itemHeight={itemHeight}
            />
          ) : (
            <>
              <div className="flex-[1.4]">
                <NumberPicker
                  value={year}
                  onValueChange={(y) => {
                    setYear(y);
                    setDay((d) => Math.min(d, daysInMonth(y, month)));
                  }}
                  minValue={1900}
                  maxValue={2100}
                  enabled={enabled}
                  wrapAround={wrapAround}
                  visibleItemCount={visibleItemCount}
                  itemHeight={itemHeight}
                />
              </div>
              <Text text="/" variant="title1" />
              <div className="flex-1">
                <NumberPicker
                  value={month}
                  onValueChange={(m) => {
                    setMonth(m);
                    setDay((d) => Math.min(d, daysInMonth(year, m)));
                  }}
                  minValue={1}
                  maxValue={12}
                  formatter={fmt}
                  enabled={enabled}
                  wrapAround={wrapAround}
                  visibleItemCount={visibleItemCount}
                  itemHeight={itemHeight}
                />
              </div>
              <Text text="/" variant="title1" />
              <div className="flex-1">
                <NumberPicker
                  value={day}
                  onValueChange={(d) => setDay(Math.min(d, maxDay))}
                  minValue={1}
                  maxValue={maxDay}
                  formatter={fmt}
                  enabled={enabled}
                  wrapAround={wrapAround}
                  visibleItemCount={visibleItemCount}
                  itemHeight={itemHeight}
                />
              </div>
            </>
          )}
        </div>
      </Card>

      <SmallTitle text="Settings" />
      <Card className="mx-3 mb-3">
        <GlassDropdownPreference
          title="Demo"
          items={NUMBER_PICKER_DEMOS}
          selectedIndex={demoIdx}
          onSelectedIndexChange={setDemoIdx}
        />
        <SwitchPreference title="Enabled" checked={enabled} onCheckedChange={setEnabled} />
        <SwitchPreference title="Wrap Around" checked={wrapAround} onCheckedChange={setWrapAround} />
        {demoIdx !== 2 ? (
          <SwitchPreference
            title="Leading Zero"
            checked={leadingZero}
            onCheckedChange={setLeadingZero}
          />
        ) : null}
        <HorizontalDivider className="mx-4" />
        <SliderPreference
          title="Visible Items"
          value={visibleItemCount}
          min={3}
          max={7}
          steps={1}
          onValueChange={(v) => setVisibleItemCount(Math.round(v))}
          valueFormatter={(v) => `${Math.round(v)}`}
        />
        <SliderPreference
          title="Item Height"
          value={itemHeight}
          min={36}
          max={56}
          steps={19}
          onValueChange={(v) => setItemHeight(Math.round(v))}
          valueFormatter={(v) => `${Math.round(v)} dp`}
        />
      </Card>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* PreferencesPage (1:1 with ComponentDemo.Preferences)                       */
/* -------------------------------------------------------------------------- */
export function PreferencesPage() {
  const [expandSwitch, setExpandSwitch] = useState(false);
  const [subSwitch, setSubSwitch] = useState(false);
  const [chkEnd, setChkEnd] = useState(false);
  const [chkStart, setChkStart] = useState(false);
  const [radioIdx, setRadioIdx] = useState(0);
  const [sliderVal, setSliderVal] = useState(0.3);
  const [stepsVal, setStepsVal] = useState(100);
  const [stepsPoints, setStepsPoints] = useState(5);
  const [customPoints, setCustomPoints] = useState(25);
  const [rangeVal, setRangeVal] = useState<[number, number]>([0.2, 0.8]);
  const [rangeSteps, setRangeSteps] = useState<[number, number]>([2, 8]);
  const [customRange, setCustomRange] = useState<[number, number]>([20, 80]);
  const [volume, setVolume] = useState(0.5);
  const [volumeInput, setVolumeInput] = useState<string | null>(null);

  return (
    <div className="pt-1 pb-3">
      <SmallTitle text="SwitchPreference" />
      <Card className="mx-3 mb-3">
        <SwitchPreference
          title="Switch"
          summary="Click to expand a Switch"
          checked={expandSwitch}
          onCheckedChange={setExpandSwitch}
        />
        {expandSwitch ? (
          <SwitchPreference
            title="Switch"
            checked={subSwitch}
            endActions={
              <Text
                text={String(subSwitch)}
                variant="body2"
                color="var(--miuix-on-surface-variant-actions)"
              />
            }
            onCheckedChange={setSubSwitch}
          />
        ) : null}
        <SwitchPreference title="Disabled Switch" checked enabled={false} onCheckedChange={() => {}} />
      </Card>

      <SmallTitle text="CheckboxPreference" />
      <Card className="mx-3 mb-3">
        <CheckboxPreference
          checkboxLocation={CheckboxLocation.End}
          title="Checkbox"
          checked={chkEnd}
          endActions={
            <Text
              text={String(chkEnd)}
              variant="body2"
              color="var(--miuix-on-surface-variant-actions)"
            />
          }
          onCheckedChange={setChkEnd}
        />
        <CheckboxPreference
          title="Checkbox"
          summary={`State: ${chkStart}`}
          checked={chkStart}
          onCheckedChange={setChkStart}
        />
        <CheckboxPreference
          title="Disabled Checkbox"
          checked
          enabled={false}
          onCheckedChange={() => {}}
        />
      </Card>

      <SmallTitle text="RadioButtonPreference" />
      <Card className="mx-3 mb-3">
        {["Option A", "Option B", "Option C"].map((label, idx) => (
          <RadioButtonPreference
            key={label}
            title={label}
            summary={`Selected: ${radioIdx === idx}`}
            selected={radioIdx === idx}
            onClick={() => setRadioIdx(idx)}
          />
        ))}
        <RadioButtonPreference
          title="Disabled RadioButton"
          summary="This option is unavailable"
          selected
          enabled={false}
          onClick={() => {}}
        />
      </Card>

      <SmallTitle text="SliderPreference" />
      <Card className="mx-3 mb-3">
        <SliderPreference
          title="Normal"
          value={sliderVal}
          onValueChange={setSliderVal}
          valueText={percent(sliderVal)}
        />
        <SliderPreference
          title="Steps"
          value={stepsVal}
          onValueChange={setStepsVal}
          max={200}
          steps={199}
          hapticEffect="step"
          valueText={`${stepsVal}/200`}
        />
        <SliderPreference
          title="Steps with Key Points"
          value={stepsPoints}
          onValueChange={setStepsPoints}
          max={8}
          steps={7}
          hapticEffect="step"
          showKeyPoints
          valueText={`${stepsPoints}/8`}
        />
        <SliderPreference
          title="Custom Key Points"
          value={customPoints}
          onValueChange={setCustomPoints}
          max={100}
          hapticEffect="step"
          showKeyPoints
          keyPoints={customKeyPoints}
          valueText={`${Math.round(customPoints)}%`}
        />
        <SliderPreference
          title="Disabled"
          enabled={false}
          value={0.7}
          onValueChange={() => {}}
          valueText="70%"
        />
      </Card>
      <SmallTitle text="RangeSliderPreference" />
      <Card className="mx-3 mb-3">
        <RangeSliderPreference
          title="Range"
          value={rangeVal}
          onValueChange={setRangeVal}
          valueText={rangeVal.map(percent).join(" - ")}
        />
        <RangeSliderPreference
          title="Range with Key Points"
          value={rangeSteps}
          onValueChange={setRangeSteps}
          max={8}
          steps={7}
          showKeyPoints
          hapticEffect="step"
          valueText={rangeSteps.join(" - ")}
        />
        <RangeSliderPreference
          title="Custom Range Points"
          value={customRange}
          onValueChange={setCustomRange}
          max={100}
          keyPoints={[0, 20, 40, 60, 80, 100]}
          showKeyPoints
          hapticEffect="step"
          valueText={customRange.map((v) => Math.round(v) + "%").join(" - ")}
        />
        <RangeSliderPreference
          title="Disabled"
          value={[0.3, 0.7]}
          enabled={false}
          onValueChange={() => {}}
          valueText="30% - 70%"
        />
      </Card>

      <SmallTitle text="Arrow" />
      <Card className="mx-3 mb-3">
        <ArrowPreference
          title="Arrow"
          startAction={<SymbolIcon symbol={Contacts} size={24} className="me-2" />}
          endActions={
            <Text text="End" variant="body2" color="var(--miuix-on-surface-variant-actions)" />
          }
          onClick={() => {}}
        />
        <SliderPreference
          title="Volume"
          value={volume}
          onValueChange={setVolume}
          valueText={`${Math.trunc(volume * 100)}%`}
          holdDownState={volumeInput !== null}
          onClick={() => setVolumeInput(String(Math.trunc(volume * 100)))}
        />
        <ArrowPreference
          title="Disabled Arrow"
          enabled={false}
          endActions={
            <Text text="End" variant="body2" color="var(--miuix-disabled-on-secondary-variant)" />
          }
        />
      </Card>
      <OverlayDialog
        show={volumeInput !== null}
        title="Adjust Volume"
        summary="Enter 0-100"
        onDismissRequest={() => setVolumeInput(null)}
        dismissText="Cancel"
        confirmText="Confirm"
        onConfirm={() => {
          if (volumeInput) setVolume(Number(volumeInput) / 100);
        }}
      >
        <TextField
          singleLine
          inputMode="numeric"
          value={volumeInput ?? ""}
          className="pb-4"
          onValueChange={(text) => {
            const digits = text.replace(/\D/g, "").slice(0, 3);
            setVolumeInput(digits ? String(Math.min(100, Number(digits))) : "");
          }}
        />
      </OverlayDialog>

      <PreferenceMenus />
    </div>
  );
}
