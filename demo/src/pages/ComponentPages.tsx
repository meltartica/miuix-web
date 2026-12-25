import React, { useMemo, useState } from "react";
import {
  ArrowPreference,
  BasicComponent,
  Card,
  CheckboxLocation,
  CheckboxPreference,
  ColorPalette,
  ColorPicker,
  ColorSpace,
  GlassBottomSheet,
  GlassDialog,
  GlassDropdownPreference,
  HorizontalDivider,
  MiuixIcons,
  NumberPicker,
  OverlayBottomSheet,
  OverlayDialog,
  OverlayDropdownMenu,
  OverlayDropdownPreference,
  OverlayIconCascadingDropdownMenu,
  OverlayIconDropdownMenu,
  OverlaySpinnerPreference,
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
  toHsv,
  useMiuixTheme,
  WindowBottomSheet,
  WindowDialog,
  WindowDropdownMenu,
  WindowDropdownPreference,
  WindowIconCascadingDropdownMenu,
  WindowIconDropdownMenu,
  WindowSpinnerPreference,
} from "miuix-web";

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
    if (isRefreshing) return;
    setIsRefreshing(true);
    setTimeout(() => {
      setDropdownCount((c) => c + 6);
      setIsRefreshing(false);
    }, 600);
  };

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
            step={0.01}
            magnetThreshold={0.01}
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
  const [showOverlay, setShowOverlay] = useState(false);
  const [showGlass, setShowGlass] = useState(false);
  const [showWideOverlay, setShowWideOverlay] = useState(false);
  const [showCenteredOverlay, setShowCenteredOverlay] = useState(false);

  const [showWindow, setShowWindow] = useState(false);
  const [showWideWindow, setShowWideWindow] = useState(false);
  const [showCenteredWindow, setShowCenteredWindow] = useState(false);

  return (
    <div className="pt-1 pb-3">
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
      <GlassDialog
        show={showGlass}
        title="GlassDialog"
        summary="Dialog with a glass backdrop"
        onDismissRequest={() => setShowGlass(false)}
        dismissText="Cancel"
        confirmText="Confirm"
      />
      <OverlayDialog
        show={showWideOverlay}
        title="Wide Dialog"
        summary="Two-column layout in landscape"
        onDismissRequest={() => setShowWideOverlay(false)}
        dismissText="Cancel"
        confirmText="Confirm"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <Text text="Column 1 content" variant="body2" />
          <Text text="Column 2 content" variant="body2" />
        </div>
      </OverlayDialog>
      <OverlayDialog
        show={showCenteredOverlay}
        title="Centered Dialog"
        summary="Centered layout on any screen size"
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
        title="Wide WindowDialog"
        summary="Two-column layout in landscape"
        onDismissRequest={() => setShowWideWindow(false)}
        dismissText="Cancel"
        confirmText="Confirm"
      />
      <WindowDialog
        show={showCenteredWindow}
        title="Centered WindowDialog"
        summary="Centered layout on any screen size"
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
  const [showOverlay, setShowOverlay] = useState(false);
  const [showGlass, setShowGlass] = useState(false);
  const [showGlassHalf, setShowGlassHalf] = useState(false);
  const [showWindow, setShowWindow] = useState(false);
  const [dropdownIdx, setDropdownIdx] = useState(0);
  const [sw, setSw] = useState(true);

  const sheetBody = (
    <div className="p-4 space-y-3">
      <Card>
        <OverlayDropdownPreference
          title="Dropdown"
          items={["Option 1", "Option 2"]}
          selectedIndex={dropdownIdx}
          onSelectedIndexChange={setDropdownIdx}
        />
        <SwitchPreference title="Switch" checked={sw} onCheckedChange={setSw} />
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
        onDismissRequest={() => setShowOverlay(false)}
      >
        {sheetBody}
      </OverlayBottomSheet>
      <GlassBottomSheet
        show={showGlass}
        title="GlassBottomSheet"
        onDismissRequest={() => setShowGlass(false)}
      >
        {sheetBody}
      </GlassBottomSheet>
      <GlassBottomSheet
        show={showGlassHalf}
        title="Half GlassBottomSheet"
        onDismissRequest={() => setShowGlassHalf(false)}
      >
        <div className="p-4">
          <Text text="Half-height sheet content." variant="body2" />
        </div>
      </GlassBottomSheet>
      <WindowBottomSheet
        show={showWindow}
        title="WindowBottomSheet"
        onDismissRequest={() => setShowWindow(false)}
      >
        {sheetBody}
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
            snackbar.showSnackbar("This message has an action button.", {
              actionLabel: "Undo",
              onAction: () => setActionTitle("Action: Undo"),
              onDismiss: () => setActionTitle((cur) => (cur === "Action: Undo" ? cur : "Action: Expired")),
            });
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
        <ArrowPreference title="Dismiss Oldest" onClick={() => snackbar.dismiss()} />
        <ArrowPreference title="Dismiss Newest" onClick={() => snackbar.dismiss()} />
      </Card>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SliderPage                                                                 */
/* -------------------------------------------------------------------------- */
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
          bottomAction={<Slider value={val} onValueChange={setVal} min={0} max={1} step={0.01} />}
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
          bottomAction={<Slider value={0.7} onValueChange={() => {}} min={0} max={1} enabled={false} steps={9} showKeyPoints />}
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
          bottomAction={
            <RangeSlider value={rangeVal} onValueChange={setRangeVal} min={0} max={1} step={0.01} />
          }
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
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ColorCodeSection (shared by ColorPickerPage & ColorPalettePage)            */
/* -------------------------------------------------------------------------- */
function ColorCodeSection({ selectedColor }: { selectedColor: string }) {
  const { hex, rgba, hsl } = useMemo(() => {
    const [r, g, b] = parseCssColorToRgb01(selectedColor);
    const ri = Math.round(r * 255);
    const gi = Math.round(g * 255);
    const bi = Math.round(b * 255);
    const hsv = toHsv(selectedColor);
    const v = hsv.v / 100;
    const chroma = (v * hsv.s) / 100;
    const lightness = v - chroma / 2;
    const saturation =
      chroma === 0 ? 0 : chroma / (1 - Math.abs(2 * lightness - 1));
    return {
      hex: `#${ri.toString(16).padStart(2, "0")}${gi.toString(16).padStart(2, "0")}${bi.toString(16).padStart(2, "0")}`.toUpperCase(),
      rgba: `${ri}, ${gi}, ${bi}, 1`,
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
            endActions={
              <Text
                text={value}
                variant="body2"
                color="var(--miuix-on-surface-variant-actions)"
              />
            }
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
        <SwitchPreference
          title="Color Preview"
          checked={showPreview}
          onCheckedChange={setShowPreview}
        />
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
        <SwitchPreference
          title="Color Preview"
          checked={showPreview}
          onCheckedChange={setShowPreview}
        />
        <HorizontalDivider className="mx-4" />
        <SliderPreference
          title="Rows"
          value={rows}
          min={3}
          max={12}
          steps={8}
          onValueChange={(v) => setRows(Math.round(v))}
          valueFormatter={(v) => `${Math.round(v)}`}
        />
        <SliderPreference
          title="Hue Columns"
          value={hueColumns}
          min={6}
          max={18}
          steps={11}
          onValueChange={(v) => setHueColumns(Math.round(v))}
          valueFormatter={(v) => `${Math.round(v)}`}
        />
        <SliderPreference
          title="Corner Radius"
          value={cornerRadius}
          min={0}
          max={32}
          steps={31}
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
          <SwitchPreference title="Leading Zero" checked={leadingZero} onCheckedChange={setLeadingZero} />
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
  const [sliderVal, setSliderVal] = useState(40);
  const [rangeVal, setRangeVal] = useState<[number, number]>([20, 75]);
  const [ovDropdown, setOvDropdown] = useState(0);
  const [winDropdown, setWinDropdown] = useState(1);
  const [ovSpinner, setOvSpinner] = useState(0);
  const [winSpinner, setWinSpinner] = useState(1);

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
        <CheckboxPreference title="Disabled Checkbox" checked enabled={false} onCheckedChange={() => {}} />
      </Card>

      <SmallTitle text="RadioButtonPreference" />
      <Card className="mx-3 mb-3">
        {["Option 1", "Option 2"].map((label, idx) => (
          <RadioButtonPreference
            key={label}
            title={label}
            selected={radioIdx === idx}
            onClick={() => setRadioIdx(idx)}
          />
        ))}
        <RadioButtonPreference title="Disabled" selected enabled={false} onClick={() => {}} />
      </Card>

      <SmallTitle text="SliderPreference & RangeSliderPreference" />
      <Card className="mx-3 mb-3">
        <SliderPreference
          title="SliderPreference"
          value={sliderVal}
          onValueChange={setSliderVal}
          valueFormatter={(v) => `${Math.round(v)}%`}
        />
        <RangeSliderPreference
          title="RangeSliderPreference"
          value={rangeVal}
          onValueChange={setRangeVal}
        />
      </Card>

      <SmallTitle text="ArrowPreference" />
      <Card className="mx-3 mb-3">
        <ArrowPreference title="ArrowPreference" summary="Summary" endActions="Detail" />
        <ArrowPreference title="Disabled ArrowPreference" enabled={false} />
      </Card>

      <SmallTitle text="DropdownPreference & SpinnerPreference" />
      <Card className="mx-3 mb-3">
        <OverlayDropdownPreference
          title="OverlayDropdownPreference"
          items={["Option 1", "Option 2", "Option 3"]}
          selectedIndex={ovDropdown}
          onSelectedIndexChange={setOvDropdown}
        />
        <WindowDropdownPreference
          title="WindowDropdownPreference"
          items={["Option 1", "Option 2", "Option 3"]}
          selectedIndex={winDropdown}
          onSelectedIndexChange={setWinDropdown}
        />
        <OverlaySpinnerPreference
          title="OverlaySpinnerPreference"
          items={[
            { title: "Option 1", summary: "Summary 1" },
            { title: "Option 2", summary: "Summary 2" },
          ]}
          selectedIndex={ovSpinner}
          onSelectedIndexChange={setOvSpinner}
        />
        <WindowSpinnerPreference
          title="WindowSpinnerPreference"
          items={[
            { title: "Option 1", summary: "Summary 1" },
            { title: "Option 2", summary: "Summary 2" },
          ]}
          selectedIndex={winSpinner}
          onSelectedIndexChange={setWinSpinner}
        />
      </Card>

      <SmallTitle text="DropdownMenu & IconDropdownMenu" />
      <Card className="mx-3 mb-3 p-4 flex flex-wrap gap-3 items-center">
        <OverlayDropdownMenu
          title="OverlayDropdownMenu"
          items={[{ title: "Item 1" }, { title: "Item 2" }]}
        />
        <WindowDropdownMenu
          title="WindowDropdownMenu"
          items={[{ title: "Item 1" }, { title: "Item 2" }]}
        />
        <OverlayIconDropdownMenu
          icon={<SymbolIcon symbol={MiuixIcons.Tune} size={22} />}
          items={[{ title: "Tune" }, { title: "Reset" }]}
        />
        <WindowIconDropdownMenu
          icon={<SymbolIcon symbol={MiuixIcons.Share} size={22} />}
          items={[{ title: "Share" }, { title: "Copy" }]}
        />
        <OverlayIconCascadingDropdownMenu
          icon={<SymbolIcon symbol={MiuixIcons.More} size={22} />}
          items={[{ title: "Group", children: [{ title: "Leaf A" }, { title: "Leaf B" }] }]}
        />
        <WindowIconCascadingDropdownMenu
          icon={<SymbolIcon symbol={MiuixIcons.Settings} size={22} />}
          items={[{ title: "Group", children: [{ title: "Leaf A" }, { title: "Leaf B" }] }]}
        />
      </Card>
    </div>
  );
}
